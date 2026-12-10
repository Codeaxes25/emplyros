import type { Metadata } from "next";
import { site } from "@/lib/site";

const coreKeywords = [
  "AI HR software India",
  "HRMS software India",
  "employee management software",
  "payroll and attendance management",
  "people intelligence platform",
  "AI recruitment software",
  "workforce analytics",
  "talent management software",
  "HR technology for Indian businesses",
];

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  openGraphType?: "website" | "article";
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  openGraphType = "website",
}: PageMetadataInput): Metadata {
  const absoluteUrl = new URL(path, site.url).toString();
  const cleanTitle = title
    .replace(/\s+EmplyrOS$/i, "")
    .replace(/^EmplyrOS\s+/i, "")
    .trim();
  const brandedTitle = `${cleanTitle} | EmplyrOS`;

  return {
    title: { absolute: brandedTitle },
    description,
    keywords: [...coreKeywords, ...keywords],
    alternates: { canonical: path },
    openGraph: {
      type: openGraphType,
      locale: "en_IN",
      siteName: site.name,
      title: brandedTitle,
      description,
      url: absoluteUrl,
    },
    twitter: {
      card: "summary_large_image",
      title: brandedTitle,
      description,
    },
  };
}
