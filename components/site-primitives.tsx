import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";
import { HeroScene } from "@/components/hero-scene";
import { site } from "@/lib/site";

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  const breadcrumbJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: new URL(item.href, site.url).toString() } : {}),
    })),
  }).replace(/</g, "\\u003c");

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        {items.map((item, index) => (
          <span key={item.label}>
            {item.href
              ? <Link href={item.href}>{item.label}</Link>
              : <span aria-current="page">{item.label}</span>}
            {index < items.length - 1 && <b>/</b>}
          </span>
        ))}
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: breadcrumbJsonLd }}
      />
    </>
  );
}

export function PageHero({ eyebrow, title, description, action = true }: { eyebrow: string; title: ReactNode; description: string; action?: boolean }) {
  return (
    <section className="page-hero">
      <HeroScene ambient />
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
        {action && <div className="hero-actions"><Link href="/book-demo" className="button">Book a demo <ArrowRight size={16} /></Link><Link href="/contact" className="button button-ghost">Ask an expert</Link></div>}
      </div>
    </section>
  );
}

export function RoutePageLoading() {
  return (
    <section className="page-hero route-page-loading" role="status" aria-busy="true">
      <div className="container">
        <p className="eyebrow">Loading page</p>
        <div className="route-loading-title" aria-hidden="true" />
        <div className="route-loading-title route-loading-title-short" aria-hidden="true" />
        <div className="route-loading-description" aria-hidden="true" />
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div><p className="eyebrow">Build a smarter organisation</p><h2>Give your organisation a smarter way to work with people.</h2></div>
        <div className="cta-actions"><Link href="/book-demo" className="button button-white">Book a demo <ArrowRight size={16} /></Link><Link href="/platform" className="button button-outline-white">Explore the platform</Link></div>
      </div>
    </section>
  );
}
