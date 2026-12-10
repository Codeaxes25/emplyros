import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  CircleCheck,
  FileText,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";

const modules = [
  {
    name: "Acquire",
    system: "Hirenza",
    slug: "acquire",
    label: "Hire + onboard",
    description: "AI-assisted sourcing, screening and interview coordination, with people in control.",
    availability: "Available now",
    tone: "acquire",
  },
  {
    name: "Engage",
    system: "Cultiva",
    slug: "engage",
    label: "Culture",
    description: "Bring employee listening and experience signals into a more connected view.",
    availability: "In development",
    tone: "engage",
  },
  {
    name: "Grow",
    system: "Skillory",
    slug: "grow",
    label: "Talent",
    description: "Connect skills, performance and career development across your organisation.",
    availability: "In development",
    tone: "grow",
  },
  {
    name: "Foresight",
    system: "Worklume",
    slug: "foresight",
    label: "Strategy + brain",
    description: "Explore workforce planning and people analytics with shared context.",
    availability: "In development",
    tone: "foresight",
  },
];

const hiringStages = [
  { title: "Define the role", label: "DEFINE ROLE", detail: "Clarify outcomes and skills", Icon: FileText },
  { title: "Source candidates", label: "SOURCE", detail: "Find relevant experience", Icon: Search },
  { title: "Screen fairly", label: "SCREEN", detail: "Review role-related signals", Icon: ShieldCheck },
  { title: "Reach out", label: "REACH OUT", detail: "Keep candidates informed", Icon: MessageCircle },
  { title: "Interview", label: "INTERVIEW", detail: "Use a consistent process", Icon: Users },
  { title: "Onboard", label: "ONBOARD", detail: "Create a connected hand-off", Icon: CircleCheck },
];

const shortlistedCandidates = [
  { initials: "A", name: "Candidate A", summary: "Backend engineering · Go, distributed systems", score: "94", tone: "violet" },
  { initials: "B", name: "Candidate B", summary: "Platform engineering · Cloud, service design", score: "89", tone: "mint" },
  { initials: "C", name: "Candidate C", summary: "Software engineering · Payments, APIs", score: "86", tone: "blue" },
];

export function HomeProductSections() {
  return (
    <>
      <section className="section home-modules-section" aria-labelledby="home-modules-heading">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">One Company Brain · Four modules</p>
            <h2 id="home-modules-heading">Everything people ops, connected.</h2>
            <p>Start with Hirenza today. The connected EmplyrOS ecosystem extends across the employee lifecycle.</p>
          </div>
          <div className="home-module-grid">
            {modules.map((module) => (
              <Link
                className={`home-module-card home-module-${module.tone}`}
                href={`/platform/${module.slug}`}
                key={module.slug}
              >
                <span className="home-module-icon"><BriefcaseBusiness size={19} /></span>
                <span className="home-module-label">{module.label}</span>
                <h3>{module.name}</h3>
                <p>{module.description}</p>
                <span className="home-module-bottom">
                  <span>{module.availability}</span>
                  {module.availability === "Available now" && <span className="home-module-link">Explore {module.system} <ArrowRight size={14} /></span>}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section hiring-lifecycle-section" aria-labelledby="hiring-lifecycle-heading">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow"><Workflow size={14} /> THE HIRING JOURNEY</p>
            <h2 id="hiring-lifecycle-heading">From open role to a confident first day.</h2>
            <p>Keep every hand-off connected, with a clear human decision at each step.</p>
          </div>
          <div className="hiring-journey-rail" aria-hidden="true">
            {hiringStages.map((stage, index) => (
              <div className="hiring-journey-stop" key={stage.label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <small>{stage.label}</small>
              </div>
            ))}
          </div>
          <div className="hiring-stage-grid">
            {hiringStages.map(({ title, detail, Icon }, index) => (
              <article className="hiring-stage-card" key={title}>
                <div className="hiring-stage-kicker"><span>STEP {String(index + 1).padStart(2, "0")}</span><Icon size={16} /></div>
                <h3>{title}</h3>
                <p>{detail}</p>
                <div className="hiring-stage-note"><Check size={13} /><span>{index === 2 ? "Human-reviewed" : "Connected in Hirenza"}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section screening-steps-section" aria-labelledby="screening-steps-heading">
        <div className="container">
          <div className="section-heading centered">
            <p className="eyebrow">A clearer shortlist</p>
            <h2 id="screening-steps-heading">From open role to shortlist in three steps.</h2>
            <p>Set the criteria once. Keep evaluation structured. Your team makes the decision.</p>
          </div>
          <div className="screening-step-grid">
            <article className="screening-step-card">
              <div className="screening-step-visual role-rubric-visual" aria-hidden="true">
                <span className="screening-flow-box"><FileText size={23} /><small>Role brief</small></span>
                <ArrowRight size={18} />
                <span className="screening-flow-box"><Workflow size={23} /><small>Editable rubric</small></span>
                <span className="screening-score-chip">Skills + context</span>
              </div>
              <p className="screening-step-number">STEP 01</p>
              <h3>Set role criteria.</h3>
              <p>Turn a job brief into clear, editable screening questions and an evaluation rubric.</p>
            </article>
            <article className="screening-step-card">
              <div className="screening-step-visual interview-flow-visual" aria-hidden="true">
                <span className="screening-flow-box"><Users size={23} /><small>Invite</small></span>
                <ArrowRight size={18} />
                <span className="screening-flow-box"><MessageCircle size={23} /><small>Interview</small></span>
                <ArrowRight size={18} />
                <span className="screening-flow-check"><CircleCheck size={29} /></span>
              </div>
              <p className="screening-step-number">STEP 02</p>
              <h3>Invite and review.</h3>
              <p>Coordinate candidate outreach and structured interviews in one connected workflow.</p>
            </article>
            <article className="screening-step-card">
              <div className="screening-step-visual shortlist-visual" aria-hidden="true">
                <div className="shortlist-dots">{Array.from({ length: 12 }, (_, index) => <i key={index} />)}</div>
                <ArrowRight size={18} />
                <span className="shortlist-person"><Users size={22} /></span>
                <ArrowRight size={18} />
                <div className="shortlist-ranks"><i>01 <b /></i><i>02 <b /></i><i>03 <b /></i></div>
              </div>
              <p className="screening-step-number">STEP 03</p>
              <h3>Review the evidence.</h3>
              <p>Compare role-related skills and interview feedback. Keep final decisions with your team.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section recruiter-preview-section" aria-labelledby="recruiter-preview-heading">
        <div className="container recruiter-preview-grid">
          <div className="recruiter-preview-copy">
            <p className="eyebrow"><Sparkles size={14} /> HIRENZA · AI RECRUITMENT</p>
            <h2 id="recruiter-preview-heading">A recruiting workspace that keeps the reasoning in view.</h2>
            <p>Bring role requirements, candidate context and team review together. AI can assist the workflow; people stay accountable for every hiring decision.</p>
            <div className="recruiter-preview-proof">
              <span><CircleCheck size={15} /> Role-related signals</span>
              <span><CircleCheck size={15} /> Human review required</span>
              <span><CircleCheck size={15} /> Sample data only</span>
            </div>
            <Link href="/platform/acquire" className="text-link">Explore Hirenza <ArrowRight size={15} /></Link>
          </div>

          <div className="recruiter-dashboard" aria-label="Illustrative Hirenza shortlist preview with sample candidate data">
            <div className="recruiter-dashboard-header">
              <div className="recruiter-dashboard-title"><span><Search size={16} /></span><strong>Sourcing workspace</strong></div>
              <span className="shortlist-status"><i /> REVIEW SUGGESTIONS</span>
            </div>
            <div className="recruiter-role-query">
              <small>ROLE TO SOURCE FOR</small>
              <strong><BriefcaseBusiness size={15} /> Senior Backend Engineer <span>· Go · Distributed systems · Bengaluru / Remote</span></strong>
            </div>
            <div className="recruiter-role-tags"><span className="is-selected">Engineering</span><span>Platform</span><span>Payments</span><span>Remote</span></div>
            <div className="recruiter-shortlist">
              <div className="recruiter-shortlist-heading"><strong>Suggested profiles</strong><span>Sample shortlist · 3 profiles</span></div>
              {shortlistedCandidates.map((candidate, index) => (
                <div className={`recruiter-candidate recruiter-candidate-${candidate.tone}`} key={candidate.initials}>
                  <span className="recruiter-candidate-index">{index + 1}</span>
                  <span className={`recruiter-candidate-avatar recruiter-avatar-${candidate.tone}`}>{candidate.initials}</span>
                  <span className="recruiter-candidate-copy"><strong>{candidate.name}</strong><small>{candidate.summary}</small></span>
                  <span className="recruiter-candidate-score">{candidate.score}<small>match</small></span>
                </div>
              ))}
            </div>
            <div className="recruiter-dashboard-footer"><ShieldCheck size={14} /><span>Illustrative preview · Human review required before any decision</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
