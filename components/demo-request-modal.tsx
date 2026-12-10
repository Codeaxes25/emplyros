"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { DemoRequestForm } from "@/components/demo-request-form";
import { DemoVisual } from "@/components/demo-visual";
import { acquireBodyScrollLock } from "@/lib/body-scroll-lock";

const sessionPromptKey = "emplyros-demo-prompted";

function wasPromptedThisSession() {
  try {
    return window.sessionStorage.getItem(sessionPromptKey) === "true";
  } catch (error) {
    console.error("Unable to read the demo prompt session state.", error);
    return false;
  }
}

function markPromptedThisSession() {
  try {
    window.sessionStorage.setItem(sessionPromptKey, "true");
  } catch (error) {
    console.error("Unable to save the demo prompt session state.", error);
  }
}

export function DemoRequestModal() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: number | undefined;
    const showModal = () => {
      markPromptedThisSession();
      setIsOpen(true);
    };

    if (!wasPromptedThisSession()) {
      timer = window.setTimeout(showModal, 10_000);
    }

    function openFromDemoLink(event: MouseEvent) {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) return;

      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== "/book-demo") return;

      event.preventDefault();
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
      showModal();
    }

    document.addEventListener("click", openFromDemoLink, true);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener("click", openFromDemoLink, true);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const releaseScrollLock = acquireBodyScrollLock();
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], textarea:not([disabled])',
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

    document.addEventListener("keydown", handleKeyDown);
    closeRef.current?.focus();

    return () => {
      releaseScrollLock();
      document.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  if (!isOpen) {
    return (
      <div className="demo-modal-layer" aria-hidden="true" inert>
        <div className="demo-modal-placeholder" />
      </div>
    );
  }

  return (
    <div className="demo-modal-layer is-open">
      <div
        className="demo-modal-backdrop"
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
      />
      <section
        className="demo-modal"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
      >
        <DemoVisual />
        <div className="demo-modal-panel">
          <div className="demo-modal-heading">
            <div>
              <p className="eyebrow">Book a demo</p>
              <h2 id="demo-modal-title">Let&apos;s start a conversation.</h2>
              <p>Share a few details and we&apos;ll follow up about a suitable time.</p>
            </div>
            <button
              ref={closeRef}
              type="button"
              className="demo-modal-close"
              aria-label="Close demo request"
              onClick={() => setIsOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          <DemoRequestForm source="demo-modal" />
        </div>
      </section>
    </div>
  );
}
