import Link from "next/link";
import { PageHero, CTA } from "@/components/site-primitives";
import { industrySolutions, professionSolutions, solutions } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "People Intelligence Solutions",
  description: "Explore EmplyrOS HR software solutions by industry, profession, company size and people function, with practical guidance for your organisation.",
  path: "/solutions",
  keywords: ["people intelligence for startups", "enterprise HR software", "AI hiring for businesses", "industry HR software", "HR software by profession"],
});

export default function Solutions() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={<>People intelligence for every stage of growth.</>}
        description="Choose a focused starting point by industry, profession or organisation type, and see how EmplyrOS can support your people workflows."
      />
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore by industry</p>
            <h2>Built around the way your industry works.</h2>
            <p>Find practical HR software guidance for the teams and operating environments you know.</p>
          </div>
          <div className="content-grid">
            {industrySolutions.map((item) => (
              <Link className="feature-block" href={`/solutions/by-industry/${item.slug}`} key={item.slug}>
                <h3>{item.name}</h3><p>{item.summary}</p><span className="text-link">View industry solution →</span>
              </Link>
            ))}
          </div>
          <p className="section-link"><Link href="/solutions/by-industry" className="text-link">Explore all industry solutions →</Link></p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Explore by profession</p>
            <h2>Tools and context for every people-facing role.</h2>
            <p>See how EmplyrOS can help your team bring more structure to people workflows and decisions.</p>
          </div>
          <div className="content-grid">
            {professionSolutions.map((item) => (
              <Link className="feature-block" href={`/solutions/by-profession/${item.slug}`} key={item.slug}>
                <h3>{item.name}</h3><p>{item.summary}</p><span className="text-link">View profession solution →</span>
              </Link>
            ))}
          </div>
          <p className="section-link"><Link href="/solutions/by-profession" className="text-link">Explore all profession solutions →</Link></p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">By organisation</p>
            <h2>Start with your team and stage of growth.</h2>
          </div>
          <div className="content-grid">
            {solutions.map((item) => (
              <Link className="feature-block" href={`/solutions/${item.slug}`} key={item.slug}>
                <h3>{item.name}</h3><p>{item.summary}</p><span className="text-link">View solution →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
