import type { Metadata } from "next";
import Section, { Eyebrow } from "@/components/ui/Section";
import ServiceCard from "@/components/ui/ServiceCard";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG, SERVICES, SERVICE_GROUP_LABELS, type ServiceGroup } from "@/lib/business";

export const metadata: Metadata = {
  title: "Mobile Mechanic Services in Mobile, AL",
  description: `Diagnostics, batteries, starters, alternators, brakes, suspension, cooling system repair, and emergency roadside assistance — on-site in ${BUSINESS_CONFIG.serviceAreaLabel}.`,
};

const GROUP_ORDER: ServiceGroup[] = ["emergency", "diagnostic", "electrical", "brakes-suspension", "cooling"];

export default function ServicesPage() {
  return (
    <>
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>What We Handle</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Mobile mechanic services in Mobile, AL.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
          On-site diagnostics and repair for the issues that most often leave drivers stuck. If you&rsquo;re not
          sure what you need, call us and describe what&rsquo;s happening — we&rsquo;ll point you in the right direction.
        </p>
        <div className="mt-8">
          <Button href={BUSINESS_CONFIG.phoneHref}>Call {BUSINESS_CONFIG.phone}</Button>
        </div>
      </Section>

      {GROUP_ORDER.map((group) => {
        const groupServices = SERVICES.filter((s) => s.group === group);
        if (groupServices.length === 0) return null;
        return (
          <Section key={group} className="border-b border-line last:border-none">
            <h2 className="mb-8 font-display text-2xl font-bold tracking-tight text-ink">
              {SERVICE_GROUP_LABELS[group]}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {groupServices.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </Section>
        );
      })}
    </>
  );
}
