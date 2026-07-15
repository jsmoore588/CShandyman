"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS_CONFIG } from "@/lib/business";
import Button from "@/components/ui/Button";

interface FormValues {
  name: string;
  phone: string;
  email: string;
  vehicle: string;
  issue: string;
  location: string;
  timing: string;
}

const initialValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  vehicle: "",
  issue: "",
  location: "",
  timing: "",
};

function validate(values: FormValues) {
  const errors: Partial<Record<keyof FormValues, string>> = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (!/^[0-9()+\-.\s]{7,20}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.issue.trim()) errors.issue = "Let us know what's going on with your vehicle.";
  if (!values.location.trim()) errors.location = "Let us know where your vehicle is located.";
  return errors;
}

export default function ContactForm({ compact = false }: { compact?: boolean }) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function update<K extends keyof FormValues>(field: K, value: FormValues[K]) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError("");
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      const firstField = document.getElementById(`field-${Object.keys(errs)[0]}`);
      firstField?.focus();
      return;
    }
    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      setSubmitError("You appear to be offline. Please check your connection and try again, or call us directly.");
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmitted(false);
    setSubmitError("");
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/20 bg-accent-soft p-8 text-center" role="status">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-bold text-ink">Thanks, {values.name.split(" ")[0] || "there"}.</h3>
        <p className="mt-2 text-sm text-steel">
          Your request is in — we&rsquo;ll reach out shortly. Need help right now?
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href={BUSINESS_CONFIG.phoneHref}>Call {BUSINESS_CONFIG.phone}</Button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex h-11 items-center justify-center rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Submit another request
          </button>
        </div>
      </div>
    );
  }

  const fieldClass = (field: keyof FormValues) =>
    `w-full rounded-lg border px-4 py-3 text-[15px] text-ink placeholder:text-steel/50 focus:border-accent focus:outline-none ${
      errors[field] ? "border-red-400" : "border-line"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-line bg-surface p-6 shadow-soft sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name" className="mb-1.5 block text-sm font-semibold text-ink">
            Name *
          </label>
          <input
            id="field-name"
            type="text"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            className={fieldClass("name")}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errors.name && <p id="error-name" className="mt-1 text-xs font-medium text-red-500" role="alert">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="field-phone" className="mb-1.5 block text-sm font-semibold text-ink">
            Phone *
          </label>
          <input
            id="field-phone"
            type="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldClass("phone")}
            placeholder="(251) 555-0100"
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {errors.phone && <p id="error-phone" className="mt-1 text-xs font-medium text-red-500" role="alert">{errors.phone}</p>}
        </div>

        {!compact && (
          <div>
            <label htmlFor="field-email" className="mb-1.5 block text-sm font-semibold text-ink">
              Email <span className="font-normal text-steel">(optional)</span>
            </label>
            <input
              id="field-email"
              type="email"
              value={values.email}
              onChange={(e) => update("email", e.target.value)}
              className={fieldClass("email")}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "error-email" : undefined}
            />
            {errors.email && <p id="error-email" className="mt-1 text-xs font-medium text-red-500" role="alert">{errors.email}</p>}
          </div>
        )}

        {!compact && (
          <div>
            <label htmlFor="field-vehicle" className="mb-1.5 block text-sm font-semibold text-ink">
              Vehicle year/make/model <span className="font-normal text-steel">(optional)</span>
            </label>
            <input
              id="field-vehicle"
              type="text"
              value={values.vehicle}
              onChange={(e) => update("vehicle", e.target.value)}
              className={fieldClass("vehicle")}
              placeholder="e.g. 2016 Honda Accord"
            />
          </div>
        )}

        <div>
          <label htmlFor="field-location" className="mb-1.5 block text-sm font-semibold text-ink">
            Where&rsquo;s the vehicle? *
          </label>
          <input
            id="field-location"
            type="text"
            value={values.location}
            onChange={(e) => update("location", e.target.value)}
            className={fieldClass("location")}
            placeholder="Home, work, or roadside location"
            aria-invalid={!!errors.location}
            aria-describedby={errors.location ? "error-location" : undefined}
          />
          {errors.location && <p id="error-location" className="mt-1 text-xs font-medium text-red-500" role="alert">{errors.location}</p>}
        </div>

        {!compact && (
          <div>
            <label htmlFor="field-timing" className="mb-1.5 block text-sm font-semibold text-ink">
              Preferred timing <span className="font-normal text-steel">(optional)</span>
            </label>
            <input
              id="field-timing"
              type="text"
              value={values.timing}
              onChange={(e) => update("timing", e.target.value)}
              className={fieldClass("timing")}
              placeholder="e.g. ASAP, this evening, tomorrow morning"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="field-issue" className="mb-1.5 block text-sm font-semibold text-ink">
            What&rsquo;s going on? *
          </label>
          <textarea
            id="field-issue"
            rows={4}
            value={values.issue}
            onChange={(e) => update("issue", e.target.value)}
            className={fieldClass("issue")}
            aria-invalid={!!errors.issue}
            aria-describedby={errors.issue ? "error-issue" : undefined}
          />
          {errors.issue && <p id="error-issue" className="mt-1 text-xs font-medium text-red-500" role="alert">{errors.issue}</p>}
        </div>
      </div>

      {submitError && (
        <p className="mt-4 text-sm font-medium text-red-500" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        aria-busy={isSubmitting}
        className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-accent text-sm font-semibold text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
      >
        {isSubmitting ? "Sending…" : "Request Mobile Service"}
      </button>
      <p className="mt-3 text-xs text-steel">
        Demo: submissions display a confirmation only; connect to email/CRM before launch.
      </p>
    </form>
  );
}
