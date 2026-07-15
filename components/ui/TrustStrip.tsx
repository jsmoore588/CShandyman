import { BUSINESS_CONFIG } from "@/lib/business";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-4 w-4 ${filled ? "fill-accent" : "fill-line"}`}
      aria-hidden="true"
    >
      <path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.79L10 14.77l-5.2 2.74.99-5.79-4.21-4.1 5.82-.85L10 1.5z" />
    </svg>
  );
}

export default function TrustStrip({ light = false }: { light?: boolean }) {
  const { reviews, serviceAreaLabel, acceptsCards, hours } = BUSINESS_CONFIG;
  const roundedRating = Math.round(reviews.rating);
  const textColor = light ? "text-white/85" : "text-steel";
  const dividerColor = light ? "border-white/15" : "border-line";

  const chips: React.ReactNode[] = [];

  if (reviews.count > 0) {
    chips.push(
      <span key="rating" className="flex items-center gap-1.5">
        <span className="flex items-center gap-0.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} filled={i < roundedRating} />
          ))}
        </span>
        <span>
          {reviews.rating} ({reviews.count}+ reviews)
        </span>
      </span>
    );
  }
  chips.push(<span key="mobile">Comes to you — home, work, or roadside</span>);
  if (hours.some((h) => h.open === "Open 24 hours")) {
    chips.push(<span key="hours">Open 24 hours, most days</span>);
  }
  if (acceptsCards) {
    chips.push(<span key="cards">Cards accepted</span>);
  }
  chips.push(<span key="area">Serving {serviceAreaLabel}</span>);

  return (
    <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium ${textColor}`} aria-label="Trust indicators">
      {chips.map((chip, i) => (
        <span key={i} className={i > 0 ? `border-l pl-6 ${dividerColor}` : ""}>
          {chip}
        </span>
      ))}
    </div>
  );
}
