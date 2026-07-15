import Link from "next/link";
import { BUSINESS_CONFIG, SERVICES } from "@/lib/business";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 13l5 2v3a2 2 0 0 1-2 2C9.5 20 4 14.5 4 7a2 2 0 0 1 2-3Z" />
    </svg>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const { address } = BUSINESS_CONFIG;

  return (
    <footer className="bg-charcoal pb-24 pt-16 text-white/70 lg:pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold text-white">{BUSINESS_CONFIG.shortName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              Mobile mechanic and roadside assistance serving {BUSINESS_CONFIG.serviceAreaLabel}.
            </p>
            <a href={BUSINESS_CONFIG.phoneHref} className="mt-4 flex items-center gap-2 text-sm font-semibold text-white">
              <PhoneIcon />
              {BUSINESS_CONFIG.phone}
            </a>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Services</h4>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="hover:text-white">
                    {s.shortName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/services" className="font-semibold text-white/90 hover:text-white">
                  All services →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Company</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-white">
                  Reviews
                </Link>
              </li>
              <li>
                <Link href="/service-areas" className="hover:text-white">
                  Service Areas
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/50">Hours</h4>
            <ul className="mt-4 space-y-1 text-sm">
              {BUSINESS_CONFIG.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-white/60">{h.open === "Open 24 hours" ? h.open : `${h.open} – ${h.close}`}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {BUSINESS_CONFIG.name}. {address.street}, {address.city}, {address.state} {address.zip}.
          </p>
          <p>Serving {BUSINESS_CONFIG.serviceAreaLabel}. Availability may vary by location and job type.</p>
        </div>
      </div>
    </footer>
  );
}
