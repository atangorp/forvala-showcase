import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface GuestbookMessage {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar: string | null;
  /**
   * Never stored or exposed. Kept optional only so cached/local rows written
   * before the privacy migration still type-check. Authoritative admin flag is
   * `is_admin`, stamped server-side by the database trigger.
   */
  user_email?: never;
  is_admin?: boolean;
  message: string;
  created_at: string;
}

const rawUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseUrl = rawUrl.replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

/** Owner identity used for admin-only UI affordances (never trusted for auth). */
export const ADMIN_EMAIL = (
  process.env.NEXT_PUBLIC_ADMIN_EMAIL || "fathanorvala1@gmail.com"
)
  .toLowerCase()
  .trim();

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey!, {
      auth: {
        flowType: "pkce",
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
      },
    })
  : null;

const AUTH_HASH_PATTERN = /(access_token|refresh_token|provider_token|provider_refresh_token|expires_at|token_type)=/i;

/**
 * Scrub OAuth callback tokens/codes from the browser URL bar after Supabase
 * has processed the session, preserving unrelated params such as `?comment=...`.
 */
export function stripAuthUrlArtifacts(): void {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  let changed = false;

  if (url.hash && AUTH_HASH_PATTERN.test(url.hash)) {
    url.hash = "";
    changed = true;
  }

  for (const param of ["code", "error", "error_code", "error_description"]) {
    if (url.searchParams.has(param)) {
      url.searchParams.delete(param);
      changed = true;
    }
  }

  if (changed) {
    const clean = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState(null, "", clean);
  }
}

// Fabricated "testimonials" were removed from this file on purpose.
// The guestbook now renders an honest empty state instead (see ChatWidget),
// so no invented praise from non-existent people can ever be shown on a live
// domain. Supabase being unconfigured must degrade to "no messages", not to
// fake social proof.
