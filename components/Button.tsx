import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-on-dark" | "ghost";
type Size = "base" | "sm";

const base =
  "inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: "bg-brand-accent text-white hover:bg-brand-accent/90",
  outline: "bg-transparent text-text-primary border border-border hover:bg-surface",
  "outline-on-dark": "bg-transparent text-white border border-white/30 hover:bg-white/10",
  ghost: "bg-transparent text-text-primary hover:bg-surface",
};

const sizes: Record<Size, string> = {
  base: "px-6 py-3.5 text-base",
  sm: "px-4 py-2 text-sm",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
};

export function Button({ href, external, variant = "primary", size = "base", className = "", children }: ButtonAsLink) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
