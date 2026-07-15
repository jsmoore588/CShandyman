"use client";

import { useId, useState } from "react";
import type { FaqEntry } from "@/lib/business";

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 flex-shrink-0 text-steel transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function FaqItem({ faq }: { faq: FaqEntry }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="border-b border-line py-4">
      <button
        type="button"
        className="flex min-h-11 w-full items-center justify-between gap-4 text-left"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="font-semibold text-ink">{faq.q}</span>
        <ChevronIcon open={open} />
      </button>
      {open && (
        <p id={id} className="mt-3 max-w-2xl text-[15px] leading-relaxed text-steel">
          {faq.a}
        </p>
      )}
    </div>
  );
}

export default function FaqAccordion({ items }: { items: FaqEntry[] }) {
  return (
    <div>
      {items.map((faq, i) => (
        <FaqItem key={i} faq={faq} />
      ))}
    </div>
  );
}
