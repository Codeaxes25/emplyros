import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceSolutionPage, getAudience, getAudienceGroup } from "@/components/solution-audience-directory";
import { professionSolutions } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return professionSolutions.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getAudience("profession", slug);
  if (!item) return { title: "Profession solution not found", robots: { index: false, follow: false } };

  return createPageMetadata({
    title: `${item.name} HR Software Solutions`,
    description: item.description,
    path: `${getAudienceGroup("profession").path}/${item.slug}`,
    keywords: [...item.keywords, `${item.name} people management software`],
  });
}

export default async function ProfessionSolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getAudience("profession", slug);
  if (!item) notFound();

  return <AudienceSolutionPage group="profession" item={item} />;
}
