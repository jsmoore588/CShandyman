import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG } from "@/lib/business";

export default function NotFound() {
  return (
    <Section className="py-24 text-center sm:py-32">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        We couldn&rsquo;t find that page.
      </h1>
      <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-steel">
        The page you&rsquo;re looking for may have moved. Head back home, or call us directly for help.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href="/">Back to Home</Button>
        <Button href={BUSINESS_CONFIG.phoneHref} variant="outline">
          Call {BUSINESS_CONFIG.phone}
        </Button>
      </div>
    </Section>
  );
}
