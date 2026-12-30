import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { getAllBlogSlugs } from "@/content/blogs";

const BASE_URL = "https://www.rsnestates.com";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// =====================================================
// Static Blog Routes
// =====================================================

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({
    slug,
  }));
}

// =====================================================
// Dynamic Blog SEO Metadata
// =====================================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const blogModule = await import(
      `@/content/blogs/${slug}/page`
    );

    const existingMetadata: Metadata = blogModule.metadata ?? {
      title: "RSN Estates Blog",
    };

    const canonicalUrl = `${BASE_URL}/blogs/${slug}`;

    return {
      ...existingMetadata,

      alternates: {
        ...existingMetadata.alternates,
        canonical: canonicalUrl,
      },

      robots: {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          "max-image-preview": "large",
          "max-snippet": -1,
          "max-video-preview": -1,
        },
      },

      openGraph: {
        ...existingMetadata.openGraph,
        url: canonicalUrl,
      },

      twitter: {
        ...existingMetadata.twitter,
      },
    };
  } catch {
    return {
      title: "Blog Not Found | RSN Estates",
      robots: {
        index: false,
        follow: true,
      },
    };
  }
}

// =====================================================
// Blog Page
// =====================================================

export default async function BlogPage({
  params,
}: PageProps) {
  const { slug } = await params;

  if (!getAllBlogSlugs().includes(slug)) {
    notFound();
  }

  const blogModule = await import(
    `@/content/blogs/${slug}/page`
  );

  const Blog = blogModule.default;

  return <Blog />;
}