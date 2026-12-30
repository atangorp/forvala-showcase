import { NextRequest, NextResponse } from "next/server";

/**
 * POST /api/notify
 *
 * Forwards a guestbook message from the public site to the owner's Telegram
 * chat. This endpoint is reachable by anyone on the internet, so it is treated
 * as hostile input:
 *
 *  1. No embedded fallback credentials. Secrets come from env only; if they
 *     are missing the endpoint reports itself as unconfigured.
 *  2. Same-origin enforcement — rejects cross-origin browser POSTs and
 *     keyless non-browser clients.
 *  3. Per-client rate limiting (best effort on serverless, see note below).
 *  4. Strict payload validation and length caps.
 *  5. No internal error details are ever echoed back to the caller.
 */

// ── Payload limits ───────────────────────────────────────────────────────────
const MAX_BODY_CHARS = 4_096; // raw JSON body
const MAX_NAME_CHARS = 60;
const MAX_EMAIL_CHARS = 120;
const MAX_MESSAGE_CHARS = 500;
const TELEGRAM_TEXT_LIMIT = 4_096;

// ── Rate limiting ────────────────────────────────────────────────────────────
// In-memory, so it resets per cold start and is not shared across isolates.
// It stops drive-by scripting; for hard limits add Vercel WAF or Upstash Ratelimit.
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_MAX_REQUESTS = 5;

type RateBucket = { count: number; resetAt: number };
const rateBuckets = new Map<string, RateBucket>();

function getClientKey(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(key: string): boolean {
  const now = Date.now();

  // Opportunistic sweep so the map cannot grow without bound.
  if (rateBuckets.size > 5_000) {
    for (const [k, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(k);
    }
  }

  const bucket = rateBuckets.get(key);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > RATE_MAX_REQUESTS;
}

// ── Origin / caller validation ───────────────────────────────────────────────
function readOptionalAllowedOrigins(): string[] {
  return (process.env.NOTIFY_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((entry) => entry.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

function isTrustedRequest(req: NextRequest): boolean {
  const selfOrigin = req.nextUrl.origin.replace(/\/+$/, "");
  const allowed = new Set([selfOrigin, ...readOptionalAllowedOrigins()]);

  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const secFetchSite = req.headers.get("sec-fetch-site");

  // A shared secret lets first-party tooling (scripts, tests) call the route.
  const sharedSecret = process.env.NOTIFY_SHARED_SECRET;
  if (sharedSecret && req.headers.get("x-notify-token") === sharedSecret) {
    return true;
  }

  // If the browser declares an Origin, it must be first-party.
  if (originHeader && !allowed.has(originHeader.replace(/\/+$/, ""))) {
    return false;
  }

  // If the browser declared an Origin, it already passed the check above.
  if (originHeader) return true;

  // Otherwise fall back to Referer when present.
  if (refererHeader) {
    try {
      return allowed.has(new URL(refererHeader).origin);
    } catch {
      return false;
    }
  }

  // No Origin and no Referer: either a privacy-stripped browser or a scripted
  // client. Only accept when the browser explicitly marks it same-origin/none.
  return secFetchSite === "same-origin" || secFetchSite === "none";
}

// ── Helpers ──────────────────────────────────────────────────────────────────
const escapeHtml = (str: string) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const isEmail = (value: string) =>
  /^[^\s@]{1,64}@[^\s@.]+(\.[^\s@.]+)+$/.test(value);

function jsonError(
  message: string,
  status: number,
  extra: Record<string, unknown> = {}
) {
  return NextResponse.json({ success: false, error: message, ...extra }, { status });
}

// ── Route ────────────────────────────────────────────────────────────────────
export async function POST(req: NextRequest) {
  if (!isTrustedRequest(req)) {
    return jsonError("forbidden_origin", 403);
  }

  const key = getClientKey(req);
  if (isRateLimited(key)) {
    return jsonError("rate_limited", 429, { retry_after_ms: RATE_WINDOW_MS });
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("invalid_content_type", 415);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_CHARS) {
    return jsonError("payload_too_large", 413);
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return jsonError("invalid_json", 400);
  }

  if (!parsed || typeof parsed !== "object") {
    return jsonError("invalid_payload", 400);
  }

  const { senderName, senderEmail, message, isReply } = parsed as Record<
    string,
    unknown
  >;

  if (typeof message !== "string") {
    return jsonError("invalid_payload", 400);
  }

  const cleanMessage = message.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (!cleanMessage || cleanMessage.length > MAX_MESSAGE_CHARS) {
    return jsonError("invalid_message", 400);
  }

  const rawName = typeof senderName === "string" ? senderName.trim() : "";
  if (rawName.length > MAX_NAME_CHARS) {
    return jsonError("invalid_name", 400);
  }

  const rawEmail = typeof senderEmail === "string" ? senderEmail.trim() : "";
  if (rawEmail.length > MAX_EMAIL_CHARS || (rawEmail && !isEmail(rawEmail))) {
    return jsonError("invalid_email", 400);
  }

  // ── Credentials must come from the environment. Never inline them here. ────
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!botToken || !chatId) {
    return jsonError("not_configured", 503, { configured: false });
  }

  const cleanName = escapeHtml(rawName || "Tamu Anonim");
  const cleanEmail = rawEmail ? ` (${escapeHtml(rawEmail)})` : "";
  const cleanText = escapeHtml(cleanMessage);
  const replyTag = isReply === true ? "↩️ <i>(Membalas komentar)</i>\n" : "";
  const timestamp = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });

  const header =
    `🔔 <b>Pesan Baru di Forvala Live Chat!</b>\n\n` +
    `👤 <b>Pengirim:</b> ${cleanName}${cleanEmail}\n` +
    replyTag +
    `💬 <b>Isi Pesan:</b>\n<i>"`;

  const footer =
    `"</i>\n\n` +
    `🌐 <b>Platform:</b> <a href="https://www.forvala.me">forvala.me</a>\n` +
    `⏰ <b>Waktu:</b> ${timestamp} WIB`;

  // Reserve room for header/footer so Telegram's 4096-character limit can never
  // be exceeded, no matter how long the (already capped) message is.
  const budget = TELEGRAM_TEXT_LIMIT - header.length - footer.length;
  const clipped =
    cleanText.length > budget ? cleanText.slice(0, Math.max(0, budget)) : cleanText;

  const text = `${header}${clipped}${footer}`;

  try {
    const telegramRes = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    const telegramData = (await telegramRes.json()) as {
      ok?: boolean;
      description?: string;
    };

    if (!telegramData.ok) {
      // Upstream details stay server-side; the client only sees a generic code.
      console.error("Telegram API error:", telegramData.description);
      return jsonError("delivery_failed", 502);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Notify route failed:", err instanceof Error ? err.message : err);
    return jsonError("delivery_failed", 500);
  }
}

export function GET() {
  return jsonError("method_not_allowed", 405);
}
