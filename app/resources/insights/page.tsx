import { CTA, Breadcrumbs, PageHero } from "@/components/site-primitives";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "People Intelligence Insights",
  description: "Editorial insights on AI HR, organisational intelligence and responsible workforce decisions.",
  path: "/resources/insights",
  keywords: ["people intelligence insights", "responsible AI HR", "workforce decision insights"],
});

const insights = [
  {
    title: "The Company Brain is a context problem",
    description: "Connecting tools is only part of the challenge. Teams also need shared definitions, clear ownership and the context behind a people decision.",
    implications: ["Start with the workflow that loses context.", "Identify an authoritative source for each important field.", "Make the owner of the next action visible."],
  },
  {
    title: "Human oversight should be designed in",
    description: "A review step is meaningful only when the reviewer can understand the information, question an output and change the outcome.",
    implications: ["Show evidence and limitations beside recommendations.", "Set clear escalation and correction paths.", "Keep approval responsibility with a named role."],
  },
  {
    title: "HR data needs a purpose",
    description: "More data does not automatically produce better decisions. Purpose, quality and proportional access matter as much as analytical capability.",
    implications: ["Define the question before collecting or combining information.", "Use only the data needed for that purpose.", "Explain how the result will be used and reviewed."],
  },
  {
    title: "Connected systems should preserve useful boundaries",
    description: "A connected employee lifecycle does not mean every person should see every record. Integration and access control need to be considered together.",
    implications: ["Map who needs which information at each stage.", "Separate shared workflow context from sensitive records.", "Review permissions as roles and processes change."],
  },
];

export default function Insights() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title={<>The future of connected people work.</>}
        description="Editorial perspectives on organisational context, people systems and responsible AI—translated into questions teams can use in practice."
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Insights" }]} />
          <div className="section-heading">
            <p className="eyebrow">Principles into practice</p>
            <h2>Design for clarity, trust and accountable action.</h2>
          </div>
          <div className="insight-grid">
            {insights.map((insight, index) => (
              <article className="feature-block insight-card" key={insight.title}>
                <span className="use-case-step-number">0{index + 1} / PERSPECTIVE</span>
                <h3>{insight.title}</h3>
                <p>{insight.description}</p>
                <h4>Questions for your team</h4>
                <ul>{insight.implications.map((point) => <li key={point}>{point}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
