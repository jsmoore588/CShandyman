import Section, { Eyebrow } from "@/components/ui/Section";
import TestimonialCard from "@/components/ui/TestimonialCard";
import ReviewSummaryBand from "@/components/ui/ReviewSummaryBand";
import Button from "@/components/ui/Button";
import { TESTIMONIALS } from "@/lib/business";

export default function Testimonials() {
  return (
    <Section tone="light" className="border-t border-line">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>What Customers Say</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Trusted across Mobile, Alabama.
          </h2>
        </div>
        <Button href="/reviews" variant="outline">
          Read All Reviews
        </Button>
      </div>
      <div className="mb-8">
        <ReviewSummaryBand />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <TestimonialCard key={i} testimonial={t} />
        ))}
      </div>
    </Section>
  );
}
