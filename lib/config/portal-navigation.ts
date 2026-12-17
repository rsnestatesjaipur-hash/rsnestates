import {
  LayoutDashboard,
  Building2,
  Users,
  MapPinned,
  MessageSquare,
  LifeBuoy,
  Settings,
  UserRound,
} from "lucide-react";

// =====================================================
// Portal Roles
// =====================================================

export type PortalRole =
  | "admin"
  | "subadmin"
  | "user";

// =====================================================
// Navigation Item
// =====================================================

export interface PortalNavigationItem {
  title: string;
  href: string;
  icon: typeof LayoutDashboard;
  roles: PortalRole[];
}

// =====================================================
// Portal Navigation
// =====================================================

export const portalNavigation: PortalNavigationItem[] = [
  // ===================================================
  // Dashboard
  // ===================================================

  {
    title: "Dashboard",
    href: "/portal/dashboard",
    icon: LayoutDashboard,
    roles: [
      "admin",
      "subadmin",
      "user",
    ],
  },

  // ===================================================
  // Properties
  // ===================================================

  {
    title: "Properties",
    href: "/portal/properties",
    icon: Building2,
    roles: [
      "admin",
      "subadmin",
      "user",
    ],
  },

    // ===================================================
  // My Profile
  // ===================================================

  {
    title: "My Profile",
    href: "/portal/profile",
    icon: UserRound,
    roles: ["admin", "subadmin", "user"],
  },

  // ===================================================
  // Users (Admin Only)
  // ===================================================

  {
    title: "Users",
    href: "/portal/users",
    icon: Users,
    roles: ["admin"],
  },

  // ===================================================
  // Localities (Admin Only)
  // ===================================================

  {
    title: "Localities",
    href: "/portal/localities",
    icon: MapPinned,
    roles: ["admin"],
  },

  // ===================================================
  // Enquiries (Admin Only)
  // ===================================================

  {
    title: "Enquiries",
    href: "/portal/enquiries",
    icon: MessageSquare,
    roles: ["admin"],
  },

  { title: "Support Tickets", href: "/portal/tickets", icon: LifeBuoy, roles: ["admin", "user"] },

  // ===================================================
  // Settings (All Portal Users)
  // ===================================================

  {
    title: "Settings",
    href: "/portal/settings",
    icon: Settings,
    roles: ["admin", "subadmin", "user"],
  },
];
