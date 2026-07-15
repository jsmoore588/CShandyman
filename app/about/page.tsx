import type { Metadata } from "next";
import Section, { Eyebrow } from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${BUSINESS_CONFIG.name}, a mobile mechanic and roadside assistance company serving ${BUSINESS_CONFIG.serviceAreaLabel}.`,
};

export default function AboutPage() {
  return (
    <>
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>About Us</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          A mobile mechanic built around your time, not a shop&rsquo;s.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
          D&amp;T Mobile Mechanic &amp; Roadside Assistance was built on a simple idea: the repair should come to
          the vehicle, not the other way around. We handle diagnostics and common repairs on-site, at your home,
          your workplace, or wherever your vehicle happens to be.
        </p>
      </Section>

      <Section className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink">What to Expect</h2>
            <p className="text-[15px] leading-relaxed text-steel">
              A straightforward call to understand what&rsquo;s going on with your vehicle, an honest read on the
              problem once we&rsquo;re on-site, and clear communication about what a repair takes before we start.
              No pressure, no surprise line items.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink">Why Mobile Service</h2>
            <p className="text-[15px] leading-relaxed text-steel">
              Not every repair needs a shop. A lot of the most common breakdown causes — batteries, starters,
              alternators, brakes — can be diagnosed and fixed wherever the vehicle already is. That means less
              time arranging a tow, and less time away from your day.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink">Local Commitment</h2>
            <p className="text-[15px] leading-relaxed text-steel">
              We&rsquo;re based in {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state}, and serve the
              surrounding community. This is where we live and work, which is part of why we take the job
              seriously.
            </p>
          </div>
          <div>
            <h2 className="mb-3 font-display text-2xl font-bold tracking-tight text-ink">Getting in Touch</h2>
            <p className="text-[15px] leading-relaxed text-steel">
              Whether you&rsquo;re stranded right now or just want to schedule a repair for later this week, the
              fastest path is a phone call or a quick service request.
            </p>
            <div className="mt-5">
              <Button href="/contact">Request Mobile Service</Button>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
