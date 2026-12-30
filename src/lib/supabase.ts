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
  ? createClient(supabaseUrl, supabaseAnonKey!)
  : null;

// Fabricated "testimonials" were removed from this file on purpose.
// The guestbook now renders an honest empty state instead (see ChatWidget),
// so no invented praise from non-existent people can ever be shown on a live
// domain. Supabase being unconfigured must degrade to "no messages", not to
// fake social proof.
