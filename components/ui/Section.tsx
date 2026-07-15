import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark" | "graphite";
  id?: string;
}

const toneClasses: Record<NonNullable<SectionProps["tone"]>, string> = {
  light: "bg-offwhite text-ink",
  dark: "bg-charcoal text-white",
  graphite: "bg-graphite text-white",
};

export default function Section({ children, className = "", tone = "light", id }: SectionProps) {
  return (
    <section id={id} className={toneClasses[tone]}>
      <div className={`mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:py-24 ${className}`}>{children}</div>
    </section>
  );
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <p
      className={`mb-3 text-xs font-semibold uppercase tracking-[0.14em] ${
        light ? "text-white/60" : "text-accent"
      }`}
    >
      {children}
    </p>
  );
}
