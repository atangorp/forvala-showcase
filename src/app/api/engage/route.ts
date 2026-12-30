import { NextRequest, NextResponse } from "next/server";
import { EMAIL_ADDRESS } from "@/data/contact";

const MAX_BODY_CHARS = 6_000;
const MAX_EMAIL_CHARS = 120;
const MAX_SUBJECT_CHARS = 140;
const MAX_DESC_CHARS = 2_000;
const TELEGRAM_TEXT_LIMIT = 4_096;

const RATE_WINDOW_MS = 10 * 60 * 1000;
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

function isTrustedRequest(req: NextRequest): boolean {
  const selfOrigin = req.nextUrl.origin.replace(/\/+$/, "");
  const extra = (process.env.NOTIFY_ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean);
  const allowed = new Set([selfOrigin, ...extra]);

  const originHeader = req.headers.get("origin");
  const refererHeader = req.headers.get("referer");
  const secFetchSite = req.headers.get("sec-fetch-site");

  if (originHeader && !allowed.has(originHeader.replace(/\/+$/, ""))) return false;
  if (originHeader) return true;
  if (refererHeader) {
    try {
      return allowed.has(new URL(refererHeader).origin);
    } catch {
      return false;
    }
  }
  return secFetchSite === "same-origin" || secFetchSite === "none";
}

const escapeHtml = (str: string) =>
  str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const isEmail = (value: string) =>
  /^[^\s@]{1,64}@[^\s@.]+(\.[^\s@.]+)+$/.test(value);

function jsonError(message: string, status: number) {
  return NextResponse.json({ success: false, error: message }, { status });
}

export async function POST(req: NextRequest) {
  if (!isTrustedRequest(req)) return jsonError("forbidden_origin", 403);
  if (isRateLimited(getClientKey(req))) return jsonError("rate_limited", 429);

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonError("invalid_content_type", 415);
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY_CHARS) return jsonError("payload_too_large", 413);

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return jsonError("invalid_json", 400);
  }

  if (!parsed || typeof parsed !== "object") {
    return jsonError("invalid_payload", 400);
  }

  const { senderEmail, subject, description } = parsed as Record<string, unknown>;
  if (typeof subject !== "string" || typeof description !== "string") {
    return jsonError("invalid_payload", 400);
  }

  const cleanSubject = subject.replace(/[\u0000-\u001F]/g, "").trim();
  const cleanDesc = description.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").trim();
  if (!cleanSubject || cleanSubject.length > MAX_SUBJECT_CHARS) {
    return jsonError("invalid_subject", 400);
  }
  if (!cleanDesc || cleanDesc.length > MAX_DESC_CHARS) {
    return jsonError("invalid_description", 400);
  }

  const rawEmail = typeof senderEmail === "string" ? senderEmail.trim() : "";
  if (rawEmail.length > MAX_EMAIL_CHARS || (rawEmail && !isEmail(rawEmail))) {
    return jsonError("invalid_email", 400);
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM?.trim() || "Forvala <onboarding@resend.dev>";
  const botToken = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!resendKey && (!botToken || !chatId)) {
    return jsonError("not_configured", 503);
  }

  let deliveredEmail = false;
  let deliveredTelegram = false;

  // 1. Direct email via Resend if configured
  if (resendKey) {
    try {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [EMAIL_ADDRESS],
          reply_to: rawEmail || undefined,
          subject: `[Forvala] ${cleanSubject}`,
          text: `Dari: ${rawEmail || "Tidak dicantumkan"}\nTujuan: ${cleanSubject}\n\n${cleanDesc}`,
        }),
      });
      if (emailRes.ok) deliveredEmail = true;
    } catch (err) {
      console.error("Resend delivery failed:", err instanceof Error ? err.message : err);
    }
  }

  // 2. Instant Telegram forward if configured
  if (botToken && chatId) {
    const timestamp = new Date().toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
    const header =
      `📩 <b>Pesan Engage Baru — Forvala</b>\n\n` +
      `👤 <b>Email Pengirim:</b> ${escapeHtml(rawEmail || "Tidak dicantumkan")}\n` +
      `📌 <b>Judul / Tujuan:</b> ${escapeHtml(cleanSubject)}\n\n` +
      `📝 <b>Deskripsi:</b>\n`;
    const footer = `\n\n⏰ <b>Waktu:</b> ${timestamp} WIB`;
    const budget = TELEGRAM_TEXT_LIMIT - header.length - footer.length;
    const body = escapeHtml(cleanDesc).slice(0, Math.max(0, budget));

    try {
      const tgRes = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: `${header}${body}${footer}`,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      });
      const tgData = (await tgRes.json()) as { ok?: boolean };
      if (tgData.ok) deliveredTelegram = true;
    } catch (err) {
      console.error("Telegram delivery failed:", err instanceof Error ? err.message : err);
    }
  }

  if (!deliveredEmail && !deliveredTelegram) {
    return jsonError("delivery_failed", 502);
  }

  return NextResponse.json({
    success: true,
    channels: { email: deliveredEmail, telegram: deliveredTelegram },
  });
}

export function GET() {
  return jsonError("method_not_allowed", 405);
}
