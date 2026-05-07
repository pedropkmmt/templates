import { Star } from "lucide-react";

export interface TestimonialData {
  rating: number;
  quote: string;
  name: string;
  title: string;
  initial: string;
}

export function TestimonialCard({ data }: { data: TestimonialData }) {
  return (
    <article className="flex h-full flex-col gap-5 rounded-2xl border border-surface-border bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200">
      <div className="flex gap-0.5">
        {Array.from({ length: data.rating }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-brand-500 text-brand-500"
            strokeWidth={0}
          />
        ))}
      </div>

      <p className="flex-1 text-sm leading-relaxed text-ink-soft">
        &ldquo;{data.quote}&rdquo;
      </p>

      <div className="flex items-center gap-3 border-t border-surface-border pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50">
          <span className="font-display text-lg text-brand-600">
            {data.initial}
          </span>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink">{data.name}</div>
          <div className="text-xs text-ink-subtle">{data.title}</div>
        </div>
      </div>
    </article>
  );
}
