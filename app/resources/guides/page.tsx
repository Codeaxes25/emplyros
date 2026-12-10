import { CTA, Breadcrumbs, PageHero } from "@/components/site-primitives";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "People Intelligence Guides",
  description: "Practical guides for recruitment, workforce planning, skills intelligence and people operations.",
  path: "/resources/guides",
  keywords: ["HR guides India", "AI recruitment guide", "workforce planning guide", "people operations"],
});

const guides = [
  {
    title: "Map an AI recruitment workflow",
    description: "A starting framework for deciding where AI assistance belongs in a hiring process and where recruiters must retain review.",
    steps: ["Choose one role family and define the hiring problem.", "Write job-related criteria before reviewing applications.", "Mark the points where a recruiter checks evidence or overrides a result.", "Review candidate communication, consistency and process quality."],
  },
  {
    title: "Create a usable skills framework",
    description: "A practical way to describe the skills relevant to work without turning a profile into a fixed judgement of an employee.",
    steps: ["Start with a small set of roles and current work needs.", "Define skills and proficiency in language employees understand.", "Give employees and managers an update or correction path.", "Connect skills to real development and role conversations."],
  },
  {
    title: "Plan people analytics responsibly",
    description: "Use clear questions and reliable definitions to keep people measures relevant, proportionate and useful to decision-makers.",
    steps: ["Name the decision and the owner who will act on it.", "Agree on measure definitions, time periods and data limitations.", "Review context and privacy before sharing analysis.", "Record the interpretation, follow-up and review date."],
  },
  {
    title: "Set boundaries for people AI",
    description: "A checklist for explaining purpose, access, human review and escalation when AI supports a people workflow.",
    steps: ["Document the purpose and the task the system supports.", "Decide what information is necessary and who can access it.", "Make outputs, sources and limitations reviewable.", "Provide a way to challenge, correct or escalate results."],
  },
];

export default function Guides() {
  return (
    <>
      <PageHero
        eyebrow="Guides"
        title={<>Practical frameworks for people teams.</>}
        description="Use these concise frameworks to scope a people workflow, clarify ownership and identify responsible review before choosing tools."
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Guides" }]} />
          <div className="section-heading">
            <p className="eyebrow">Practical starting points</p>
            <h2>Make the work clear before making it bigger.</h2>
            <p>Adapt each checklist to your organisation, data and local requirements. They are planning aids, not legal or compliance advice.</p>
          </div>
          <div className="guide-grid">
            {guides.map((guide) => (
              <article className="feature-block guide-card" key={guide.title}>
                <h3>{guide.title}</h3>
                <p>{guide.description}</p>
                <ol>{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
