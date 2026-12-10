import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Database, Search, MessageCircle, ChartNoAxesCombined, BrainCircuit, ShieldCheck, Workflow, Users, Building2, BriefcaseBusiness, ScanSearch, CircleCheck, Sparkles } from "lucide-react";
import { CTA } from "@/components/site-primitives";
import { HeroScene, HeroSystemLabels } from "@/components/hero-scene";
import { HomeProductSections } from "@/components/home-product-sections";
import { ProductShowcase } from "@/components/product-showcase";
import { EmployeeMobileAppTeaser } from "@/components/employee-mobile-app-teaser";
import { systems } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "HRMS Software for Employee Lifecycle Management in India",
  description: "Explore EmplyrOS HRMS portal scope for employee management, payroll, attendance, leave, recruitment and people operations, plus an employee mobile app coming soon.",
  path: "/",
  keywords: ["HRMS software India", "employee management software", "payroll and attendance management", "employee mobile app", "AI recruitment platform"],
});

const icons = [Search, MessageCircle, ChartNoAxesCombined, Workflow, BrainCircuit, ShieldCheck];
const clientLogos: { name: string; src?: string }[] = [
  { name: "Client logo 1" },
  { name: "Client logo 2" },
  { name: "Client logo 3" },
  { name: "Client logo 4" },
  { name: "Client logo 5" },
];
const faqs = [
  ["What is EmplyrOS?", "EmplyrOS is an HRMS and people intelligence platform with proposed scope across employee management, payroll, attendance, leave, recruitment, onboarding and other people operations."],
  ["What is a Company Brain?", "A Company Brain is the shared organisational intelligence layer that helps teams understand people, skills, policies and decisions in context."],
  ["How does AI-powered people intelligence work?", "It organises relevant people and organisational data, applies AI-assisted workflows, and presents explainable insights for human review and decision-making."],
  ["What does the HRMS portal cover?", "The proposed scope includes employee management, payroll and salary, attendance and leave, recruitment, onboarding and offboarding, performance, training, assets, HR analytics and an HR helpdesk."],
  ["Is the employee mobile app available now?", "The employee mobile app is planned and coming soon. Proposed features include attendance, leave requests, employee documents, salary and payslip history, expense management and HR updates."],
  ["Can EmplyrOS help with recruitment?", "Hirenza is the currently available recruitment system. Other HRMS portal modules are presented as proposed scope or prototype until their availability is confirmed."],
  ["Is EmplyrOS suitable for startups?", "EmplyrOS is designed to support organisations from growing teams to larger enterprises, subject to available modules and implementation scope."],
  ["How can I request a demo?", "Use the Book a Demo or Contact options to submit an enquiry for a conversation with the EmplyrOS team."],
];

export default function Home() {
  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  }).replace(/</g, "\\u003c");

  return (
    <div className="home-experience">
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><Sparkles size={14} /> THE COMPANY BRAIN</p>
            <h1>Your entire organisation.<br /><span>One connected brain.</span></h1>
            <p className="hero-lead">Explore a connected HRMS for employee records, payroll, attendance, leave and recruitment, with people intelligence that helps teams bring context to everyday workforce decisions.</p>
            <div className="hero-actions"><Link href="/platform" className="button">Explore the platform <ArrowRight size={16} /></Link><Link href="/book-demo" className="button button-ghost">Book a demo</Link></div>
            <div className="hero-proof"><span><CircleCheck size={15} /> Human oversight</span><span><CircleCheck size={15} /> Responsible AI</span><span><CircleCheck size={15} /> India-ready</span></div>
          </div>
          <div className="hero-visual" role="img" aria-label="EmplyrOS connects six people intelligence systems">
            <HeroScene />
            <div className="brain-core"><div className="brain-symbol">e</div><strong>EmplyrOS</strong><small>Company Brain</small></div>
            <HeroSystemLabels />
            <div className="hero-scene-meta"><span className="scene-live-dot" /> PEOPLE INTELLIGENCE ENGINE <span>SYS. 01-06</span></div>
          </div>
        </div>
      </section>
      <section className="trust-section" aria-labelledby="trust-heading">
        <div className="container trust-inner">
          <div className="trust-heading">
            <p className="eyebrow">Made for people-first teams</p>
            <h2 id="trust-heading">Build a better way<br />to work with people.</h2>
          </div>
          <div className="trust-content">
            <p className="trust-note">A place for your clients and partners</p>
            <div className="trust-logo-slots" aria-label="Client logo placeholders">
              {clientLogos.map((logo, index) => (
                <div className="trust-logo-slot" key={index}>
                  {logo.src ? (
                    <Image src={logo.src} alt={logo.name} width={110} height={32} className="trust-client-image" />
                  ) : (
                    <>
                      <span className={`trust-logo-mark trust-logo-mark-${index + 1}`} aria-hidden="true">
                        <span />
                      </span>
                      <span>Your logo</span>
                    </>
                  )}
                </div>
              ))}
            </div>
            <p className="trust-caption">Replace these placeholders with approved client logos.</p>
          </div>
        </div>
      </section>
      <div className="systems-ribbon" aria-label="EmplyrOS intelligence systems">
        <div className="systems-ribbon-track">
          {[...systems, ...systems].map((item, index) => (
            <span className="systems-ribbon-item" key={`${item.slug}-${index}`}>
              <Sparkles size={12} className="ribbon-star" aria-hidden="true" />{item.name}
            </span>
          ))}
        </div>
      </div>
      <section className="section problem-section">
        <div className="container split">
          <div><p className="eyebrow">The challenge</p><h2>Your people data is everywhere. Your intelligence shouldn&apos;t be.</h2><p className="section-lead">People decisions slow down when systems, information and context are disconnected.</p></div>
          <div className="problem-grid">{["Disconnected HR systems","Fragmented employee information","Manual recruitment processes","Poor employee sentiment visibility","Difficulty identifying skill gaps","Reactive workforce planning"].map((text) => <div className="problem-item" key={text}><span>×</span>{text}</div>)}</div>
        </div>
      </section>
      <section className="section intro-section">
        <div className="container">
          <div className="section-heading centered"><p className="eyebrow">Introducing EmplyrOS</p><h2>Meet the intelligence layer behind your organisation.</h2><p>One shared context helps every people system understand what it knows, why it matters and what action is appropriate.</p></div>
          <div className="ecosystem-board">
            <HeroScene ambient />
            {systems.map((item, i) => {
              const Icon = icons[i];
              return <Link href={`/platform/${item.slug}`} className={`ecosystem-node ecosystem-node-${i + 1}`} key={item.slug}><Icon size={20} /><span>{item.name}</span><small>{item.label}</small></Link>;
            })}
            <div className="ecosystem-core"><BrainCircuit size={28} /><strong>Connected<br />intelligence</strong></div>
          </div>
        </div>
      </section>
      <section className="section platform-section">
        <div className="container"><div className="section-heading"><p className="eyebrow">Six intelligence systems</p><h2>One ecosystem. Every stage of the people lifecycle.</h2></div>
          <div className="system-grid">{systems.map((item, i) => { const Icon = icons[i]; return <Link href={`/platform/${item.slug}`} className="system-card" key={item.slug}><div className="card-top"><div className="icon-box" style={{ background: `${item.accent}18`, color: item.accent }}><Icon size={21} /></div><span className={`status ${item.label === "Available" ? "status-live" : ""}`}>{item.label}</span></div><h3>{item.name}</h3><p>{item.short}.</p><span className="text-link">Explore system <ArrowRight size={14} /></span></Link>; })}</div>
        </div>
      </section>
      <section className="section workflow-section">
        <div className="container split"><div><p className="eyebrow">How it works</p><h2>From fragmented processes to connected intelligence.</h2><p className="section-lead">EmplyrOS turns organisational information into a clear, useful context for people decisions.</p><Link href="/platform" className="text-link">See the platform <ArrowRight size={14} /></Link></div><div className="workflow">{["Capture organisational information","Understand people and processes","Generate actionable intelligence","Support informed decisions","Learn from organisational outcomes"].map((step, i) => <div className="workflow-step" key={step}><span>{i + 1}</span><p>{step}</p></div>)}</div></div>
      </section>
      <section className="section acquire-section">
        <div className="container acquire-grid"><div className="acquire-copy"><p className="eyebrow">Hirenza <span className="status status-live">Available</span></p><h2>Move from requisition to onboarding without losing context.</h2><p>Hirenza brings AI-assisted recruitment into one connected journey — from job drafting and sourcing to interviews, offers and pre-joining engagement.</p><div className="feature-pills"><span>Talent sourcing</span><span>Resume parsing</span><span>Skill matching</span><span>AI interviews</span><span>Scheduling</span><span>Offer management</span></div><Link href="/platform/acquire" className="text-link">Explore Hirenza <ArrowRight size={14} /></Link></div><div className="journey-card"><div className="journey-header"><span>Recruitment journey</span><b>Hirenza</b></div>{["Job requisition","Source & match","Screen & interview","Offer & onboard"].map((step, i) => <div className="journey-step" key={step}><span>{i + 1}</span><div><strong>{step}</strong><small>{i === 0 ? "Role intelligence" : i === 1 ? "Semantic matching" : i === 2 ? "Human-reviewed screening" : "Connected hand-off"}</small></div><CircleCheck size={16} /></div>)}</div></div>
      </section>
      <HomeProductSections />
      <EmployeeMobileAppTeaser />
      <section className="section home-use-cases"><div className="container"><div className="section-heading centered"><p className="eyebrow">Use cases</p><h2>Intelligence for the decisions that matter.</h2></div><div className="use-grid">{[["Hiring at scale","Structure high-volume recruitment"],["Reduce manual work","Automate repeatable recruitment tasks"],["Understand sentiment","Surface employee signals"],["Improve retention","Identify attrition contexts"],["Map skill gaps","View capability across teams"],["Plan your workforce","Connect workforce needs to strategy"]].map(([title,text],i) => <Link href="/use-cases" className="use-card" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p><ArrowRight size={16}/></Link>)}</div></div></section>
      <section className="section audience-section"><div className="container"><div className="section-heading"><p className="eyebrow">Built for people leaders</p><h2>From your first hire to enterprise scale.</h2></div><div className="audience-grid">{[[Building2,"Startups"],[BriefcaseBusiness,"Growing businesses"],[Users,"HR teams"],[ChartNoAxesCombined,"People leaders"],[Database,"Enterprises"],[ScanSearch,"Talent acquisition"]].map(([Icon,label]) => { const AudienceIcon = Icon as typeof Building2; return <div className="audience-card" key={label as string}><AudienceIcon size={20}/><strong>{label as string}</strong></div>; })}</div></div></section>
      <section className="faq-section section"><div className="container faq-layout"><div><p className="eyebrow">Questions, answered</p><h2>Frequently asked questions.</h2><p>Understand how EmplyrOS connects people intelligence across your organisation.</p></div><div className="faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}<span>+</span></summary><p>{a}</p></details>)}</div><script type="application/ld+json" dangerouslySetInnerHTML={{__html:faqJsonLd}} /></div></section>
      <ProductShowcase />
      <CTA />
    </div>
  );
}
