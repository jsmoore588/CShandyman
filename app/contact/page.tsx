import type { Metadata } from "next";
import Section, { Eyebrow } from "@/components/ui/Section";
import ContactForm from "@/components/forms/ContactForm";
import Button from "@/components/ui/Button";
import { BUSINESS_CONFIG } from "@/lib/business";
import { getLocalBusinessSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, text, or request mobile mechanic service from ${BUSINESS_CONFIG.name} in ${BUSINESS_CONFIG.serviceAreaLabel}.`,
};

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2C9.5 20 4 14.5 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function ContactPage() {
  const localBusinessSchema = getLocalBusinessSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Section className="border-b border-line pb-12 pt-16 sm:pt-20">
        <Eyebrow>Get Help</Eyebrow>
        <h1 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Stuck, or just need it scheduled? Either way, we&rsquo;re a call away.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-steel">
          For an urgent breakdown, calling is fastest. For everything else, the form below works just as well.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-6 shadow-soft">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <PhoneIcon />
            </div>
            <h2 className="font-semibold text-ink">Call</h2>
            <p className="mt-1 text-sm text-steel">{BUSINESS_CONFIG.phone}</p>
            <Button href={BUSINESS_CONFIG.phoneHref} className="mt-4 w-full">
              Call Now
            </Button>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6 shadow-soft">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
              <MessageIcon />
            </div>
            <h2 className="font-semibold text-ink">Text</h2>
            <p className="mt-1 text-sm text-steel">{BUSINESS_CONFIG.phone}</p>
            <Button href={BUSINESS_CONFIG.smsHref} variant="outline" className="mt-4 w-full">
              Text for a Quote
            </Button>
          </div>
        </div>
      </Section>

      <Section className="border-b border-line">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="mb-5 font-display text-2xl font-bold tracking-tight text-ink">Request Mobile Service</h2>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="mb-3 font-display text-lg font-bold text-ink">Hours</h2>
              <table className="w-full text-sm">
                <tbody>
                  {BUSINESS_CONFIG.hours.map((h) => (
                    <tr key={h.day} className="border-b border-line last:border-none">
                      <td className="py-2 text-steel">{h.day}</td>
                      <td className="py-2 text-right font-medium text-ink">
                        {h.open === "Open 24 hours" ? h.open : `${h.open} – ${h.close}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <h2 className="mb-3 font-display text-lg font-bold text-ink">Location</h2>
              <p className="text-sm leading-relaxed text-steel">
                {BUSINESS_CONFIG.address.street}
                <br />
                {BUSINESS_CONFIG.address.city}, {BUSINESS_CONFIG.address.state} {BUSINESS_CONFIG.address.zip}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-steel">
                Serving {BUSINESS_CONFIG.serviceAreaLabel} — availability depends on job type and location.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-surface p-5 shadow-soft">
              <h2 className="mb-1.5 font-semibold text-ink">What to expect when you call</h2>
              <p className="text-sm leading-relaxed text-steel">
                We&rsquo;ll ask about your vehicle and what it&rsquo;s doing, give you an honest sense of timing,
                and let you know what to expect before we head your way.
              </p>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
