import { AudienceDirectory } from "@/components/solution-audience-directory";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Industry-Specific HR Software Solutions",
  description: "Explore how EmplyrOS HR software can support hiring and people workflows in technology, manufacturing, healthcare, retail, financial services and professional services.",
  path: "/solutions/by-industry",
  keywords: ["industry-specific HR software India", "HRMS by industry", "sector-based recruitment software"],
});

export default function SolutionsByIndustryPage() {
  return <AudienceDirectory group="industry" />;
}
