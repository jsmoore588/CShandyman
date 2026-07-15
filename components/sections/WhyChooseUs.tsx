import Section, { Eyebrow } from "@/components/ui/Section";
import { WHY_CHOOSE_US } from "@/lib/business";

export default function WhyChooseUs() {
  return (
    <Section className="border-t border-line">
      <div className="mb-12 max-w-xl">
        <Eyebrow>Why Customers Choose D&amp;T</Eyebrow>
        <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Built around convenience and trust.
        </h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE_US.map((item) => (
          <div key={item.title} className="rounded-2xl border border-line bg-surface p-6 shadow-soft">
            <h3 className="mb-2 font-semibold text-ink">{item.title}</h3>
            <p className="text-sm leading-relaxed text-steel">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
