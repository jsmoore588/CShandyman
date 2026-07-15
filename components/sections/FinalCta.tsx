import { BUSINESS_CONFIG } from "@/lib/business";
import Button from "@/components/ui/Button";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2C9.5 20 4 14.5 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export default function FinalCta() {
  return (
    <section className="bg-charcoal">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center sm:py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Need help now?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-white/60">
          We come to you — home, work, or the roadside, across {BUSINESS_CONFIG.serviceAreaLabel}.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href={BUSINESS_CONFIG.phoneHref} size="lg" icon={<PhoneIcon />}>
            Call Now
          </Button>
          <Button href="/contact" variant="outline-light" size="lg">
            Request Mobile Service
          </Button>
        </div>
      </div>
    </section>
  );
}
