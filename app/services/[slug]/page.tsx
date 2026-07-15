import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Section, { Eyebrow } from "@/components/ui/Section";
import ServiceCard from "@/components/ui/ServiceCard";
import FaqAccordion from "@/components/ui/FaqAccordion";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG, SERVICES, SERVICE_GROUP_LABELS } from "@/lib/business";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.name} in Mobile, AL`,
    description: service.tagline,
  };
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = service.related.map((r) => SERVICES.find((s) => s.slug === r)).filter(Boolean);

  return (
    <>
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>{SERVICE_GROUP_LABELS[service.group]}</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          {service.name}
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">{service.intro}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/contact">Request Mobile Service</Button>
          <Button href={BUSINESS_CONFIG.phoneHref} variant="outline">
            Call {BUSINESS_CONFIG.phone}
          </Button>
        </div>
      </Section>

      <Section className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-ink">Signs to Look For</h2>
            <ul className="space-y-3">
              {service.symptoms.map((s, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-steel">
                  <CheckIcon />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-ink">What&rsquo;s Included</h2>
            <ul className="space-y-3">
              {service.whatsIncluded.map((s, i) => (
                <li key={i} className="flex gap-2.5 text-[15px] leading-relaxed text-steel">
                  <CheckIcon />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-ink">Why Mobile Service</h2>
            <p className="text-[15px] leading-relaxed text-steel">{service.whyMobile}</p>
          </div>
        </div>
      </Section>

      <Section className="border-b border-line">
        <h2 className="mb-6 font-display text-2xl font-bold tracking-tight text-ink">Common Questions</h2>
        <div className="max-w-2xl">
          <FaqAccordion items={service.faqs} />
        </div>
      </Section>

      {related.length > 0 && (
        <Section className="border-b border-line">
          <h2 className="mb-8 font-display text-2xl font-bold tracking-tight text-ink">Related Services</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => s && <ServiceCard key={s.slug} service={s} />)}
          </div>
        </Section>
      )}

      <section className="bg-charcoal">
        <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to get this fixed?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/60">
            Get a straight answer and a repair that comes to you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button href="/contact" size="lg">
              Request Mobile Service
            </Button>
            <Button href={BUSINESS_CONFIG.phoneHref} variant="outline-light" size="lg">
              Call {BUSINESS_CONFIG.phone}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
