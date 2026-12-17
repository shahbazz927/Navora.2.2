import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const normalizeSupabaseUrl = (candidate?: string): string | null => {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  if (!trimmed) return null;

  // Direct project ID (e.g. "jurgmbsadbpivogtzqcs")
  if (/^[a-z0-9_-]+$/i.test(trimmed) && !trimmed.includes(".")) {
    return `https://${trimmed}.supabase.co`;
  }

  // Without protocol (e.g. "jurgmbsadbpivogtzqcs.supabase.co")
  if (/^[a-z0-9_.-]+\.supabase\.co$/i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return trimmed;
    }
  } catch {
    return null;
  }
  return null;
};

const candidateUrls = [
  import.meta.env.NEXT_PUBLIC_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_URL,
];

let resolvedUrl: string | null = null;
for (const candidate of candidateUrls) {
  const normalized = normalizeSupabaseUrl(candidate);
  if (normalized) {
    resolvedUrl = normalized;
    break;
  }
}

const anonKey = (
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
)?.trim();

export const isSupabaseConfigured = Boolean(resolvedUrl && anonKey);

export const supabase: SupabaseClient | null =
  isSupabaseConfigured && resolvedUrl && anonKey
    ? createClient(resolvedUrl, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;

export const SUPABASE_SETUP_MESSAGE =
  "Supabase authentication is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local and restart the dev server to enable registration, login, and protected Dashboard persistence.";
