
import { redirect } from "next/navigation";

import { getCurrentProfile } from "@/lib/auth/getCurrentProfile";
import ProfileForm from "@/components/portal/profile/ProfileForm";

export default async function ProfilePage() {
  const profile = await getCurrentProfile();

  if (!profile) {
    redirect("/portal/login");
  }

  return (
    <div className="mx-auto max-w-5xl">

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          My Profile
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Manage your personal information and contact details.
        </p>
      </div>

      <ProfileForm profile={profile} />

    </div>
  );
}
