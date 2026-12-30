"use client";

import { useRouter } from "next/navigation";

import { Shield, User, ChevronRight } from "lucide-react";

import { PortalUser } from "@/lib/repositories/users/userRepository";

// =====================================================
// Props
// =====================================================

interface UserRowProps {
  user: PortalUser;
}

// =====================================================
// Component
// =====================================================

export default function UserRow({
  user,
}: UserRowProps) {
  const router = useRouter();

  function openUser() {
    router.push(`/portal/users/${user.userId}`);
  }

  return (
    <tr
      onClick={openUser}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          openUser();
        }
      }}
      tabIndex={0}
      role="link"
      aria-label={`View details for ${user.fullName}`}
      className="cursor-pointer border-b border-slate-100 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500 dark:border-slate-800 dark:hover:bg-slate-800/70"
    >
      {/* ============================================
          Name
      ============================================ */}

      <td className="px-6 py-5 font-medium text-slate-900 dark:text-white">
        {user.fullName}
      </td>

      {/* ============================================
          Type
      ============================================ */}

      <td className="px-6 py-5">
        {user.type === "subadmin" ? (
          <span className="inline-flex items-center gap-2 rounded-full bg-violet-100 px-3 py-1 text-sm font-medium text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
            <Shield size={15} />
            Sub-Admin
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
            <User size={15} />
            {user.sellerType ?? "Profile Incomplete"}
          </span>
        )}
      </td>

      {/* ============================================
          Status
      ============================================ */}

      <td className="px-6 py-5 text-center">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            user.blocked
              ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
              : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300"
          }`}
        >
          {user.blocked ? "Blocked" : "Active"}
        </span>
      </td>

      {/* ============================================
          Properties
      ============================================ */}

      <td className="px-6 py-5 text-center font-medium text-slate-900 dark:text-white">
        {user.type === "subadmin"
          ? "—"
          : user.propertyCount}
      </td>
    </tr>
  );
}