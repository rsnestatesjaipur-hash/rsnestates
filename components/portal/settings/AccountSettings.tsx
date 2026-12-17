"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import {
  ShieldCheck,
  KeyRound,
  UserRound,
  Mail,
  Crown,
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";

import { updateAccountPassword } from "@/app/actions/profile-actions";
import { CurrentProfile } from "@/lib/auth/getCurrentProfile";
import { PortalRole } from "@/lib/config/portal-navigation";

interface AccountSettingsProps {
  profile: CurrentProfile;
  role: PortalRole;
}

export default function AccountSettings({
  profile,
  role,
}: AccountSettingsProps) {
  const [isPending, startTransition] = useTransition();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  function handlePasswordUpdate(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setMessage("");
    setSuccess(false);

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    startTransition(async () => {
      const result = await updateAccountPassword(password);

      setSuccess(result.success);
      setMessage(result.message ?? "");

      if (result.success) {
        setPassword("");
        setConfirmPassword("");
      }
    });
  }

  const roleLabel =
    role === "admin"
      ? "Administrator"
      : role === "subadmin"
        ? "Sub Administrator"
        : "Registered User";

  return (
    <div className="mx-auto max-w-5xl space-y-7">

      {/* Account Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <UserRound size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Account Overview
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Information about your RSN Estates account.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
              Registered Email
            </p>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
              <Mail size={18} className="text-slate-400" />

              <span className="break-all text-sm font-medium text-slate-800 dark:text-slate-200">
                {profile.email || "Not available"}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
              Account Role
            </p>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
              <ShieldCheck size={18} className="text-blue-500" />

              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {roleLabel}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
              Current Plan
            </p>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
              <Crown size={18} className="text-amber-500" />

              <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {profile.plan || "Standard"}
              </span>
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
              Account Access
            </p>

            <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3 dark:border-green-900/50 dark:bg-green-900/10">
              <ShieldCheck size={18} className="text-green-600 dark:text-green-400" />

              <span className="text-sm font-medium text-green-700 dark:text-green-400">
                Active
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Security */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-purple-100 p-3 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
            <LockKeyhole size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Security
            </h2>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Keep your account secure by updating your password.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordUpdate} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              New Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter new password"
                minLength={8}
                maxLength={72}
                autoComplete="new-password"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-900/40"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Confirm New Password
            </label>

            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Confirm new password"
                minLength={8}
                maxLength={72}
                autoComplete="new-password"
                required
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 pr-12 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-900/40"
              />

              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {message && (
            <div
              role="status"
              className={`rounded-xl border p-4 text-sm ${
                success
                  ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-900/20 dark:text-green-400"
                  : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-900/20 dark:text-red-400"
              }`}
            >
              {message}
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Use at least 8 characters for your new password.
            </p>

            <button
              type="submit"
              disabled={isPending || !password || !confirmPassword}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <KeyRound size={17} />

              {isPending ? "Updating..." : "Update Password"}
            </button>
          </div>

        </form>
      </section>

      {/* Account Recovery */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-amber-100 p-3 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Account Recovery
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
              If you forget your password or cannot access your account,
              use the password recovery process to regain access.
            </p>

            <Link
              href="/portal/forgot-password"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              Recover Account
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
