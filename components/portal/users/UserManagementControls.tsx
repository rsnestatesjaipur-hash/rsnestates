"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  toggleFeaturePermission,
  toggleUserBlock,
} from "@/app/actions/user-actions";

interface UserManagementControlsProps {
  userId: string;
  blocked: boolean;
  canFeatureProperty: boolean;
}

export default function UserManagementControls({
  userId,
  blocked,
  canFeatureProperty,
}: UserManagementControlsProps) {
  const router = useRouter();

  const [isBlocked, setIsBlocked] = useState(blocked);
  const [canFeature, setCanFeature] = useState(canFeatureProperty);
  const [loading, setLoading] = useState<
    "block" | "feature" | null
  >(null);
  const [message, setMessage] = useState("");

  async function handleBlockToggle() {
    setLoading("block");
    setMessage("");

    const result = await toggleUserBlock(userId, !isBlocked);

    if (result.success) {
      setIsBlocked(!isBlocked);
      setMessage(result.message);
      router.refresh();
    } else {
      setMessage(result.message);
    }

    setLoading(null);
  }

  async function handleFeatureToggle() {
    setLoading("feature");
    setMessage("");

    const result = await toggleFeaturePermission(
      userId,
      !canFeature
    );

    if (result.success) {
      setCanFeature(!canFeature);
      setMessage(result.message);
      router.refresh();
    } else {
      setMessage(result.message);
    }

    setLoading(null);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-medium text-slate-900 dark:text-white">
            Feature Property Permission
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Allow this user to feature their properties.
          </p>
        </div>

        <button
          type="button"
          onClick={handleFeatureToggle}
          disabled={loading !== null}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            canFeature
              ? "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300"
              : "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300"
          }`}
        >
          {loading === "feature"
            ? "Updating..."
            : canFeature
              ? "Disable Permission"
              : "Enable Permission"}
        </button>
      </div>

      <div className="border-t border-slate-100 dark:border-slate-800" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-medium text-slate-900 dark:text-white">
            Account Access
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {isBlocked
              ? "This user is currently blocked from accessing the portal."
              : "This user currently has access to the portal."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleBlockToggle}
          disabled={loading !== null}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
            isBlocked
              ? "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300"
              : "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300"
          }`}
        >
          {loading === "block"
            ? "Updating..."
            : isBlocked
              ? "Unblock User"
              : "Block User"}
        </button>
      </div>

      {message && (
        <p
          role="status"
          className="rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700 dark:bg-slate-800 dark:text-slate-300"
        >
          {message}
        </p>
      )}
    </div>
  );
}