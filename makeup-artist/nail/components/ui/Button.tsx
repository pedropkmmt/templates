import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  children: ReactNode;
  showArrow?: boolean;
  className?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition-all duration-200";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-500 text-white hover:bg-brand-600 shadow-cta hover:shadow-[0_14px_36px_-10px_rgba(37,99,235,0.7)] hover:-translate-y-0.5",
  secondary:
    "bg-white text-ink border border-surface-border hover:border-ink/30 hover:bg-surface-soft",
  ghost: "text-ink hover:bg-surface-muted",
};

export function Button({
  href,
  onClick,
  variant = "primary",
  children,
  showArrow = false,
  className = "",
}: ButtonProps) {
  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  const classes = `group ${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
