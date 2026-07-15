import type { Metadata } from "next";
import Section, { Eyebrow } from "@/components/ui/Section";
import ReviewSummaryBand from "@/components/ui/ReviewSummaryBand";
import TestimonialCard from "@/components/ui/TestimonialCard";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG, TESTIMONIALS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Reviews",
  description: `Customer reviews for ${BUSINESS_CONFIG.name}, a mobile mechanic serving ${BUSINESS_CONFIG.serviceAreaLabel}.`,
};

export default function ReviewsPage() {
  return (
    <>
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>Reviews</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          What customers say about D&amp;T.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
          The reviews below are placeholder examples pending real customer quotes. The rating and review count
          reflect a public listing snapshot and should be verified before launch.
        </p>
      </Section>

      <Section className="border-b border-line">
        <ReviewSummaryBand />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={i} testimonial={t} />
          ))}
        </div>
      </Section>

      <Section>
        <div className="rounded-2xl border border-line bg-surface p-8 text-center shadow-soft sm:p-10">
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink">
            Been a customer? We&rsquo;d love to hear from you.
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-steel">
            We don&rsquo;t fabricate reviews — every quote on this page will be replaced with a real one as
            customers share their experience.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button href={BUSINESS_CONFIG.phoneHref}>Call {BUSINESS_CONFIG.phone}</Button>
            <Button href="/contact" variant="outline">
              Request Mobile Service
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
