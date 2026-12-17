"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { signOut } from "@/lib/supabase/auth";

export default function LogoutButton() {
  // =====================================================
  // State
  // =====================================================

  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  // =====================================================
  // Logout
  // =====================================================

  async function handleLogout() {
    setLoading(true);

    try {
      await signOut();

      router.replace("/portal/login");

      router.refresh();
    } catch (error) {
      console.error(
        "Logout failed:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // Render
  // =====================================================

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-900 dark:hover:bg-red-950/30 dark:hover:text-red-400"
    >
      {loading
        ? "Signing Out..."
        : "Logout"}
    </button>
  );
}