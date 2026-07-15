import Section, { Eyebrow } from "@/components/ui/Section";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { SERVICES } from "@/lib/business";

export default function ServicesGrid() {
  const featured = SERVICES.slice(0, 6);

  return (
    <Section tone="light" className="border-t border-line">
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>What We Handle</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            The repairs that get you back on the road.
          </h2>
        </div>
        <Button href="/services" variant="outline">
          See All Services
        </Button>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </Section>
  );
}
