"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Feedback = {
  kind: "success" | "error";
  message: string;
};

export function ContactEnquiryForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT?.trim();

    if (!endpoint) {
      setFeedback({
        kind: "error",
        message: "Enquiry submission is not configured yet. Please email us directly.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const formData = new FormData(form);
    formData.set("source", "contact-page");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        setFeedback({
          kind: "error",
          message: "We couldn't send your enquiry. Please email us directly.",
        });
        return;
      }

      form.reset();
      setFeedback({
        kind: "success",
        message: "Your enquiry has been sent. The EmplyrOS team will follow up soon.",
      });
    } catch {
      setFeedback({
        kind: "error",
        message: "We couldn't reach the enquiry service. Please email us directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="form-grid" onSubmit={submitEnquiry}>
      <label>Full name<input required name="name" autoComplete="name" /></label>
      <label>Work email<input required type="email" name="email" autoComplete="email" /></label>
      <label>Company<input required name="company" autoComplete="organization" /></label>
      <label>Designation<input name="designation" autoComplete="organization-title" /></label>
      <label>
        Company size
        <select name="size" defaultValue="1-50">
          <option value="1-50">1–50 employees</option>
          <option value="51-200">51–200 employees</option>
          <option value="201-1000">201–1000 employees</option>
          <option value="1000+">1000+ employees</option>
        </select>
      </label>
      <label>
        Area of interest
        <select name="interest" defaultValue="Hirenza">
          <option>Hirenza</option>
          <option>People intelligence</option>
          <option>Partnership</option>
          <option>General enquiry</option>
        </select>
      </label>
      <label className="full">Message<textarea name="message" /></label>
      <div className="full">
        <button type="submit" className="button" disabled={isSubmitting}>
          {isSubmitting ? "Sending enquiry…" : "Submit enquiry"}
        </button>
      </div>
      {feedback && (
        <p className={`demo-feedback demo-feedback-${feedback.kind} full`} role={feedback.kind === "error" ? "alert" : "status"}>
          {feedback.message}{" "}
          {feedback.kind === "error" && <a href={`mailto:${site.email}`}>Email {site.email}</a>}
        </p>
      )}
    </form>
  );
}
