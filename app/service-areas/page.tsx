import type { Metadata } from "next";
import Section, { Eyebrow } from "@/components/ui/Section";
import AreaChip from "@/components/ui/AreaChip";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG, SERVICE_AREAS } from "@/lib/business";

export const metadata: Metadata = {
  title: "Service Areas",
  description: `${BUSINESS_CONFIG.name} serves ${BUSINESS_CONFIG.serviceAreaLabel}. Call to confirm availability for your location.`,
};

export default function ServiceAreasPage() {
  return (
    <>
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>Service Areas</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Based in Mobile. Serving the surrounding area.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
          We&rsquo;re a home-based mobile mechanic operating out of {BUSINESS_CONFIG.address.city},{" "}
          {BUSINESS_CONFIG.address.state}. Availability outside our core area depends on the job and your exact
          location — the fastest way to know for sure is a quick phone call.
        </p>
        <div className="mt-8">
          <Button href={BUSINESS_CONFIG.phoneHref}>Confirm Availability</Button>
        </div>
      </Section>

      <Section>
        <h2 className="mb-8 font-display text-2xl font-bold tracking-tight text-ink">Areas We Commonly Serve</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {SERVICE_AREAS.map((area) => (
            <AreaChip key={area.name} area={area} />
          ))}
        </div>
        <p className="mt-8 max-w-xl text-sm leading-relaxed text-steel">
          Don&rsquo;t see your area listed? Call us anyway — we regularly evaluate requests outside our core
          coverage based on distance and scheduling.
        </p>
      </Section>
    </>
  );
}
