import Section, { Eyebrow } from "@/components/ui/Section";
import { HOW_IT_WORKS } from "@/lib/business";

export default function HowItWorks() {
  return (
    <Section tone="graphite">
      <div className="mb-12 max-w-xl">
        <Eyebrow light>How It Works</Eyebrow>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Simple, from the first call to the last bolt.
        </h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {HOW_IT_WORKS.map((item) => (
          <div key={item.step}>
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent font-display text-sm font-bold text-white">
              {item.step}
            </div>
            <h3 className="mb-1.5 font-semibold text-white">{item.title}</h3>
            <p className="text-sm leading-relaxed text-white/60">{item.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
