"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { industrySolutions, professionSolutions, solutions, systems, useCases } from "@/lib/site";
import { acquireBodyScrollLock } from "@/lib/body-scroll-lock";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const releaseScrollLock = acquireBodyScrollLock();
    const trigger = triggerRef.current;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), summary',
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    closeRef.current?.focus();

    return () => {
      releaseScrollLock();
      window.removeEventListener("keydown", handleKeyDown);
      trigger?.focus();
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="mobile-menu-trigger"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-drawer"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
        <span>{isOpen ? "Close" : "Menu"}</span>
      </button>
      <button
        className={`mobile-drawer-backdrop${isOpen ? " is-open" : ""}`}
        type="button"
        aria-label="Close navigation"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={close}
      />
      <aside
        ref={drawerRef}
        id="mobile-navigation-drawer"
        className={`mobile-drawer${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="mobile-drawer-header">
          <Link href="/" className="brand" onClick={close}>
            <span className="brand-mark"><span /></span>
            <span>EmplyrOS</span>
          </Link>
          <button
            ref={closeRef}
            className="mobile-drawer-close"
            type="button"
            aria-label="Close navigation"
            onClick={close}
          >
            <X size={20} />
          </button>
        </div>
        <p className="mobile-drawer-kicker">Explore EmplyrOS</p>
        <nav className="mobile-drawer-links" aria-label="Mobile navigation links">
          <details className="mobile-drawer-group">
            <summary>Platform <ChevronDown size={16} /></summary>
            <div className="mobile-drawer-submenu">
              <Link href="/platform" onClick={close}>Platform overview</Link>
              {systems.map((item) => (
                <Link href={`/platform/${item.slug}`} key={item.slug} onClick={close}>{item.name}</Link>
              ))}
            </div>
          </details>
          <details className="mobile-drawer-group">
            <summary>Solutions <ChevronDown size={16} /></summary>
            <div className="mobile-drawer-submenu">
              <Link href="/solutions" onClick={close}>All solutions</Link>
              <span className="mobile-drawer-subheading">By industry</span>
              <Link href="/solutions/by-industry" onClick={close}>Explore all industries</Link>
              {industrySolutions.map((item) => (
                <Link href={`/solutions/by-industry/${item.slug}`} key={item.slug} onClick={close}>{item.name}</Link>
              ))}
              <span className="mobile-drawer-subheading">By profession</span>
              <Link href="/solutions/by-profession" onClick={close}>Explore all professions</Link>
              {professionSolutions.map((item) => (
                <Link href={`/solutions/by-profession/${item.slug}`} key={item.slug} onClick={close}>{item.name}</Link>
              ))}
              <span className="mobile-drawer-subheading">By organisation</span>
              {solutions.map((item) => (
                <Link href={`/solutions/${item.slug}`} key={item.slug} onClick={close}>{item.name}</Link>
              ))}
            </div>
          </details>
          <details className="mobile-drawer-group">
            <summary>Use cases <ChevronDown size={16} /></summary>
            <div className="mobile-drawer-submenu">
              <Link href="/use-cases" onClick={close}>All use cases</Link>
              {useCases.map((item) => (
                <Link href={`/use-cases/${item.slug}`} key={item.slug} onClick={close}>{item.name}</Link>
              ))}
            </div>
          </details>
          <details className="mobile-drawer-group">
            <summary>Resources <ChevronDown size={16} /></summary>
            <div className="mobile-drawer-submenu">
              <Link href="/resources" onClick={close}>Resource hub</Link>
              <Link href="/resources/blog" onClick={close}>Blog</Link>
              <Link href="/resources/guides" onClick={close}>Guides</Link>
              <Link href="/resources/insights" onClick={close}>Insights</Link>
              <Link href="/resources/glossary" onClick={close}>Glossary</Link>
            </div>
          </details>
          <Link href="/about" onClick={close}>About</Link>
          <Link href="/pricing" onClick={close}>Pricing</Link>
          <Link href="/contact" className="mobile-expert-link" onClick={close}>Ask an expert</Link>
        </nav>
        <div className="mobile-drawer-footer">
          <p>One connected intelligence.</p>
          <Link href="/book-demo" className="button" onClick={close}>Book a demo</Link>
        </div>
      </aside>
    </>
  );
}
