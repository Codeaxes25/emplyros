import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHero, Breadcrumbs, CTA } from "@/components/site-primitives";
import { solutions } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

const solutionDetails = {
  startups: {
    intro: "Build a practical hiring foundation while the team is small, then grow the process as roles, reviewers and locations multiply.",
    priorities: [
      ["Make each role clear", "Set responsibilities and essential criteria before the hiring process starts, so founders and interviewers assess the same needs."],
      ["Reduce coordination overhead", "Keep candidate stages, feedback and next steps visible without relying on scattered messages and personal reminders."],
      ["Prepare for repeatable growth", "Capture a workable process that new hiring managers can follow as the organisation adds teams."],
    ],
    workflow: [
      ["Choose the first hiring workflow", "Pick a real role or team and identify where the current process loses time or context."],
      ["Agree on role criteria", "Align the hiring lead and interviewers on relevant evidence before reviewing candidates."],
      ["Coordinate interviews and decisions", "Give each reviewer a clear stage, responsibility and place to share feedback."],
      ["Review and refine", "After the hire, note which steps helped and adjust the process for the next role."],
    ],
    questions: ["Which roles are hardest to fill today?", "Who is involved in screening and interviews?", "What should be standardised now, and what can remain flexible?"],
    faq: [
      ["Can a startup start with recruitment only?", "Yes. A focused recruitment workflow is a practical starting point; broader people processes can be discussed separately."],
      ["Will the process work as we grow?", "Define clear stages and ownership that can be reused, then revisit them as team size and hiring needs change."],
    ],
  },
  "small-businesses": {
    intro: "Give a small people team or business owner a clearer way to manage hiring and hand-offs, without starting with a large transformation programme.",
    priorities: [
      ["Keep everyday processes together", "Make open roles, candidate progress and decisions easier to review in one consistent workflow."],
      ["Use people time well", "Reduce repeated coordination tasks so the team can focus on conversations and decisions that need human attention."],
      ["Create useful ownership", "Clarify who updates a role, reviews an applicant and follows up at each stage."],
    ],
    workflow: [
      ["Identify a recurring bottleneck", "Choose one hiring or people workflow that regularly creates delays or duplicate effort."],
      ["Map the current steps", "Write down who does what, which information they need and where hand-offs currently break."],
      ["Set a consistent working pattern", "Agree on shared criteria, ownership and a practical way to review progress."],
      ["Check fit and adoption", "Review the process with the people using it and adjust before expanding its scope."],
    ],
    questions: ["Which people processes currently depend on manual follow-up?", "Who owns each step?", "What tools must remain part of the workflow?"],
    faq: [
      ["Is this only for recruitment?", "Recruitment is the current available EmplyrOS system. Other HRMS and intelligence modules have separate scope and availability."],
      ["Do we need to replace every HR tool?", "Not necessarily. Start by discussing the workflow and existing tools that matter to your team."],
    ],
  },
  enterprises: {
    intro: "Bring consistency and reviewability to people workflows across teams, while accounting for local operating needs, ownership and data access.",
    priorities: [
      ["Align shared standards", "Agree on common role criteria and workflow stages while identifying where teams need flexibility."],
      ["Coordinate across stakeholders", "Make ownership and hand-offs easier to understand across recruiters, business leaders and interviewers."],
      ["Plan for governance early", "Discuss access, approvals, information handling and implementation requirements before extending a workflow."],
    ],
    workflow: [
      ["Select a bounded use case", "Choose a team, business unit or role family with clear objectives and accountable sponsors."],
      ["Map systems and stakeholders", "Understand current tools, integrations, data responsibilities and approval paths."],
      ["Agree on a controlled pilot", "Define scope, success criteria, user groups and how outcomes will be reviewed."],
      ["Evaluate before expansion", "Review adoption, process quality and governance needs before considering a broader rollout."],
    ],
    questions: ["Which teams and systems are in scope?", "What access and approval controls are required?", "How will an implementation be evaluated before expansion?"],
    faq: [
      ["Can EmplyrOS support enterprise-scale processes?", "Enterprise fit depends on scope, integrations, governance and implementation requirements. These should be assessed with the team."],
      ["Does the platform guarantee compliance?", "No compliance certification or outcome should be assumed. Requirements need organisation-specific assessment."],
    ],
  },
  "hr-teams": {
    intro: "Help HR teams coordinate requests, role context and recruitment hand-offs while preserving the professional judgement that people work requires.",
    priorities: [
      ["Make responsibilities visible", "Clarify which HR, recruiter and manager owns the next step so tasks do not disappear between teams."],
      ["Reuse clear processes", "Establish a common starting point for recurring workflows while allowing appropriate exceptions."],
      ["Protect employee and candidate context", "Consider information access and handling as part of workflow design, not as an afterthought."],
    ],
    workflow: [
      ["Choose a process that repeats", "Select an HR workflow with clear participants and a manageable starting scope."],
      ["Document the hand-offs", "Identify what information each person needs and who is accountable for moving work forward."],
      ["Introduce shared visibility", "Use a consistent view of status, ownership and relevant context."],
      ["Collect feedback from the team", "Review whether the process reduces ambiguity and where it needs adjustment."],
    ],
    questions: ["Which hand-offs create the most follow-up work?", "What information should each role be able to access?", "Where should a human review or escalation happen?"],
    faq: [
      ["Can HR teams use EmplyrOS without changing every process?", "A focused workflow can be assessed first; any broader process or system changes should be agreed with the organisation."],
      ["Does automation replace HR judgement?", "No. Tools can organise information and routine steps, while HR professionals remain responsible for interpretation and people decisions."],
    ],
  },
  "talent-acquisition": {
    intro: "Give recruiters and hiring managers shared context from role intake through candidate review, interview feedback and hiring hand-off.",
    priorities: [
      ["Translate the brief into criteria", "Make the role's required skills, responsibilities and evaluation standards clear before applicants are reviewed."],
      ["Keep candidate review consistent", "Organise relevant evidence and feedback in a structure that the hiring team can discuss."],
      ["Coordinate timely next steps", "Make stage ownership and follow-up visible to the people involved in each search."],
    ],
    workflow: [
      ["Align on role requirements", "Confirm which qualifications and experience are essential and how they will be assessed."],
      ["Organise sourcing and screening", "Keep candidate information connected to the criteria for the specific opening."],
      ["Coordinate reviewer feedback", "Give interviewers a shared reference and clear expectations for providing feedback."],
      ["Complete the hiring hand-off", "Connect offer and pre-joining activity to the role and candidate context."],
    ],
    questions: ["Which roles or hiring stages should be prioritised?", "How do reviewers agree on candidate criteria today?", "What sourcing, interview or communication tools are already used?"],
    faq: [
      ["Is Hirenza available for talent acquisition teams?", "Hirenza is the currently available EmplyrOS system for recruitment and onboarding. Confirm specific features and implementation fit with the team."],
      ["Does candidate scoring decide who gets hired?", "No. Structured information can support review, but recruiters and hiring teams remain responsible for selection decisions."],
    ],
  },
  "people-leaders": {
    intro: "Bring hiring needs and people priorities into a more connected leadership conversation, with assumptions and decision ownership made clear.",
    priorities: [
      ["Connect people priorities to business needs", "Clarify the organisational question before selecting measures or workflows."],
      ["Give stakeholders shared context", "Make relevant information easier to discuss across HR, managers and business leaders."],
      ["Keep decisions accountable", "Identify who interprets the information, approves actions and revisits outcomes."],
    ],
    workflow: [
      ["Frame the decision", "Define the workforce or people question and the decision it may inform."],
      ["Check available information", "Review data sources, definitions, access and limitations with relevant stakeholders."],
      ["Discuss options and trade-offs", "Bring context into a human-led conversation rather than treating an insight as an instruction."],
      ["Assign action and review", "Record ownership and revisit the decision as circumstances change."],
    ],
    questions: ["Which decisions need better people context?", "What information is appropriate and reliable for those decisions?", "Who owns review and follow-up?"],
    faq: [
      ["Can EmplyrOS provide workforce insights today?", "Hirenza is currently available. Other workforce and people intelligence systems are in development."],
      ["Does the platform make people decisions for leaders?", "No. EmplyrOS is designed to support workflows and context; accountable leaders remain responsible for decisions."],
    ],
  },
} as const;

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  if (!solution) return { title: "Solution not found", robots: { index: false, follow: false } };
  return createPageMetadata({
    title: `People Intelligence for ${solution.name}`,
    description: solution.summary,
    path: `/solutions/${solution.slug}`,
    keywords: [`${solution.name} HR software`, "people intelligence India"],
  });
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);
  const details = solutionDetails[slug as keyof typeof solutionDetails];
  if (!solution || !details) notFound();

  return (
    <>
      <PageHero
        eyebrow={`Solutions · ${solution.name}`}
        title={<>{solution.name}.<br />People workflows for your context.</>}
        description={details.intro}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: solution.name }]} />
          <div className="section-heading">
            <p className="eyebrow">Where to focus</p>
            <h2>Start with the work your team needs to improve.</h2>
            <p>{solution.summary}</p>
          </div>
          <div className="content-grid">
            {details.priorities.map(([title, description]) => (
              <article className="feature-block" key={title}><h3>{title}</h3><p>{description}</p></article>
            ))}
          </div>
        </div>
      </section>
      <section className="section workflow-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A useful way to begin</p>
            <h2>Scope a people workflow one step at a time.</h2>
            <p>Use this sequence to make the people, information and review points clear before deciding what to implement.</p>
          </div>
          <div className="solution-steps">
            {details.workflow.map(([title, description], index) => (
              <article className="workflow-step solution-step" key={title}>
                <span>{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container split">
          <div>
            <p className="eyebrow">Discuss your requirements</p>
            <h2>Bring these questions to an expert conversation.</h2>
          </div>
          <ul className="product-question-list">{details.questions.map((question) => <li key={question}>{question}</li>)}</ul>
        </div>
      </section>
      <section className="faq-section section">
        <div className="container faq-layout">
          <div><p className="eyebrow">Common questions</p><h2>About {solution.name}.</h2></div>
          <div className="faq-list">
            {details.faq.map(([question, answer]) => (
              <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container product-related-link">
          <p>Explore a different view of EmplyrOS solutions by industry or profession.</p>
          <Link className="text-link" href="/solutions">Browse all solutions <ArrowRight size={15} /></Link>
        </div>
      </section>
      <CTA />
    </>
  );
}
