import Link from "next/link";
import { CTA, Breadcrumbs, PageHero } from "@/components/site-primitives";
import { hrmsModules } from "@/lib/hrms-modules";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "HRMS Portal Scope & Modules",
  description: "Explore the proposed EmplyrOS HRMS portal scope: employee management, payroll, attendance and leave, recruitment, onboarding, performance, training, assets, analytics and HR helpdesk.",
  path: "/features/hrms-portal",
  keywords: ["HRMS portal modules", "employee management software India", "payroll attendance leave management", "HRMS scope of work"],
});

export default function HrmsPortalPage() {
  return (
    <>
      <PageHero
        eyebrow="HRMS portal · Product scope"
        title={<>A connected HRMS for the employee lifecycle.</>}
        description="The proposed portal scope brings core employee records, recruitment, attendance, leave, payroll and people operations into one structured experience."
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Features", href: "/features" },
            { label: "HRMS Portal" },
          ]} />
          <div className="hrms-scope-note">
            <strong>Scope and prototype preview</strong>
            <p>These are planned portal capabilities described in the HRMS scope. The working prototype demonstrates example workflows; it should not be read as confirmation that every module is already available in production.</p>
          </div>
          <div className="section-heading">
            <p className="eyebrow">10 connected modules</p>
            <h2>From the first application to the employee lifecycle.</h2>
            <p>Each module below reflects the proposed scope and may be delivered in stages.</p>
          </div>
          <div className="content-grid hrms-module-grid">
            {hrmsModules.map((module, index) => (
              <article className="feature-block hrms-module-card" key={module.name}>
                <span className="hrms-module-index">MODULE {String(index + 1).padStart(2, "0")}</span>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <ul>
                  {module.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container split">
          <div>
            <p className="eyebrow">Workflow prototype</p>
            <h2>Automation with people in control.</h2>
            <p className="section-lead">The prototype illustrates a clear distinction between system-run steps and decisions that require an authorised person.</p>
          </div>
          <div className="workflow">
            {[
              "Automated steps can advance records and prepare documents",
              "HR, managers and finance review decisions assigned to their roles",
              "Approvers can approve or send a request back with a reason",
              "Progress and actions are reflected in an activity log",
            ].map((step, index) => (
              <div className="workflow-step" key={step}><span>{index + 1}</span><p>{step}</p></div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">For employees</p>
            <h2>A mobile companion is coming soon.</h2>
            <p className="section-lead">We are planning an employee mobile app for everyday HR tasks, with attendance, leave, documents, pay history, expenses and more.</p>
          </div>
          <div>
            <p className="section-lead">Explore the planned employee app experience and its proposed features.</p>
            <Link href="/features/employee-mobile-app" className="text-link">Explore the employee mobile app <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
