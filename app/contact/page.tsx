import { PageHero, Breadcrumbs } from "@/components/site-primitives";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";
import { createPageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
export const metadata=createPageMetadata({title:"Contact EmplyrOS",description:"Contact EmplyrOS to discuss people intelligence, AI recruitment, or a product demonstration.",path:"/contact",keywords:["contact EmplyrOS","AI HR platform enquiry","AI recruitment demo"]});
export default function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Start a conversation with EmplyrOS.</>}
        description="Tell us what your organisation is working to improve and how we can help."
        action={false}
      />
      <section className="section contact-section">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
          <div className="split">
            <div>
              <p className="eyebrow">Enquiry</p>
              <h2>Let’s understand your priorities.</h2>
              <p className="section-lead">Share only the details needed to respond to your enquiry.</p>
              <div className="contact-details">
                <a href={`mailto:${site.email}`}><span>Email us</span><strong>{site.email}</strong></a>
                <a href={`tel:${site.phone}`}><span>Call us</span><strong>+91 98991 24215</strong></a>
              </div>
            </div>
            <ContactEnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
