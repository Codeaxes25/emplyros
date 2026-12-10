import { AudienceDirectory } from "@/components/solution-audience-directory";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "HR Software Solutions by Profession",
  description: "See how EmplyrOS can help HR teams, talent acquisition, people leaders, founders, operations managers and recruitment agencies.",
  path: "/solutions/by-profession",
  keywords: ["HR software by profession", "HR tools for recruiters India", "people operations software"],
});

export default function SolutionsByProfessionPage() {
  return <AudienceDirectory group="profession" />;
}
