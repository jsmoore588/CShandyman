import { BUSINESS_CONFIG } from "@/lib/business";
import Button from "@/components/ui/Button";
import TrustStrip from "@/components/ui/TrustStrip";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2C9.5 20 4 14.5 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="border-b border-line bg-gradient-to-b from-white to-offwhite">
      <div className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold text-steel">
            Mobile Mechanic &amp; Roadside Assistance · {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state}
          </p>
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Expert mobile repair, right where you are.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-steel">
            D&amp;T brings professional diagnostics and repair to your driveway, workplace, or the roadside —
            so a breakdown doesn&rsquo;t have to derail your day.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={BUSINESS_CONFIG.phoneHref} size="lg" icon={<PhoneIcon />}>
              Call Now
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Request Mobile Service
            </Button>
          </div>
          <div className="mt-10">
            <TrustStrip />
          </div>
        </div>
      </div>
    </section>
  );
}
