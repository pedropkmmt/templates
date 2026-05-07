import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  eyebrowIcon?: boolean;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  eyebrowIcon = false,
  title,
  description,
  align = "center",
  className = "",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignment} gap-4 ${className}`}>
      {eyebrow && <Eyebrow icon={eyebrowIcon}>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-4xl md:text-5xl lg:text-[56px] leading-[1.05] tracking-tightish text-ink max-w-2xl">
        {title}
      </h2>
      {description && (
        <p className="text-base md:text-lg text-ink-muted max-w-xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
