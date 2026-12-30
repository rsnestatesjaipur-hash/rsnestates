
"use server";

import { revalidatePath } from "next/cache";
import { createAuthClient } from "@/lib/supabase/auth-server";

export async function updateCurrentProfile(formData: FormData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const mobile = String(formData.get("mobile") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const sellerType = String(formData.get("sellerType") ?? "").trim();

  if (sellerType !== "Owner" && sellerType !== "Broker") {
    return {
      success: false,
      message: "Please select whether you are an Owner or Broker.",
    };
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return {
      success: false,
      message: "Please enter a valid full name.",
    };
  }

  if (!/^[0-9+\-\s()]{7,20}$/.test(mobile)) {
    return {
      success: false,
      message: "Please enter a valid mobile number.",
    };
  }

  if (address.length > 300) {
    return {
      success: false,
      message: "Address must be 300 characters or fewer.",
    };
  }

  const supabase = await createAuthClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "Your session has expired. Please sign in again.",
    };
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      full_name: fullName,
      seller_type: sellerType,
    })
    .eq("user_id", user.id);

  if (profileError) {
    console.error("Profile update error:", profileError);

    return {
      success: false,
      message: "Unable to update your profile. Please try again.",
    };
  }

  const { error: metadataError } = await supabase.auth.updateUser({
    data: {
      ...user.user_metadata,
      full_name: fullName,
      mobile,
      address,
    },
  });

  if (metadataError) {
    console.error("Profile metadata update error:", metadataError);

    return {
      success: false,
      message: "Your profile was partially updated. Please try saving again.",
    };
  }

  revalidatePath("/portal/profile");
  revalidatePath("/portal/dashboard");

  return {
    success: true,
    message: "Your profile has been updated successfully.",
  };
}
// =====================================================
// Update Account Password
// =====================================================

export async function updateAccountPassword(
  password: string
) {
  if (password.length < 8 || password.length > 72) {
    return {
      success: false,
      message: "Password must be between 8 and 72 characters.",
    };
  }

  const supabase = await createAuthClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return {
      success: false,
      message: "Your session has expired. Please sign in again.",
    };
  }

  const { error } = await supabase.auth.updateUser({
    password,
  });

  if (error) {
    console.error("Password update error:", error);

    return {
      success: false,
      message: error.message || "Unable to update your password.",
    };
  }

  revalidatePath("/portal/settings");

  return {
    success: true,
    message: "Your password has been updated successfully.",
  };
}