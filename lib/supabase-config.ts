/** Server-side settings: runtime bindings take precedence over Next.js build values. */
export function getSupabaseConfig() {
  return {
    url: process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "",
    anonKey:
      process.env.SUPABASE_ANON_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "",
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY || "",
  };
}

export function hasSupabaseConfig(admin = false) {
  const config = getSupabaseConfig();
  return Boolean(
    config.url && config.anonKey && (!admin || config.serviceRoleKey),
  );
}
