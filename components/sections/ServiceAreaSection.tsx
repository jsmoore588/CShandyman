import Section, { Eyebrow } from "@/components/ui/Section";
import AreaChip from "@/components/ui/AreaChip";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG, SERVICE_AREAS } from "@/lib/business";

export default function ServiceAreaSection() {
  return (
    <Section className="border-t border-line">
      <div className="mb-10 max-w-xl">
        <Eyebrow>Where We Work</Eyebrow>
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Based in Mobile. Ready to come to you.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-steel">
          We&rsquo;re based in {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state}, and regularly serve
          the surrounding area. Give us a call and we&rsquo;ll confirm availability for your exact location.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {SERVICE_AREAS.map((area) => (
          <AreaChip key={area.name} area={area} />
        ))}
      </div>
      <div className="mt-8">
        <Button href={BUSINESS_CONFIG.phoneHref}>Confirm Availability</Button>
      </div>
    </Section>
  );
}
