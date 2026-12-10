import { PageHero, Breadcrumbs } from "@/components/site-primitives";
import { DemoRequestForm } from "@/components/demo-request-form";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Book a Demo",
  description: "Request an EmplyrOS demo to discuss AI recruitment and connected people intelligence for your organisation.",
  path: "/book-demo",
  keywords: ["book HR software demo", "AI recruitment demo", "people intelligence demo India"],
});

export default function BookDemo() {
  return (
    <>
      <PageHero
        eyebrow="Book a demo"
        title={<>See EmplyrOS in the context of your organisation.</>}
        description="Request a conversation about your people priorities and the available EmplyrOS systems."
        action={false}
      />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Book a demo" }]} />
          <div className="demo-page-layout">
            <div className="demo-page-intro">
              <p className="eyebrow">Demo request</p>
              <h2>Discover your connected people intelligence opportunity.</h2>
              <p className="section-lead">
                Share your organisation&apos;s priorities and the EmplyrOS team can follow up
                about available capabilities and a suitable meeting time.
              </p>
              <ul>
                <li>Explore currently available systems and workflows</li>
                <li>Discuss your team size, needs, and implementation scope</li>
                <li>Choose a preferred meeting window in Indian Standard Time</li>
              </ul>
              <p className="demo-page-note">
                A demo request is an enquiry, not a confirmed meeting. The team will follow up
                to confirm a suitable time.
              </p>
            </div>
            <div className="demo-page-form">
              <h2>Tell us a little about your team.</h2>
              <p>Required fields are marked with an asterisk.</p>
              <DemoRequestForm source="book-demo-page" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
