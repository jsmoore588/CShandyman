import Section, { Eyebrow } from "@/components/ui/Section";

const POINTS = [
  "We come to you — home, work, or the roadside",
  "Fast, honest response with clear communication throughout",
  "Skilled diagnostics before any repair begins",
  "Straightforward pricing with no surprise add-ons",
];

export default function ValueProposition() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <Eyebrow>The D&amp;T Difference</Eyebrow>
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Professional repair, without the shop visit.
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-steel">
            You shouldn&rsquo;t have to lose half a day arranging a tow and waiting in a lobby. We bring the
            tools, the diagnostics, and the experience to wherever your vehicle is.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {POINTS.map((point) => (
            <li
              key={point}
              className="rounded-xl border border-line bg-surface p-5 text-sm font-medium leading-relaxed text-ink shadow-soft"
            >
              {point}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
