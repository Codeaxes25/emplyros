import Link from "next/link";
import { PageHero, CTA } from "@/components/site-primitives";
import { systems } from "@/lib/site";
import { hrmsModules } from "@/lib/hrms-modules";
import { createPageMetadata } from "@/lib/seo";

export const metadata=createPageMetadata({
  title:"HRMS Features for the Employee Lifecycle",
  description:"Explore the proposed EmplyrOS HRMS portal modules for employee management, payroll, attendance and leave, recruitment, onboarding, performance, training, assets, reports and HR helpdesk.",
  path:"/features",
  keywords:["HRMS features India","employee management software","payroll attendance leave software","HR portal modules"],
});

export default function Features(){
  return (
    <>
      <PageHero
        eyebrow="EmplyrOS features"
        title={<>Core HR operations,<br/>connected across the lifecycle.</>}
        description="Explore the proposed HRMS portal scope, the employee app planned for launch, and the focused people-intelligence systems in the EmplyrOS ecosystem."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">HRMS portal · Proposed scope</p>
            <h2>Ten modules for everyday people operations.</h2>
            <p>From employee records and payroll to recruitment, HR support and reporting. Scope and release availability can vary by module.</p>
          </div>
          <div className="feature-block hrms-overview-card">
            <div><h3>EmplyrOS HRMS Portal</h3><p>{hrmsModules.slice(0, 5).map((item) => item.name).join(" · ")} and more, organised into a connected employee lifecycle.</p></div>
            <Link href="/features/hrms-portal" className="button">Explore HRMS scope</Link>
          </div>
          <div className="hrms-module-pills" aria-label="HRMS portal modules">
            {hrmsModules.map((module) => <span key={module.name}>{module.name}</span>)}
          </div>
          <div className="employee-app-feature-card">
            <div>
              <p className="eyebrow">Employee mobile app · Coming soon</p>
              <h2>Everyday HR services, in an employee’s pocket.</h2>
              <p>Planned capabilities include attendance, leave, documents, salary and payslip history, expense claims, and more.</p>
            </div>
            <Link href="/features/employee-mobile-app" className="text-link">Explore the upcoming employee app →</Link>
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Connected intelligence systems</p>
            <h2>Focused tools, with availability clearly identified.</h2>
          </div>
          <div className="content-grid">
            {systems.map((system) => (
              <article className="feature-block" key={system.slug}>
                <p className="eyebrow">{system.label}</p>
                <h3>{system.name}</h3>
                <p>{system.short}.</p>
                <Link className="text-link" href={`/platform/${system.slug}`}>Explore {system.name}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
