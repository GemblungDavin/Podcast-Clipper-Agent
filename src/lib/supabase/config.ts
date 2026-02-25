const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

// Fallback agar app tetap bisa boot untuk tes UI lokal tanpa setup Supabase.
export const resolvedSupabaseUrl = supabaseUrl ?? 'https://example.supabase.co';
export const resolvedSupabaseAnonKey = supabaseAnonKey ?? 'public-anon-key-placeholder';
