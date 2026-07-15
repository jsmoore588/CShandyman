import type { Testimonial } from "@/lib/business";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-7 shadow-soft">
      <blockquote className="flex-1 text-[15px] leading-relaxed text-ink/90">
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>
      <figcaption className="mt-5 border-t border-line pt-4">
        <p className="text-sm font-semibold text-ink">{testimonial.name}</p>
        <p className="text-xs text-steel">
          {testimonial.context}
          {testimonial.isPlaceholder && (
            <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[11px] font-semibold text-accent">
              Placeholder
            </span>
          )}
        </p>
      </figcaption>
    </figure>
  );
}
