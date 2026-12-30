import { notFound, redirect } from "next/navigation";

import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import { getUserById } from "@/lib/repositories/users/userRepository";
import UserManagementControls from "@/components/portal/users/UserManagementControls";

interface UserDetailsPageProps {
  params: Promise<{
    userId: string;
  }>;
}

export default async function UserDetailsPage({
  params,
}: UserDetailsPageProps) {
  const { userId } = await params;

  const role = await getCurrentUserRole();

  if (!role) {
    redirect("/portal/login");
  }

  if (role !== "admin") {
    redirect("/portal/dashboard");
  }

  const user = await getUserById(userId);

  if (!user) {
    notFound();
  }

  const isSubAdmin = user.type === "subadmin";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            User Details
          </h2>

          <p className="mt-1 text-slate-500 dark:text-slate-400">
            View and manage this account.
          </p>
        </div>

        <a
          href="/portal/users"
          className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          Back to Users
        </a>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5 dark:border-slate-800">
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {user.fullName}
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {isSubAdmin ? "Sub-Admin Account" : "User Account"}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-sm font-semibold ${
              user.blocked
                ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
            }`}
          >
            {user.blocked ? "Blocked" : "Active"}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2">
          <Detail label="Full Name" value={user.fullName} />
          <Detail label="Email Address" value={user.email || "Not provided"} />
          <Detail label="Mobile Number" value={user.mobile || "Not provided"} />
          <Detail
            label="Account Type"
            value={isSubAdmin ? "Sub-Admin" : "User"}
          />
          <Detail
            label="Seller Classification"
            value={
              isSubAdmin
                ? "Not applicable"
                : user.sellerType ?? "Profile Incomplete"
            }
          />
          <Detail
            label="Account Status"
            value={user.blocked ? "Blocked" : "Active"}
          />
          <Detail
            label="Properties"
            value={String(user.propertyCount)}
          />
          <Detail
            label="Account Active"
            value={user.active ? "Yes" : "No"}
          />
          <Detail
            label="Can Feature Properties"
            value={user.canFeatureProperty ? "Enabled" : "Disabled"}
          />
        </div>
      </div>

      {!isSubAdmin && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Account Management
          </h3>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage this user's account permissions and access.
          </p>

          <div className="mt-5">
            <UserManagementControls
              userId={user.userId}
              blocked={user.blocked}
              canFeatureProperty={user.canFeatureProperty}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 break-words font-medium text-slate-900 dark:text-white">
        {value}
      </p>
    </div>
  );
}