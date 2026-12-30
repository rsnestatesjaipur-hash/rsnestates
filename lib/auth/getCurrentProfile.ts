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
  seller_type: "Owner" | "Broker" | null;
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
    .select("full_name,email,plan,seller_type")
    .eq("user_id", user.id)
    .maybeSingle();

  return {
    full_name: data?.full_name ?? user.user_metadata?.full_name ?? null,
    email: user.email ?? data?.email ?? null,
    plan: data?.plan ?? null,
    mobile: user.user_metadata?.mobile ?? null,
    address: user.user_metadata?.address ?? null,
    seller_type:
      data?.seller_type === "Owner" || data?.seller_type === "Broker"
        ? data.seller_type
        : null,
  };
}