import Card from "@/components/ui/Card";

import { getCurrentUserRole } from "@/lib/auth/getCurrentUserRole";
import { getAllLocalities } from "@/lib/repositories/localityRepository";
import { getAllProperties } from "@/lib/repositories/propertyRepository";
import Link from "next/link";
import { Plus, Building2, ImageOff, Pencil } from "lucide-react";
import { getCurrentProfile } from "@/lib/auth/getCurrentProfile";

// =====================================================
// Dashboard
// =====================================================

export default async function DashboardPage() {
  const role = await getCurrentUserRole();

  const [propertiesResult, profile] = await Promise.all([
    getAllProperties({
      includeUnpublished: role === "user",
    }),
    getCurrentProfile(),
  ]);

  const properties = propertiesResult ?? [];

  // ===================================================
  // Property Owner Dashboard
  // ===================================================

  if (role === "user") {
    const publishedProperties = properties.filter(
      (property) => property.published
    ).length;

    const draftProperties = properties.filter(
      (property) => !property.published
    ).length;

    const featuredProperties = properties.filter(
      (property) => property.featured
    ).length;

    const recentProperties = properties.slice(0, 5);

    const firstName =
      profile?.full_name?.trim().split(/\s+/)[0] || "there";

    return (
      <div className="space-y-8">
        {/* Welcome and Add Property */}

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Welcome back, {firstName}!
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Here is an overview of your property listings.
            </p>
          </div>

          <Link
            href="/portal/properties/new"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            <Plus size={19} />
            Add Property
          </Link>
        </div>

        {/* Statistics */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "My Properties",
              value: properties.length,
              icon: Building2,
              color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
            },
            {
              label: "Published",
              value: publishedProperties,
              icon: Building2,
              color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
            },
            {
              label: "Drafts",
              value: draftProperties,
              icon: Pencil,
              color: "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400",
            },
            {
              label: "Featured",
              value: featuredProperties,
              icon: ImageOff,
              color: "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <Card key={item.label} className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {item.label}
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
                      {item.value}
                    </h2>
                  </div>

                  <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={23} />
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Recent Properties */}

        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-slate-200 p-5 dark:border-slate-700 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Recent Properties
              </h2>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Your latest property listings.
              </p>
            </div>

            <Link
              href="/portal/properties"
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
            >
              View Properties →
            </Link>
          </div>

          {recentProperties.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <Building2
                size={42}
                className="mx-auto text-slate-300 dark:text-slate-600"
              />

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                No properties yet
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Add your first property to get started.
              </p>

              <Link
                href="/portal/properties/new"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus size={17} />
                Add Property
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-700">
              {recentProperties.map((property) => (
                <div
                  key={property.id}
                  className="flex flex-col gap-4 p-5 transition hover:bg-slate-50 dark:hover:bg-slate-800/50 sm:flex-row sm:items-center"
                >
                  <div className="h-20 w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 sm:w-28 sm:shrink-0">
                    {property.featuredImage ? (
                      <img
                        src={property.featuredImage}
                        alt={property.title}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <ImageOff
                          size={25}
                          className="text-slate-400"
                        />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-slate-900 dark:text-white">
                      {property.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {property.locality || "Location not specified"}
                      {property.priceLabel
                        ? ` · ${property.priceLabel}`
                        : ""}
                    </p>

                    <span
                      className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        property.published
                          ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400"
                          : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                      }`}
                    >
                      {property.published ? "Published" : "Draft"}
                    </span>
                  </div>

                  <Link
                    href={`/portal/properties/${property.id}/edit`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-700"
                  >
                    <Pencil size={15} />
                    Edit
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    );
  }

  // ===================================================
  // Admin / Sub-Admin Dashboard
  // ===================================================

  const localities =
    (await getAllLocalities()) ?? [];

  const featuredProperties =
    properties.filter(
      (property) => property.featured
    ).length;

return (
  <div className="space-y-6">
    {/* =========================================
        Statistics
    ========================================= */}

    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {/* =========================================
          Total Properties
      ========================================= */}

      <Card className="p-6">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Total Properties
        </p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
          {properties.length}
        </h2>
      </Card>

      {/* =========================================
          Featured Properties
      ========================================= */}

      <Card className="p-6">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Featured Properties
        </p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
          {featuredProperties}
        </h2>
      </Card>

      {/* =========================================
          Published Localities
      ========================================= */}

      <Card className="p-6">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Published Localities
        </p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
          {localities.length}
        </h2>
      </Card>

      {/* =========================================
          Total Inventory
      ========================================= */}

      <Card className="p-6">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Total Inventory
        </p>

        <h2 className="mt-2 text-4xl font-bold text-slate-900 dark:text-white">
          {properties.length}
        </h2>
      </Card>
    </div>

    {/* =========================================
        Admin Tools
    ========================================= */}

    {role === "admin" && (
      <Card className="p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              🤖 Demo Property Generator
            </h2>

            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Generate realistic demo properties for testing, development and SEO validation.
            </p>
          </div>

          <a
            href="/portal/demo-generator"
            className="inline-flex items-center justify-center rounded-xl bg-amber-500 px-6 py-3 font-semibold text-slate-900 transition hover:bg-amber-400"
          >
            Open Generator →
          </a>
        </div>
      </Card>
    )}
  </div>
);
}