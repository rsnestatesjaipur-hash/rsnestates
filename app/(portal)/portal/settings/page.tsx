
import { redirect } from "next/navigation";

import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import { getCurrentProfile } from "@/lib/auth/getCurrentProfile";
import { getSettings } from "@/lib/repositories/settingsRepository";

import SettingsForm from "@/components/portal/settings/SettingsForm";
import AccountSettings from "@/components/portal/settings/AccountSettings";

export default async function SettingsPage() {
  const role = await getCurrentUserRole();

  if (!role) {
    redirect("/portal/login");
  }

  // Admins retain the existing website settings.
  if (role === "admin") {
    const settings = await getSettings();

    return (
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Website Settings
          </h1>

          <p className="mt-2 text-slate-500 dark:text-slate-400">
            Manage your website settings.
          </p>
        </div>

        <SettingsForm initialData={settings} />
      </div>
    );
  }

  // Subadmins and registered users get personal account settings.
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/portal/login");
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Account Settings
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Manage your account information and security preferences.
        </p>
      </div>

      <AccountSettings
        profile={profile}
        role={role}
      />
    </div>
  );
}
