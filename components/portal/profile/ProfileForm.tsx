
"use client";

import { FormEvent, useState, useTransition } from "react";
import { UserRound, Mail, Phone, MapPin, Save } from "lucide-react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { updateCurrentProfile } from "@/app/actions/profile-actions";
import { CurrentProfile } from "@/lib/auth/getCurrentProfile";

interface ProfileFormProps {
  profile: CurrentProfile;
}

export default function ProfileForm({ profile }: ProfileFormProps) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage("");

    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
      const result = await updateCurrentProfile(formData);

      setSuccess(result.success);
      setMessage(result.message ?? "");

      if (result.success) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Personal Information */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-100 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <UserRound size={22} />
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Personal Information
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage your personal and contact details.
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Full Name
            </label>

            <Input
              name="fullName"
              defaultValue={profile.full_name ?? ""}
              placeholder="Enter your full name"
              required
              minLength={2}
              maxLength={100}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Mobile Number
            </label>

            <div className="relative">
              <Phone
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <Input
                name="mobile"
                defaultValue={profile.mobile ?? ""}
                placeholder="+91 9876543210"
                className="pl-10"
                required
                maxLength={20}
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <Input
                value={profile.email ?? ""}
                readOnly
                className="cursor-not-allowed bg-slate-100 pl-10 dark:bg-slate-800/60"
              />
            </div>

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Your registered email address cannot be changed here.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              I am listing properties as <span className="text-red-500">*</span>
            </label>

            <div className="grid grid-cols-2 gap-4">
              {(["Owner", "Broker"] as const).map((type) => (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center justify-center gap-3 rounded-xl border p-4 transition ${
                    profile.seller_type === type
                      ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-500/10 dark:text-blue-400 dark:ring-blue-900/40"
                      : "border-slate-300 bg-white text-slate-700 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="sellerType"
                    value={type}
                    defaultChecked={profile.seller_type === type}
                    required
                    className="h-4 w-4 accent-blue-600"
                  />
                  <span className="font-semibold">{type}</span>
                </label>
              ))}
            </div>

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Select whether you are listing properties as an Owner or a Broker.
              This selection will apply to your property listings.
            </p>
          </div>

          <div className="md:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
              Address
            </label>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-3 top-4 text-slate-400"
              />

              <textarea
                name="address"
                defaultValue={profile.address ?? ""}
                placeholder="Enter your complete address"
                maxLength={300}
                rows={3}
                className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-10 pr-4 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-blue-500 dark:focus:ring-blue-900/40"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Account Information */}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Account Information
        </h2>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Your account details are managed by RSN Estates.
        </p>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
            Current Plan
          </label>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {profile.plan || "Standard"}
          </div>
        </div>
      </div>

      {/* Feedback */}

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

      {/* Save */}

      <div className="flex justify-end">
        <Button type="submit" disabled={isPending}>
          <Save size={18} className="mr-2" />
          {isPending ? "Saving..." : "Save Changes"}
        </Button>
      </div>

    </form>
  );
}
