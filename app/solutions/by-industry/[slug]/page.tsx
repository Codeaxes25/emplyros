import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceSolutionPage, getAudience, getAudienceGroup } from "@/components/solution-audience-directory";
import { industrySolutions } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return industrySolutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getAudience("industry", slug);
  if (!item) return { title: "Industry solution not found", robots: { index: false, follow: false } };

  return createPageMetadata({
    title: `${item.name} HR Software Solutions`,
    description: item.description,
    path: `${getAudienceGroup("industry").path}/${item.slug}`,
    keywords: [...item.keywords, `${item.name} people management software`],
  });
}

export default async function IndustrySolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getAudience("industry", slug);
  if (!item) notFound();

  return <AudienceSolutionPage group="industry" item={item} />;
}
