import Link from "next/link";
import { PageHero, CTA } from "@/components/site-primitives";
import { useCases } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";
export const metadata=createPageMetadata({title:"People Intelligence Use Cases",description:"Explore EmplyrOS use cases for recruitment, retention, engagement, planning, analytics, skills and organisational knowledge.",path:"/use-cases",keywords:["people intelligence use cases","AI recruitment workflows","employee retention analytics","workforce planning"]});
export default function UseCases(){
  return (
    <>
      <PageHero
        eyebrow="Use cases"
        title={<>Put people intelligence to work.</>}
        description="Start with a priority people decision and build toward a more connected organisational context."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore by priority</p>
            <h2>Choose the process you want to make clearer.</h2>
            <p>Each guide explains the operational challenge, a practical workflow, important human and data considerations, and the related EmplyrOS system. Availability is stated on each page.</p>
          </div>
          <div className="content-grid">
            {useCases.map((useCase) => (
              <Link className="feature-block" href={`/use-cases/${useCase.slug}`} key={useCase.slug}>
                <h3>{useCase.name}</h3>
                <p>{useCase.summary}</p>
                <span className="text-link">Read the practical guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section workflow-section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">A useful way to evaluate a use case</p>
            <h2>Start with the decision, then design the workflow.</h2>
          </div>
          <div className="use-case-steps">
            {[
              ["Name the real problem", "Describe the delay, hand-off or information gap people experience today."],
              ["Set the boundaries", "Clarify the people involved, information needed and any privacy or approval requirements."],
              ["Keep review accountable", "Decide where human interpretation, escalation and final approval belong."],
              ["Measure what matters", "Agree on practical indicators of workflow quality before considering broader rollout."],
            ].map(([title, description], index) => (
              <article className="feature-block" key={title}>
                <span className="use-case-step-number">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
