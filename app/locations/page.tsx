import { ArrowRight, MapPin } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs, CTA, PageHero } from "@/components/site-primitives";
import { marketRegions, systems } from "@/lib/site";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "AI Recruitment and People Intelligence Across South India",
  description:
    "Explore EmplyrOS AI-assisted recruitment and people intelligence for organisations in Chennai, Coimbatore, Mumbai, Pune, Bengaluru, Hyderabad, Kochi, and other Indian cities.",
  path: "/locations",
  keywords: [
    "AI recruitment software Chennai",
    "HR software Coimbatore",
    "people intelligence Mumbai",
    "AI hiring software Pune",
    "AI recruitment Bengaluru",
    "HR software Hyderabad",
    "people analytics Kochi",
    "AI HR software South India",
    "people intelligence Tamil Nadu",
    "workforce intelligence Karnataka",
    "recruitment software Maharashtra",
  ],
});

const faqs = [
  {
    question: "Which cities does EmplyrOS target?",
    answer:
      "EmplyrOS is marketed to organisations in Chennai, Coimbatore, Madurai, Tiruchirappalli, Mumbai, Pune, Nagpur, Bengaluru, Mysuru, Mangaluru, Hyderabad, Warangal, Kochi, Thiruvananthapuram, Kozhikode, Visakhapatnam, Vijayawada, and Tirupati.",
  },
  {
    question: "Is EmplyrOS a local office or on-site service in these cities?",
    answer:
      "These are online market areas for EmplyrOS product enquiries. The city listings do not represent local offices or promise on-site services.",
  },
  {
    question: "Which EmplyrOS product is available now?",
    answer:
      `${systems[0].name} is the currently available system for AI-assisted recruitment and onboarding. The other systems are in development.`,
  },
];

const faqJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}).replace(/</g, "\\u003c");

export default function LocationsPage() {
  return (
    <>
      <PageHero
        eyebrow="EmplyrOS across India"
        title={<>AI recruitment and people intelligence for teams across South India.</>}
        description="Explore EmplyrOS for organisations in Tamil Nadu, Maharashtra, Karnataka, Telangana, Kerala, and Andhra Pradesh. Start with structured hiring and grow into connected people intelligence."
      />
      <section className="section market-section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />
          <div className="section-heading">
            <p className="eyebrow"><MapPin size={15} /> Regional markets</p>
            <h2>One platform for teams in the places you grow.</h2>
            <p>
              EmplyrOS is an online people intelligence platform for organisations across
              India. Explore the cities and regions we are targeting; listings describe
              product markets, not local office locations.
            </p>
          </div>
          <div className="market-grid">
            {marketRegions.map((region) => (
              <article className="market-card" key={region.slug}>
                <div className="market-card-icon"><MapPin size={19} aria-hidden="true" /></div>
                <p className="market-card-label">People intelligence in</p>
                <h3>{region.name}</h3>
                <p className="market-card-summary">{region.summary}</p>
                <ul aria-label={`${region.name} cities`}>
                  {region.cities.map((city) => <li key={city}>{city}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <div className="market-product-callout">
            <div>
              <p className="eyebrow">Available today</p>
              <h2>{systems[0].name}: recruitment and onboarding intelligence.</h2>
              <p>
                Start with a connected hiring workflow, from role setup and candidate
                matching to interviews and onboarding hand-off.
              </p>
            </div>
            <Link href={`/platform/${systems[0].slug}`} className="button">
              Explore {systems[0].name} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section market-faq">
        <div className="container faq-layout">
          <div>
            <p className="eyebrow">Questions, answered</p>
            <h2>EmplyrOS in your region.</h2>
          </div>
          <div className="faq-list">
            {faqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}<span>+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }} />
      </section>
      <CTA />
    </>
  );
}
