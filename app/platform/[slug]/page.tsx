import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CTA, PageHero, Breadcrumbs } from "@/components/site-primitives";
import { systems } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

type ProductDetails = {
  positioning: string;
  availability: string;
  challengeIntro: string;
  challenges: { title: string; description: string }[];
  capabilityGroups: { title: string; description: string; features: string[] }[];
  workflow: { title: string; description: string }[];
  benefits: { title: string; description: string }[];
  questions: string[];
  faq: [string, string][];
};

const details: Record<string, ProductDetails> = {
  acquire: {
    positioning: "Hirenza brings recruitment and onboarding into a connected workflow, from defining the role through candidate review, interviews and the offer hand-off.",
    availability: "Hirenza is the currently available EmplyrOS system. Confirm specific features, integrations and implementation scope with our team.",
    challengeIntro: "Hiring work often crosses recruiters, hiring managers and interviewers. Keeping job criteria, candidate evidence and feedback connected helps teams make their own decisions with better context.",
    challenges: [
      { title: "Role requirements drift", description: "When expectations are unclear or change mid-process, candidates can be reviewed against different standards." },
      { title: "Candidate details are fragmented", description: "Applications, notes and interview feedback can be scattered across tools, making comparison and follow-up harder." },
      { title: "Hiring hand-offs lose context", description: "Recruitment activity can stop at the offer, leaving teams to repeat information during pre-joining and onboarding." },
    ],
    capabilityGroups: [
      { title: "Prepare the role", description: "Set up the hiring brief so the people involved can align on the role before outreach and screening begin.", features: ["Job description drafting", "Role requirements", "Hiring workflow setup"] },
      { title: "Find and review candidates", description: "Organise applicant information and compare relevant evidence against role-specific requirements for recruiter review.", features: ["Talent sourcing", "Resume parsing", "Semantic skill matching", "Candidate scoring", "WhatsApp screening"] },
      { title: "Coordinate interviews and hand-off", description: "Keep interview stages, feedback, offers and pre-joining tasks connected to the original hiring context.", features: ["AI voice interviews", "Technical interviews", "Interview scheduling", "Offer management", "Pre-joining engagement"] },
    ],
    workflow: [
      { title: "Create the role", description: "Capture responsibilities, required skills and the evaluation criteria the hiring team agrees to use." },
      { title: "Source and match", description: "Organise candidates against the role brief so recruiters can focus review on relevant evidence." },
      { title: "Screen and interview", description: "Coordinate assessment stages and bring interviewer feedback into the review." },
      { title: "Select and prepare", description: "Keep offer decisions and pre-joining activity connected, with the hiring team accountable for selection." },
    ],
    benefits: [
      { title: "More consistent reviews", description: "A shared role brief gives recruiters and interviewers a common reference during candidate evaluation." },
      { title: "Clearer candidate context", description: "Relevant experience and feedback are easier to discuss when organised around the job requirements." },
      { title: "A connected hiring hand-off", description: "Role and candidate context can carry forward from offer activity into pre-joining coordination." },
    ],
    questions: ["Which roles or hiring stages should we start with?", "How are job criteria and candidate evidence reviewed?", "Which current tools or hiring steps need to connect?", "What should carry over from offer to onboarding?"],
    faq: [
      ["Is Hirenza available now?", "Yes. Hirenza is the currently available EmplyrOS system. Confirm exact feature availability and implementation scope with the team."],
      ["Does Hirenza make hiring decisions?", "No. It is designed to organise recruitment workflows and relevant information. Hiring decisions remain with accountable people."],
    ],
  },
  engage: {
    positioning: "Cultiva is planned as an employee experience system for organising listening, feedback themes, recognition and retention context.",
    availability: "Cultiva is in development. The capabilities described here are planned scope, not a currently available product.",
    challengeIntro: "Employee experience work needs more than collecting feedback. Teams need a clear purpose for listening, appropriate handling of responses and visible ownership of follow-up.",
    challenges: [
      { title: "Feedback lacks follow-through", description: "Employees may not know whether their input was reviewed or what actions followed." },
      { title: "Themes are separated from context", description: "Feedback can be difficult to interpret without understanding team and organisational circumstances." },
      { title: "Retention conversations start late", description: "People leaders may lack a consistent way to notice concerns and plan supportive, human-led follow-up." },
    ],
    capabilityGroups: [
      { title: "Listen with purpose", description: "Plan feedback activities around a clear question, suitable audience and an appropriate cadence.", features: ["Pulse survey planning", "Feedback collection", "Listening programme context"] },
      { title: "Understand employee themes", description: "Organise feedback themes with relevant team context to support careful interpretation.", features: ["Sentiment analysis", "Employee experience insights", "Retention signal views"] },
      { title: "Support human follow-up", description: "Make actions, recognition and ownership easier to coordinate without automating sensitive people decisions.", features: ["Recognition workflows", "Follow-up planning", "Manager conversation context"] },
    ],
    workflow: [
      { title: "Set the listening goal", description: "Decide what the organisation needs to understand and explain how feedback will be used." },
      { title: "Gather input responsibly", description: "Choose an appropriate way and cadence to invite employee perspectives." },
      { title: "Review themes in context", description: "Consider team circumstances and limitations before interpreting sentiment or signals." },
      { title: "Agree on follow-up", description: "Assign appropriate owners and communicate progress back to employees." },
    ],
    benefits: [
      { title: "A clearer feedback loop", description: "Connect listening goals to review, ownership and communication about next steps." },
      { title: "More contextual conversations", description: "Give managers themes to explore with employees rather than conclusions about individuals." },
      { title: "Responsible handling", description: "Keep privacy, access and human interpretation central to employee experience workflows." },
    ],
    questions: ["What feedback is already collected and for what purpose?", "Who should access employee responses and themes?", "How should managers follow up with teams?", "How will employees hear what changed?"],
    faq: [
      ["Is Cultiva available now?", "No. Cultiva is in development; this page describes intended product scope."],
      ["Can sentiment automatically identify at-risk employees?", "No such outcome should be assumed. Feedback requires context, privacy safeguards and human interpretation."],
    ],
  },
  grow: {
    positioning: "Skillory is planned to connect skills, role expectations, performance conversations and employee development.",
    availability: "Skillory is in development. The capabilities described here are planned scope, not a currently available product.",
    challengeIntro: "Skills information is most useful when people can understand it, keep it current and connect it to real work and development opportunities.",
    challenges: [
      { title: "Skills are described inconsistently", description: "Different teams may use different language for the same capability or proficiency level." },
      { title: "Learning is disconnected from roles", description: "Development activity can be difficult to connect to the skills people need in their current or future work." },
      { title: "Growth paths are hard to see", description: "Employees and managers may lack shared context for career, performance and succession conversations." },
    ],
    capabilityGroups: [
      { title: "Map role expectations", description: "Describe the skills and goals that matter for roles and teams, using language people can understand.", features: ["Skills intelligence", "Role expectations", "Goals and performance"] },
      { title: "Connect learning to work", description: "Bring development pathways closer to role context and capability needs.", features: ["Learning pathways", "Career development", "Growth conversations"] },
      { title: "Plan capability over time", description: "Support managers and people leaders as they review emerging skills needs and succession context.", features: ["Capability views", "Succession planning", "Development progress"] },
    ],
    workflow: [
      { title: "Define capabilities", description: "Agree on relevant skills and how they relate to roles and organisational priorities." },
      { title: "Build a current view", description: "Bring together role and employee context with clear ownership for keeping it accurate." },
      { title: "Plan development", description: "Connect learning and experience to an employee's goals and work." },
      { title: "Review progress", description: "Revisit skills information and development plans as responsibilities change." },
    ],
    benefits: [
      { title: "Shared skills language", description: "Make capability expectations easier to discuss across employees, managers and HR." },
      { title: "Relevant development", description: "Connect learning conversations with role needs and employee goals." },
      { title: "Visible capability planning", description: "Help leaders ask better questions about current and future skills requirements." },
    ],
    questions: ["Which roles and skills are the priority?", "How can employees review or correct their skills profiles?", "Which learning opportunities are available today?", "How should development link to performance conversations?"],
    faq: [
      ["Is Skillory available now?", "No. Skillory is in development; this page describes intended product scope."],
      ["Can a skills profile be used to make automatic employment decisions?", "That should not be assumed. Skills information needs context and human review, and should be used for a clear, appropriate purpose."],
    ],
  },
  foresight: {
    positioning: "Worklume is planned to help people leaders connect workforce information, planning assumptions and business priorities.",
    availability: "Worklume is in development. The capabilities described here are planned scope, not a currently available product.",
    challengeIntro: "Workforce planning depends on assumptions about business demand, current capacity and future capability. Making those assumptions visible helps leaders discuss options more clearly.",
    challenges: [
      { title: "Planning starts after demand changes", description: "Hiring and capacity decisions can become reactive when people needs are not reviewed alongside business priorities." },
      { title: "Scenarios use different assumptions", description: "Teams may compare plans without a shared view of timing, constraints or data quality." },
      { title: "People information is fragmented", description: "Headcount, skills and organisational context can be difficult to connect for planning discussions." },
    ],
    capabilityGroups: [
      { title: "Understand workforce context", description: "Bring relevant workforce information into a planning conversation, with definitions and limitations made clear.", features: ["People analytics", "Workforce context", "Strategy reporting"] },
      { title: "Explore possible scenarios", description: "Compare planning options against explicit assumptions instead of treating a forecast as certainty.", features: ["Headcount forecasting", "Workforce planning", "Scenario review"] },
      { title: "Connect plans to organisation design", description: "Help leaders review roles, capacity and capability needs as business plans evolve.", features: ["Organisational design", "Capability planning", "Workforce priorities"] },
    ],
    workflow: [
      { title: "Clarify the business question", description: "Identify the priority, timeframe and constraints the plan needs to address." },
      { title: "Review available context", description: "Check workforce information, data coverage and assumptions before drawing conclusions." },
      { title: "Compare scenarios", description: "Consider hiring, development and organisational options alongside business needs." },
      { title: "Agree and revisit", description: "Record decisions and review them when assumptions or priorities change." },
    ],
    benefits: [
      { title: "Explicit planning assumptions", description: "Make the inputs and limits behind workforce scenarios easier to inspect." },
      { title: "Joined-up planning conversations", description: "Bring people priorities closer to operational and business planning." },
      { title: "Human-led choices", description: "Keep leaders responsible for prioritisation, approvals and workforce decisions." },
    ],
    questions: ["Which business decisions need workforce context?", "What workforce data is reliable and current?", "Which assumptions should be tested in scenarios?", "Who owns approval and periodic review?"],
    faq: [
      ["Is Worklume available now?", "No. Worklume is in development; this page describes intended product scope."],
      ["Are workforce forecasts predictions?", "They should be treated as planning inputs based on stated assumptions, not as certainty or automatic decisions."],
    ],
  },
  knowledge: {
    positioning: "Knowvia is planned to organise trusted company knowledge, policies and decision context so employees can find useful information more easily.",
    availability: "Knowvia is in development. The capabilities described here are planned scope, not a currently available product.",
    challengeIntro: "Internal knowledge is only useful when people can find the current, approved source and understand whether it applies to their situation.",
    challenges: [
      { title: "Policies are hard to locate", description: "Current guidance may be scattered across folders, messages and older versions." },
      { title: "The same questions repeat", description: "HR and operational teams spend time answering questions whose approved answer already exists." },
      { title: "Decision context disappears", description: "Teams can lose the rationale and ownership behind processes and previous decisions." },
    ],
    capabilityGroups: [
      { title: "Organise trusted information", description: "Bring approved sources together with clear ownership, dates and access rules.", features: ["HR policy answers", "Shared knowledge", "Source organisation"] },
      { title: "Preserve useful context", description: "Make relevant process and decision knowledge easier to retrieve and hand over.", features: ["Organisational memory", "Hiring outcome context", "Internal playbooks"] },
      { title: "Keep knowledge current", description: "Support review and maintenance so people can distinguish current guidance from outdated material.", features: ["Content ownership", "Review reminders", "Knowledge maintenance"] },
    ],
    workflow: [
      { title: "Select trusted sources", description: "Identify approved policies and content owners before making information discoverable." },
      { title: "Organise information", description: "Add topics, dates and access controls that help people find relevant material." },
      { title: "Show the source", description: "Keep guidance connected to its source and make uncertainty visible." },
      { title: "Review and update", description: "Assign owners to check information when policies and processes change." },
    ],
    benefits: [
      { title: "Less searching for guidance", description: "Make approved policies and playbooks easier for employees and HR teams to locate." },
      { title: "More useful hand-offs", description: "Preserve process context so teams do not have to reconstruct prior decisions from memory." },
      { title: "Clearer information ownership", description: "Make it easier to see who maintains guidance and when it should be reviewed." },
    ],
    questions: ["Which sources are approved and current?", "Who owns each policy or process?", "What information requires restricted access?", "When should uncertain answers go to a person?"],
    faq: [
      ["Is Knowvia available now?", "No. Knowvia is in development; this page describes intended product scope."],
      ["Will the system answer every HR question?", "No. The intended approach is to ground guidance in approved sources and direct unclear or sensitive issues to an appropriate person."],
    ],
  },
  trust: {
    positioning: "Trustora is planned as a governance layer to help organisations define access, approval and oversight for people workflows.",
    availability: "Trustora is in development. The capabilities described here are planned scope and do not represent a compliance certification.",
    challengeIntro: "People systems handle sensitive information and consequential workflows. Clear ownership, access boundaries and review paths are essential to responsible use.",
    challenges: [
      { title: "Access rules are unclear", description: "People may see more information than their role requires, or lack access needed for an approved task." },
      { title: "Approvals happen inconsistently", description: "High-impact actions can move forward without a clear, repeatable review path." },
      { title: "Accountability is hard to establish", description: "Teams may not have a useful record of who reviewed an action and why." },
    ],
    capabilityGroups: [
      { title: "Define access", description: "Set role-aware boundaries around people information and workflow actions.", features: ["Role-based access", "Privacy controls", "Information ownership"] },
      { title: "Structure approvals", description: "Make human review and approval stages visible in workflows that need them.", features: ["Approval chains", "Human oversight", "Escalation paths"] },
      { title: "Support reviewability", description: "Keep activity and governance expectations easier to inspect and revisit.", features: ["Audit trails", "Workflow accountability", "Governance review"] },
    ],
    workflow: [
      { title: "Set governance expectations", description: "Identify sensitive information, decision owners and the access each role requires." },
      { title: "Configure review paths", description: "Define which actions need review, approval or escalation." },
      { title: "Record accountable actions", description: "Keep a suitable record of workflow activity and human review." },
      { title: "Review controls", description: "Revisit access and process rules as teams, obligations and systems change." },
    ],
    benefits: [
      { title: "Clearer responsibility", description: "Make owners and review expectations visible across people workflows." },
      { title: "More deliberate access", description: "Help teams consider who needs access to sensitive information and for what purpose." },
      { title: "Reviewable processes", description: "Support inspection of approvals and workflow activity without claiming automatic compliance." },
    ],
    questions: ["Which employee information is sensitive?", "Who needs access to each workflow and why?", "Which actions require human approval?", "What records should be retained and reviewed?"],
    faq: [
      ["Is Trustora available now?", "No. Trustora is in development; this page describes intended product scope."],
      ["Does Trustora certify compliance?", "No. A certification or compliance outcome should not be assumed. Requirements depend on the organisation and need appropriate assessment."],
    ],
  },
};

export function generateStaticParams() {
  return systems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = systems.find((system) => system.slug === slug);
  if (!item) return { title: "Product not found", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: `${item.name} — ${item.slug === "acquire" ? "AI Recruitment and Onboarding" : "People Intelligence"} Platform`,
    description: `Explore EmplyrOS ${item.name}: ${item.short}.`,
    path: `/platform/${item.slug}`,
    keywords: [item.name, item.short, "AI HR platform India"],
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = systems.find((system) => system.slug === slug);
  const product = details[slug];
  if (!item || !product) notFound();

  return (
    <>
      <PageHero
        eyebrow={`${item.name} · ${item.label}`}
        title={<>{item.name}:<br />{item.short}.</>}
        description={product.positioning}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Platform", href: "/platform" }, { label: item.name }]} />
          <p className="product-availability">{product.availability}</p>
          <div className="section-heading">
            <p className="eyebrow">The problem space</p>
            <h2>Where {item.name} can make work clearer.</h2>
            <p>{product.challengeIntro}</p>
          </div>
          <div className="content-grid">
            {product.challenges.map((challenge) => (
              <article className="feature-block" key={challenge.title}>
                <h3>{challenge.title}</h3>
                <p>{challenge.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2>How {item.name} is intended to support the workflow.</h2>
            <p>These capabilities are scoped around practical stages of work rather than a disconnected feature list.</p>
          </div>
          <div className="content-grid">
            {product.capabilityGroups.map((group) => (
              <article className="feature-block product-capability" key={group.title}>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>{group.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A typical workflow</p>
            <h2>From context to a considered next step.</h2>
          </div>
          <div className="product-workflow">
            {product.workflow.map((step, index) => (
              <article className="workflow-step product-workflow-step" key={step.title}>
                <span>{index + 1}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section workflow-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What teams can work toward</p>
            <h2>Useful outcomes, with people accountable for decisions.</h2>
          </div>
          <div className="content-grid">
            {product.benefits.map((benefit) => (
              <article className="feature-block" key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">Plan a useful first conversation</p>
            <h2>Bring your real workflow and questions.</h2>
            <p className="section-lead">A focused discussion can clarify which process to start with, what information is needed and what is in scope today.</p>
          </div>
          <ul className="product-question-list">{product.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      </section>
      <section className="faq-section section">
        <div className="container faq-layout">
          <div><p className="eyebrow">FAQs</p><h2>Questions about {item.name}.</h2></div>
          <div className="faq-list">
            {product.faq.map(([question, answer]) => (
              <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container product-related-link">
          <p>Compare the wider ecosystem and see which systems are currently available.</p>
          <Link className="text-link" href="/platform">Explore all EmplyrOS systems <ArrowRight size={15} /></Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
