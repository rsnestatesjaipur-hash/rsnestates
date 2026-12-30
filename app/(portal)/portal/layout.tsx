import { ReactNode } from "react";
import { redirect } from "next/navigation";

import PortalLayout from "@/components/portal/PortalLayout";

import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import { getCurrentProfile } from "@/lib/auth/getCurrentProfile";

// =====================================================
// Props
// =====================================================

interface LayoutProps {
  children: ReactNode;
}

// =====================================================
// Layout
// =====================================================

export default async function Layout({
  children,
}: LayoutProps) {
  const [role, profile] =
    await Promise.all([
      getCurrentUserRole(),
      getCurrentProfile(),
    ]);

  // Block unauthenticated and blocked users from the portal.
  if (!role) {
    redirect("/portal/login");
  }

  return (
    <PortalLayout
      role={role}
      profile={profile}
    >
      {children}
    </PortalLayout>
  );
}