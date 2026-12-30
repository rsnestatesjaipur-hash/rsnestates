"use server";

import { revalidatePath } from "next/cache";

import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import { supabaseServer } from "@/lib/supabase/server";

// =====================================================
// Toggle Feature Permission
// =====================================================

export async function toggleFeaturePermission(
  userId: string,
  enabled: boolean
) {
  const role = await getCurrentUserRole();

  if (role !== "admin") {
    return {
      success: false,
      message: "Only Admin can manage user permissions.",
    };
  }

  if (!userId || typeof enabled !== "boolean") {
    return {
      success: false,
      message: "Invalid request.",
    };
  }

  const { error } = await supabaseServer
    .from("users")
    .update({ can_feature_property: enabled })
    .eq("user_id", userId);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  revalidatePath("/portal/users");

  return {
    success: true,
    message: "Permission updated successfully.",
  };
}

// =====================================================
// Block / Unblock User
// =====================================================

export async function toggleUserBlock(
  userId: string,
  blocked: boolean
) {
  const role = await getCurrentUserRole();

  if (role !== "admin") {
    return {
      success: false,
      message: "Only Admin can block or unblock users.",
    };
  }

  if (!userId || typeof blocked !== "boolean") {
    return {
      success: false,
      message: "Invalid request.",
    };
  }

  // Prevent blocking Admin or Sub-Admin accounts.

  const { data: targetRole, error: roleError } =
    await supabaseServer
      .from("user_roles")
      .select("role")
      .eq("id", userId)
      .maybeSingle();

  if (roleError) {
    return {
      success: false,
      message: roleError.message,
    };
  }

  if (
    targetRole?.role === "admin" ||
    targetRole?.role === "subadmin"
  ) {
    return {
      success: false,
      message: "Admin and Sub-Admin accounts cannot be blocked here.",
    };
  }

  // Update the user's profile block status.

  const { data, error } = await supabaseServer
    .from("profiles")
    .update({ blocked })
    .eq("user_id", userId)
    .select("user_id")
    .maybeSingle();

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  if (!data) {
    return {
      success: false,
      message: "User profile not found.",
    };
  }

  revalidatePath("/portal/users");

  return {
    success: true,
    message: blocked
      ? "User blocked successfully."
      : "User unblocked successfully.",
  };
}