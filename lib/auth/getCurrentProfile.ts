
import { createAuthClient } from "@/lib/supabase/auth-server";

// =====================================================
// Current Profile
// =====================================================

export interface CurrentProfile {
  full_name: string | null;
  email: string | null;
  plan: string | null;
  mobile: string | null;
  address: string | null;
}

export async function getCurrentProfile(): Promise<CurrentProfile | null> {
  const supabase = await createAuthClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data } = await supabase
    .from("profiles")
    .select("full_name,email,plan")
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    full_name: data?.full_name ?? user.user_metadata?.full_name ?? null,
    email: user.email ?? data?.email ?? null,
    plan: data?.plan ?? null,
    mobile: user.user_metadata?.mobile ?? null,
    address: user.user_metadata?.address ?? null,
  };
}
