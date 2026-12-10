"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import Link from "next/link";

type FormFeedback = {
  kind: "success" | "error";
  message: string;
  showContactLink?: boolean;
};

export function DemoRequestForm({ source }: { source: string }) {
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const endpoint = process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT?.trim();

    if (!endpoint) {
      setFeedback({
        kind: "error",
        message: "Demo request submission is not configured yet.",
        showContactLink: true,
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const formData = new FormData(form);
    formData.set("phone", `+91${phone}`);
    formData.set("country", "India");
    formData.set("source", source);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (!response.ok) {
        setFeedback({
          kind: "error",
          message: "We couldn't send your request.",
          showContactLink: true,
        });
        return;
      }

      form.reset();
      setPhone("");
      setFeedback({
        kind: "success",
        message: "Your request has been sent. The EmplyrOS team will follow up to confirm a suitable time.",
      });
    } catch (error) {
      setFeedback({
        kind: "error",
        message: error instanceof Error
          ? "We couldn't reach the request service."
          : "An unexpected error prevented your request from being sent. Please try again.",
        showContactLink: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="demo-form-grid" onSubmit={submitRequest}>
      <label className="demo-field">
        <span>Full name <b>*</b></span>
        <input required name="name" autoComplete="name" placeholder="Your name" />
      </label>
      <label className="demo-field">
        <span>Company name <b>*</b></span>
        <input required name="company" autoComplete="organization" placeholder="Your organisation" />
      </label>
      <label className="demo-field">
        <span>Job role <b>*</b></span>
        <input required name="job_role" autoComplete="organization-title" placeholder="e.g. HR Director" />
      </label>
      <label className="demo-field">
        <span>Employee count <b>*</b></span>
        <select required name="employee_count" defaultValue="">
          <option value="" disabled>Select company size</option>
          <option value="1-50">1–50 employees</option>
          <option value="51-200">51–200 employees</option>
          <option value="201-1000">201–1,000 employees</option>
          <option value="1001+">1,001+ employees</option>
        </select>
      </label>
      <label className="demo-field demo-field-wide">
        <span>Work email <b>*</b></span>
        <input required type="email" name="email" autoComplete="email" placeholder="you@company.com" />
      </label>
      <label className="demo-field demo-field-wide">
        <span>Phone number <b>*</b></span>
        <span className="demo-phone-input">
          <span className="demo-phone-code" aria-label="India country code plus 91">🇮🇳 <b>+91</b></span>
          <input
            required
            type="tel"
            name="phone_display"
            inputMode="numeric"
            autoComplete="tel-national"
            pattern="[6-9][0-9]{9}"
            minLength={10}
            title="Enter a valid 10-digit Indian mobile number beginning with 6, 7, 8, or 9."
            value={phone}
            onChange={(event) => {
              const digits = event.currentTarget.value.replace(/\D/g, "");
              const nationalNumber = digits.length > 10 && digits.startsWith("91")
                ? digits.slice(2)
                : digits;
              setPhone(nationalNumber.slice(0, 10));
            }}
            placeholder="10-digit mobile number"
          />
        </span>
      </label>
      <label className="demo-field demo-field-wide">
        <span>Preferred meeting time (IST) <b>*</b></span>
        <select required name="meeting_slot" defaultValue="">
          <option value="" disabled>Choose a time slot</option>
          <option value="10:00-12:00">10:00 AM–12:00 PM</option>
          <option value="12:00-14:00">12:00–2:00 PM</option>
          <option value="14:00-16:00">2:00–4:00 PM</option>
          <option value="16:00-18:00">4:00–6:00 PM</option>
        </select>
      </label>
      <div className="demo-submit-row demo-field-wide">
        <button className="button demo-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? <>Sending request <LoaderCircle size={16} className="demo-spinner" /></> : <>Request a demo <ArrowRight size={16} /></>}
        </button>
        <p>Submitting this form is an enquiry, not a confirmed meeting.</p>
      </div>
      {feedback && (
        <p className={`demo-feedback demo-feedback-${feedback.kind} demo-field-wide`} role={feedback.kind === "error" ? "alert" : "status"}>
          {feedback.message}
          {feedback.showContactLink && <> <Link href="/contact">Contact the EmplyrOS team</Link>.</>}
        </p>
      )}
    </form>
  );
}
