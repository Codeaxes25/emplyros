import Link from "next/link";
import { PageHero, Breadcrumbs, CTA } from "@/components/site-primitives";
import { industrySolutions, professionSolutions } from "@/lib/site";

type AudienceGroup = "industry" | "profession";
type Audience = (typeof industrySolutions)[number] | (typeof professionSolutions)[number];

const groupDetails = {
  industry: {
    name: "Industry",
    heading: "HR software shaped around your industry.",
    intro: "Explore how EmplyrOS can support hiring and people workflows in different operating environments.",
    path: "/solutions/by-industry",
    items: industrySolutions,
  },
  profession: {
    name: "Profession",
    heading: "People intelligence for your role.",
    intro: "Find practical ways EmplyrOS can help your team organise people decisions and everyday workflows.",
    path: "/solutions/by-profession",
    items: professionSolutions,
  },
} as const;

export function getAudienceGroup(group: AudienceGroup) {
  return groupDetails[group];
}

export function getAudience(group: AudienceGroup, slug: string): Audience | undefined {
  return groupDetails[group].items.find((item) => item.slug === slug);
}

export function AudienceDirectory({ group }: { group: AudienceGroup }) {
  const details = groupDetails[group];
  return (
    <>
      <PageHero
        eyebrow={`Solutions · By ${details.name.toLowerCase()}`}
        title={<>{details.heading}</>}
        description={details.intro}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: `By ${details.name}` }]} />
          <div className="content-grid">
            {details.items.map((item) => (
              <Link className="feature-block" href={`${details.path}/${item.slug}`} key={item.slug}>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <span className="text-link">Explore how EmplyrOS can help →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}

export function AudienceSolutionPage({ group, item }: { group: AudienceGroup; item: Audience }) {
  const details = groupDetails[group];
  return (
    <>
      <PageHero
        eyebrow={`Solutions · By ${details.name.toLowerCase()}`}
        title={<>{item.name}.<br />HR software for the way you work.</>}
        description={item.description}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[
            { label: "Home", href: "/" },
            { label: "Solutions", href: "/solutions" },
            { label: `By ${details.name}`, href: details.path },
            { label: item.name },
          ]} />
          <div className="section-heading">
            <p className="eyebrow">How EmplyrOS can help</p>
            <h2>Make people workflows clearer, connected and human-led.</h2>
            <p>Start with the needs that matter to {item.name.toLowerCase()}, then build a more consistent way to handle them.</p>
          </div>
          <div className="content-grid">
            {item.benefits.map((benefit) => (
              <article className="feature-block" key={benefit.title}>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section dark-band">
        <div className="container section-heading">
          <p className="eyebrow">A practical starting point</p>
          <h2>Bring your people priorities into a clearer operating context.</h2>
          <p>Explore EmplyrOS to see how structured hiring and connected people information can support your team. People remain responsible for evaluating evidence and making decisions.</p>
          <div className="hero-actions">
            <Link href="/book-demo" className="button">Book a demo</Link>
            <Link href="/platform" className="button button-ghost">Explore the platform</Link>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
