const requiredEnv = (value: string | undefined, name: string) => {
  if (!value) {
    throw new Error(`${name} is not configured`);
  }

  return value;
};

export const SUPABASE_URL = requiredEnv(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  "EXPO_PUBLIC_SUPABASE_URL"
);

export const SUPABASE_ANON_KEY = requiredEnv(
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  "EXPO_PUBLIC_SUPABASE_ANON_KEY"
);

export const BUILDER_FALLBACK_IMAGE_URL = requiredEnv(
  process.env.EXPO_PUBLIC_BUILDER_FALLBACK_IMAGE_URL,
  "EXPO_PUBLIC_BUILDER_FALLBACK_IMAGE_URL"
);