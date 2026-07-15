import { BUSINESS_CONFIG, REVIEW_THEMES } from "@/lib/business";

export default function ReviewSummaryBand() {
  const { reviews } = BUSINESS_CONFIG;

  return (
    <div className="rounded-2xl border border-line bg-surface p-8 shadow-soft sm:p-10">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-4xl font-bold text-ink">{reviews.rating}★</p>
          <p className="mt-1 text-sm text-steel">
            Based on {reviews.count}+ customer reviews ({reviews.source})
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {REVIEW_THEMES.map((theme) => (
            <span
              key={theme}
              className="rounded-full bg-accent-soft px-3 py-1.5 text-xs font-semibold text-accent"
            >
              {theme}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
