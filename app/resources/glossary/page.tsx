import { CTA, Breadcrumbs, PageHero } from "@/components/site-primitives";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "People Intelligence Glossary",
  description: "Definitions for people intelligence, workforce analytics, skills intelligence and the Company Brain.",
  path: "/resources/glossary",
  keywords: ["people intelligence glossary", "workforce analytics definitions", "HR technology terms"],
});

const terms = [
  ["People intelligence", "The considered use of relevant people and organisational context to support better-informed decisions. It connects information to a purpose and keeps interpretation accountable."],
  ["Company Brain", "EmplyrOS's concept for a shared organisational intelligence layer that connects relevant people, skills, policies and process context across workflows."],
  ["Human oversight", "Meaningful review by an accountable person who can understand the information, question an output and approve, change or stop an action."],
  ["AI-assisted workflow", "A process in which AI supports specific tasks, such as organising information, while people retain appropriate review and decision responsibility."],
  ["Applicant tracking system (ATS)", "Software used to organise recruitment activities such as roles, applicants, stages and communication."],
  ["Candidate experience", "How a person experiences the hiring process, including clarity of expectations, communication, accessibility and follow-up."],
  ["Employee engagement", "The relationship between employees and their work and organisation, often explored through listening, feedback and workplace practices."],
  ["Employee lifecycle", "The stages of an employee's relationship with an organisation, from recruitment and onboarding through development and exit."],
  ["HRMS", "A human resource management system: software that supports employee records and people operations such as leave, attendance or payroll, depending on scope."],
  ["People analytics", "The use of people-related data and analysis to understand a defined organisational question. Measures need clear definitions, context and appropriate access."],
  ["Resume parsing", "The extraction of structured information from a resume or application document. Extracted details can be incomplete or incorrect and should be reviewable."],
  ["Skills intelligence", "A structured view of skills and capabilities connected to role requirements, employee development and organisational needs."],
  ["Sentiment analysis", "A computational method for categorising language or feedback. It may miss context, tone and nuance, so it should not be treated as a definitive measure of an individual's feelings."],
  ["Workforce planning", "The process of considering workforce capacity, skills and roles in relation to organisational priorities and possible future scenarios."],
  ["Data minimisation", "Limiting personal information to what is necessary for a defined and appropriate purpose, with access and retention considered as part of the process."],
];

export default function Glossary() {
  return (
    <>
      <PageHero
        eyebrow="Glossary"
        title={<>People intelligence, clearly defined.</>}
        description="A practical reference for the concepts used across EmplyrOS, HR technology and responsible people-data workflows."
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resources", href: "/resources" }, { label: "Glossary" }]} />
          <div className="section-heading">
            <p className="eyebrow">Core terminology</p>
            <h2>Shared language helps teams make better questions.</h2>
            <p>These are plain-language explanations, not legal definitions or a promise of specific product availability.</p>
          </div>
          <dl className="glossary-list">
            {terms.map(([term, definition], index) => (
              <div className="glossary-entry" key={term}>
                <dt><span>0{index + 1}</span>{term}</dt>
                <dd>{definition}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CTA />
    </>
  );
}
