import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tight?: boolean;
}

export function Section({ children, className = "", id, tight = false }: SectionProps) {
  return (
    <section
      id={id}
      className={`w-full ${tight ? "py-16 md:py-20" : "py-20 md:py-28"} ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
