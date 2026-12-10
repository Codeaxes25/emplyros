import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  ChartNoAxesCombined,
  ChevronDown,
  CircleHelp,
  Database,
  FileText,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { MobileNavigation } from "@/components/mobile-navigation";
import { industrySolutions, professionSolutions, systems, useCases } from "@/lib/site";

const systemIcons = [Search, MessageCircle, ChartNoAxesCombined, Workflow, BrainCircuit, ShieldCheck];
const industryIcons = [Building2, BrainCircuit, ShieldCheck, Database, ChartNoAxesCombined, Workflow];
const professionIcons = [Users, Search, Sparkles, BriefcaseBusiness, Workflow, Building2];
const useCaseIcons = [Search, FileText, Users, MessageCircle, Workflow, ChartNoAxesCombined, BrainCircuit, Database];

const resources = [
  { href: "/resources/blog", name: "Blog", description: "Ideas for people leaders", Icon: BookOpen },
  { href: "/resources/guides", name: "Guides", description: "Practical HR playbooks", Icon: FileText },
  { href: "/resources/insights", name: "Insights", description: "People intelligence topics", Icon: Sparkles },
  { href: "/resources/glossary", name: "Glossary", description: "Clear definitions, simply put", Icon: CircleHelp },
];

function MenuLink({
  href,
  name,
  description,
  Icon,
  accent,
  status,
}: {
  href: string;
  name: string;
  description: string;
  Icon: typeof Search;
  accent?: string;
  status?: string;
}) {
  return (
    <Link className="mega-link" href={href}>
      <span className="mega-icon" style={accent ? { color: accent, background: `${accent}18` } : undefined}>
        <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
      </span>
      <span className="mega-link-copy">
        <strong>{name}{status && <small className="mega-status">{status}</small>}</strong>
        <span>{description}</span>
      </span>
      <ArrowUpRight className="mega-arrow" size={16} aria-hidden="true" />
    </Link>
  );
}

function MenuIntro({ eyebrow, title, description, href, linkLabel }: {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}) {
  return (
    <div className="mega-intro">
      <p className="mega-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
      <Link href={href} className="mega-intro-link">{linkLabel}<ArrowUpRight size={16} /></Link>
    </div>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link href="/" className="brand" aria-label="EmplyrOS home">
          <span className="brand-mark"><span /></span>
          <span>EmplyrOS</span>
        </Link>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <div className="nav-item">
            <Link href="/platform" aria-haspopup="true">Platform <ChevronDown size={14} className="nav-chevron" /></Link>
            <div className="mega-menu mega-menu-platform">
              <MenuIntro
                eyebrow="The EmplyrOS platform"
                title="One connected people intelligence ecosystem."
                description="Explore focused systems that share organisational context, with availability clearly identified."
                href="/platform"
                linkLabel="Explore the platform"
              />
              <div className="mega-menu-main">
                <p className="mega-kicker">Six connected systems</p>
                <div className="mega-grid mega-grid-three">
                  {systems.map((item, index) => (
                    <MenuLink
                      key={item.slug}
                      href={`/platform/${item.slug}`}
                      name={item.name}
                      description={item.short}
                      Icon={systemIcons[index]}
                      accent={item.accent}
                      status={item.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="nav-item">
            <Link href="/solutions" aria-haspopup="true">Solutions <ChevronDown size={14} className="nav-chevron" /></Link>
            <div className="mega-menu mega-menu-solutions">
              <MenuIntro
                eyebrow="Who we support"
                title="People intelligence for your organisation."
                description="Find a starting point for your team, company size, or people priority."
                href="/solutions"
                linkLabel="View all solutions"
              />
              <div className="mega-menu-main">
                <div className="solution-menu-groups">
                  <section className="solution-menu-group" aria-labelledby="solutions-by-industry">
                    <p className="mega-kicker" id="solutions-by-industry">By industry <Link href="/solutions/by-industry">View all</Link></p>
                    <div className="solution-menu-grid">
                      {industrySolutions.map((item, index) => (
                        <MenuLink
                          key={item.slug}
                          href={`/solutions/by-industry/${item.slug}`}
                          name={item.name}
                          description={item.summary}
                          Icon={industryIcons[index]}
                        />
                      ))}
                    </div>
                  </section>
                  <section className="solution-menu-group" aria-labelledby="solutions-by-profession">
                    <p className="mega-kicker" id="solutions-by-profession">By profession <Link href="/solutions/by-profession">View all</Link></p>
                    <div className="solution-menu-grid">
                      {professionSolutions.map((item, index) => (
                        <MenuLink
                          key={item.slug}
                          href={`/solutions/by-profession/${item.slug}`}
                          name={item.name}
                          description={item.summary}
                          Icon={professionIcons[index]}
                        />
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
          <div className="nav-item">
            <Link href="/use-cases" aria-haspopup="true">Use cases <ChevronDown size={14} className="nav-chevron" /></Link>
            <div className="mega-menu mega-menu-use-cases">
              <MenuIntro
                eyebrow="What you can improve"
                title="Start with the decision that matters."
                description="Browse practical use cases across hiring, employee experience, skills, and workforce planning."
                href="/use-cases"
                linkLabel="View all use cases"
              />
              <div className="mega-menu-main">
                <p className="mega-kicker">People priorities</p>
                <div className="mega-grid mega-grid-four">
                  {useCases.map((item, index) => (
                    <MenuLink
                      key={item.slug}
                      href={`/use-cases/${item.slug}`}
                      name={item.name}
                      description={item.summary}
                      Icon={useCaseIcons[index]}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="nav-item">
            <Link href="/resources" aria-haspopup="true">Resources <ChevronDown size={14} className="nav-chevron" /></Link>
            <div className="mega-menu mega-menu-resources">
              <MenuIntro
                eyebrow="Learn with EmplyrOS"
                title="Ideas and tools for people leaders."
                description="Explore practical guidance and perspectives on building better people decisions."
                href="/resources"
                linkLabel="Visit the resource hub"
              />
              <div className="mega-menu-main">
                <p className="mega-kicker">Resource library</p>
                <div className="mega-grid mega-grid-two">
                  {resources.map((item) => (
                    <MenuLink key={item.href} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <Link href="/about">About</Link>
          <Link href="/pricing">Pricing</Link>
        </nav>
        <div className="nav-actions">
          <Link href="/contact" className="nav-contact">Ask an expert</Link>
          <Link href="/book-demo" className="button button-small">Book a demo</Link>
        </div>
        <MobileNavigation />
      </div>
    </header>
  );
}
