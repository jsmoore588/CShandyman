import type { ServiceArea } from "@/lib/business";

export default function AreaChip({ area }: { area: ServiceArea }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-5 py-4 shadow-soft">
      <p className="font-semibold text-ink">{area.name}</p>
      <p className="mt-0.5 text-xs text-steel">{area.note}</p>
    </div>
  );
}
