import { createServerSupabaseClient } from "./server";

export async function getCurrentAdmin() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    // If Supabase is not configured yet, return null or a dev session flag
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  // If ADMIN_EMAIL is set, enforce matching email
  const adminEmail = process.env.ADMIN_EMAIL;
  if (adminEmail && user.email !== adminEmail) {
    return null;
  }

  return user;
}
