import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";

interface EyebrowProps {
  children: ReactNode;
  icon?: boolean;
  className?: string;
}

export function Eyebrow({ children, icon = false, className = "" }: EyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-500 ${className}`}
    >
      {icon && <Sparkles className="h-3.5 w-3.5" />}
      <span>{children}</span>
    </div>
  );
}
