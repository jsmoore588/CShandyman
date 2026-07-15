import { BUSINESS_CONFIG, SITE_URL } from "./business";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: BUSINESS_CONFIG.name,
    telephone: BUSINESS_CONFIG.phone,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address.street,
      addressLocality: BUSINESS_CONFIG.address.city,
      addressRegion: BUSINESS_CONFIG.address.state,
      postalCode: BUSINESS_CONFIG.address.zip,
      addressCountry: "US",
    },
    areaServed: BUSINESS_CONFIG.serviceAreaLabel,
    openingHoursSpecification: BUSINESS_CONFIG.hours
      .filter((h) => h.open)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        opens: h.open === "Open 24 hours" ? "00:00" : h.open,
        closes: h.open === "Open 24 hours" ? "23:59" : h.close,
      })),
    aggregateRating: BUSINESS_CONFIG.reviews.count
      ? {
          "@type": "AggregateRating",
          ratingValue: BUSINESS_CONFIG.reviews.rating,
          reviewCount: BUSINESS_CONFIG.reviews.count,
        }
      : undefined,
  };
}

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BUSINESS_CONFIG.name,
    url: SITE_URL,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.phone,
      contactType: "customer service",
      areaServed: BUSINESS_CONFIG.serviceAreaLabel,
    },
    sameAs: [] as string[],
  };
}
