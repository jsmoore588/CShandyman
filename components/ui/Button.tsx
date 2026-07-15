import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-light" | "ghost";
type Size = "md" | "lg";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  ariaLabel?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-white hover:bg-accent-dark shadow-soft",
  outline:
    "border border-ink/15 text-ink hover:border-accent hover:text-accent bg-transparent",
  "outline-light":
    "border border-white/30 text-white hover:bg-white/10 bg-transparent",
  ghost: "text-accent hover:text-accent-dark bg-transparent",
};

const sizeClasses: Record<Size, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export default function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-colors duration-200 min-h-11";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const isExternalProtocol = /^(tel:|sms:|mailto:)/.test(href);
  const isInternal = href.startsWith("/") || href.startsWith("#");

  if (isInternal) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {icon}
        {children}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      aria-label={ariaLabel}
      {...(isExternalProtocol ? {} : { target: "_blank", rel: "noopener noreferrer" })}
    >
      {icon}
      {children}
    </a>
  );
}
