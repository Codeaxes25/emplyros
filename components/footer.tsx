import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { site, systems, solutions, useCases } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="brand brand-light">
            <span className="brand-mark"><span /></span><span>EmplyrOS</span>
          </Link>
          <p>Connected HRMS workflows and responsible people intelligence for the employee lifecycle.</p>
          <div className="footer-contact">
            <a href={`mailto:${site.email}`}><Mail size={14} aria-hidden="true" />{site.email}</a>
            <a href={`tel:${site.phone}`}><Phone size={14} aria-hidden="true" />+91 98991 24215</a>
          </div>
        </div>
        <div><h3>Platform</h3>{systems.map((item) => <Link href={`/platform/${item.slug}`} key={item.slug}>{item.name}</Link>)}</div>
        <div><h3>Solutions</h3>{solutions.slice(0, 5).map((item) => <Link href={`/solutions/${item.slug}`} key={item.slug}>{item.name}</Link>)}</div>
        <div><h3>Use cases</h3>{useCases.slice(0, 6).map((item) => <Link href={`/use-cases/${item.slug}`} key={item.slug}>{item.name}</Link>)}</div>
        <div><h3>Company</h3><Link href="/features">Features</Link><Link href="/features/hrms-portal">HRMS portal scope</Link><Link href="/features/employee-mobile-app">Employee app · coming soon</Link><Link href="/about">About</Link><Link href="/pricing">Pricing</Link><Link href="/resources">Resources</Link><Link href="/locations">Locations</Link><Link href="/contact">Contact</Link><Link href="/privacy-policy">Privacy</Link><Link href="/terms-and-conditions">Terms</Link></div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Codeaxes. All rights reserved.</span>
        <div><Link href="/cookie-policy">Cookie policy</Link></div>
      </div>
      <div className="footer-wordmark-wrap" aria-hidden="true">
        <p className="footer-wordmark">EMPLYR OS</p>
      </div>
    </footer>
  );
}
