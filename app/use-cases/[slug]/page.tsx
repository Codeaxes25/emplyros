import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageHero, Breadcrumbs, CTA } from "@/components/site-primitives";
import { useCases } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

const caseStudies = {
  "ai-recruitment": {
    challenge: "Hiring slows down when role requirements, candidate information and interviewer feedback live in separate places. Teams need a repeatable process without handing final decisions to automation.",
    friction: ["Rewriting similar job descriptions for each opening", "Reviewing applicants against inconsistent criteria", "Chasing interview feedback and next steps"],
    approach: "Use a clearly defined role brief to guide sourcing, candidate review and interview coordination. Keep the evidence visible to the hiring team at every stage.",
    workflow: [
      ["Define the role", "Agree on responsibilities, essential skills and evaluation criteria before sourcing begins."],
      ["Find and organise candidates", "Bring candidate information into a consistent view for recruiter review."],
      ["Coordinate structured evaluation", "Share relevant evidence and interview feedback with the people involved in the decision."],
      ["Complete the hand-off", "Keep offer and pre-joining steps connected to the original role context."],
    ],
    considerations: ["Keep criteria job-related and reviewable.", "Give candidates a clear, respectful process.", "Leave selection decisions with accountable people."],
    product: "acquire",
    productName: "Hirenza",
  },
  "resume-screening": {
    challenge: "Resume screening can become repetitive when applicant volumes rise, formats vary and teams use different standards to decide what is relevant.",
    friction: ["Important experience is presented in inconsistent formats", "Screening criteria change between reviewers", "Shortlist decisions are difficult to explain later"],
    approach: "Turn role requirements into a consistent review structure. Organise candidate experience and skills against the criteria, then let recruiters validate the evidence and decide who moves forward.",
    workflow: [
      ["Set role criteria", "Separate essential qualifications and skills from preferences before reviewing applications."],
      ["Organise applicant information", "Make relevant experience easier to find across different resume formats."],
      ["Compare evidence consistently", "Use the same role-related rubric to support reviewer discussions."],
      ["Confirm the shortlist", "Have recruiters check context, resolve uncertainty and make the progression decision."],
    ],
    considerations: ["Do not treat a score as a hiring decision.", "Check for missing, ambiguous or outdated resume information.", "Review criteria for relevance and unintended bias."],
    product: "acquire",
    productName: "Hirenza",
  },
  "employee-retention": {
    challenge: "Retention conversations are harder when feedback, team context and follow-up actions are disconnected. A signal should prompt a thoughtful conversation, not an automated conclusion about an employee.",
    friction: ["Feedback is scattered across surveys and conversations", "Managers lack context to follow up consistently", "Teams only react after avoidable issues have grown"],
    approach: "Bring relevant employee feedback and organisational context together so people leaders can identify themes, ask better questions and plan human-led follow-up.",
    workflow: [
      ["Listen consistently", "Choose appropriate ways to gather feedback and explain how it will be used."],
      ["Understand the context", "Review themes alongside relevant team and organisational circumstances."],
      ["Plan a human follow-up", "Equip managers to have constructive conversations rather than infer an individual's intent."],
      ["Review actions", "Track whether agreed support actions were completed and learn from feedback."],
    ],
    considerations: ["Protect confidentiality and limit access to sensitive feedback.", "Avoid presenting correlation as a prediction about an individual.", "Make follow-up supportive, proportionate and transparent."],
    product: "engage",
    productName: "Cultiva",
  },
  "employee-engagement": {
    challenge: "Engagement work loses momentum when feedback is collected without a clear owner, shared context or visible follow-up.",
    friction: ["Employees are asked for feedback too often or without clarity", "Themes are difficult to compare across teams", "People do not see what changed after they shared input"],
    approach: "Connect listening plans, feedback themes and follow-up ownership. Give people leaders a consistent way to understand feedback and communicate what happens next.",
    workflow: [
      ["Choose the listening goal", "Be clear about the question, audience and decisions the feedback can inform."],
      ["Collect feedback responsibly", "Use an appropriate cadence and communicate participation and privacy expectations."],
      ["Interpret themes with context", "Review patterns with managers and avoid overgeneralising from limited responses."],
      ["Close the feedback loop", "Share actions, owners and progress with employees."],
    ],
    considerations: ["Explain how employee responses are handled.", "Offer suitable ways to participate.", "Do not infer sentiment or performance from a single response."],
    product: "engage",
    productName: "Cultiva",
  },
  "workforce-planning": {
    challenge: "Workforce plans become difficult to act on when hiring demand, current capability and business priorities are reviewed in separate conversations.",
    friction: ["Headcount requests arrive without consistent context", "Capability gaps surface late in delivery planning", "Different teams use incompatible assumptions"],
    approach: "Bring workforce questions into a shared planning process. Make assumptions explicit, compare scenarios and keep leaders responsible for prioritisation and approvals.",
    workflow: [
      ["Clarify business priorities", "Identify the outcomes, timelines and constraints the workforce plan must support."],
      ["Review current capability", "Understand existing roles, skills and capacity using appropriate organisational data."],
      ["Compare planning scenarios", "Make assumptions visible and consider hiring, development and redeployment options."],
      ["Agree and revisit actions", "Record ownership, review dates and changes in business context."],
    ],
    considerations: ["Validate data quality and planning assumptions.", "Include relevant business leaders in scenario review.", "Treat forecasts as planning inputs, not certainty."],
    product: "foresight",
    productName: "Worklume",
  },
  "people-analytics": {
    challenge: "People metrics are less useful when definitions differ, data lacks context or a dashboard does not connect to a decision someone can responsibly take.",
    friction: ["Teams report the same measure in different ways", "Numbers are separated from organisational context", "Insights are shared without a clear owner or next step"],
    approach: "Start with a specific people question, define the measures and their limitations, then bring the relevant context to a human review before deciding what action is appropriate.",
    workflow: [
      ["Frame the question", "Decide what leaders need to understand and what action the answer could inform."],
      ["Check measures and data", "Agree on definitions, coverage and known gaps before comparing results."],
      ["Interpret with context", "Consider organisational changes and avoid treating association as causation."],
      ["Document the decision", "Record the interpretation, owner and follow-up so the analysis can be revisited."],
    ],
    considerations: ["Use data only for an understood, appropriate purpose.", "Limit access to sensitive employee information.", "Communicate uncertainty and data limitations alongside findings."],
    product: "foresight",
    productName: "Worklume",
  },
  "skills-intelligence": {
    challenge: "Skills information can become outdated or inconsistent when it is separated from role expectations, learning and the work teams need to deliver.",
    friction: ["Skills are described differently across teams", "Development plans are disconnected from role needs", "Leaders cannot easily see where capability needs attention"],
    approach: "Create a shared vocabulary for capabilities, connect it to role and development conversations, and let employees and managers keep the information current.",
    workflow: [
      ["Define relevant capabilities", "Describe the skills and proficiency relevant to the roles and work in scope."],
      ["Build a current view", "Bring together suitable employee and role information with clear ownership."],
      ["Identify development options", "Connect capability needs to learning, experience and career conversations."],
      ["Review and refresh", "Update skills context as roles, work and employee experience change."],
    ],
    considerations: ["Make skills profiles visible and correctable by employees.", "Do not use incomplete profiles as a proxy for potential.", "Connect development recommendations to real opportunities."],
    product: "grow",
    productName: "Skillory",
  },
  "organisational-knowledge": {
    challenge: "Policies, decisions and process knowledge become difficult to use when they are spread across documents, channels and individual memory.",
    friction: ["Employees cannot find the current approved answer", "Teams repeat work because prior decisions are hard to locate", "Knowledge becomes stale without clear ownership"],
    approach: "Organise trusted sources, preserve the context behind important decisions and make ownership and review dates clear so teams know what information they can rely on.",
    workflow: [
      ["Identify trusted sources", "Select approved policies, process documents and knowledge owners."],
      ["Organise and label content", "Add useful topics, dates and access rules so information can be found responsibly."],
      ["Answer with source context", "Keep responses connected to approved material and make uncertainty visible."],
      ["Review and maintain", "Assign owners to update content when policies and processes change."],
    ],
    considerations: ["Keep confidential and personal information access-controlled.", "Show the source and date behind important guidance.", "Escalate unclear or high-impact questions to a qualified person."],
    product: "knowledge",
    productName: "Knowvia",
  },
} as const;

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const useCase = useCases.find((item) => item.slug === slug);
  if (!useCase) return { title: "Use case not found", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: useCase.name,
    description: useCase.summary,
    path: `/use-cases/${useCase.slug}`,
    keywords: [useCase.name, "HR use cases India", "people intelligence"],
  });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const useCase = useCases.find((item) => item.slug === slug);
  const details = caseStudies[slug as keyof typeof caseStudies];
  if (!useCase || !details) notFound();

  const productInDevelopment = details.product !== "acquire";

  return (
    <>
      <PageHero
        eyebrow={`Use case · ${productInDevelopment ? "System in development" : "Available with Hirenza"}`}
        title={<>{useCase.name}:<br />a practical guide.</>}
        description={useCase.summary}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Use cases", href: "/use-cases" }, { label: useCase.name }]} />
          <div className="split">
            <div>
              <p className="eyebrow">The challenge</p>
              <h2>Why this work needs a clearer process.</h2>
            </div>
            <div>
              <p className="section-lead">{details.challenge}</p>
              <ul className="use-case-list">{details.friction.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>
      <section className="section workflow-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A considered approach</p>
            <h2>From the first question to a responsible next step.</h2>
            <p>{details.approach}</p>
          </div>
          <div className="use-case-steps">
            {details.workflow.map(([title, description], index) => (
              <article className="feature-block" key={title}>
                <span className="use-case-step-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">What to keep in mind</p>
            <h2>People, context and accountability stay central.</h2>
          </div>
          <ul className="use-case-list use-case-considerations">
            {details.considerations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container use-case-product">
          <div>
            <p className="eyebrow">Related EmplyrOS system</p>
            <h2>{details.productName}</h2>
            <p>{productInDevelopment
              ? `${details.productName} is in development. This use case describes its intended application, not a currently available product capability.`
              : `${details.productName} is available for recruitment and onboarding workflows. Review the product details and confirm fit for your process with our team.`}</p>
          </div>
          <Link className="button button-white" href={`/platform/${details.product}`}>
            Explore {details.productName} <ArrowRight size={16} />
          </Link>
        </div>
      </section>
      <section className="faq-section section">
        <div className="container faq-layout">
          <div><p className="eyebrow">Questions, answered</p><h2>About {useCase.name}.</h2></div>
          <div className="faq-list">
            <details>
              <summary>What is a sensible first step?<span>+</span></summary>
              <p>Choose one real workflow, agree on the people involved and the information they need, then define how the outcome will be reviewed.</p>
            </details>
            <details>
              <summary>Does EmplyrOS automate people decisions?<span>+</span></summary>
              <p>No. The intended approach is to organise relevant context and support a responsible workflow. People remain accountable for decisions that affect employees and candidates.</p>
            </details>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
