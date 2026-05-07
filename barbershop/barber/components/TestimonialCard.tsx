import { Star } from "lucide-react";
import type { Testimonial } from "./testimonials-data";

export default function TestimonialCard({
  testimonial,
}: {
  testimonial: Testimonial;
}) {
  return (
    <article className="bg-cream-50 rounded-2xl border border-brand-100 card-shadow p-7 flex flex-col h-full">
      {/* Stars */}
      <div className="flex items-center gap-0.5 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="h-4 w-4 fill-brand-300 text-brand-300"
            strokeWidth={0}
          />
        ))}
      </div>

      {/* Quote */}
      <p className="text-ink-soft leading-relaxed text-[15px] flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6 pt-6 border-t border-brand-100">
        <div className="h-10 w-10 rounded-full bg-brand-100 flex items-center justify-center font-display text-brand-600 text-sm">
          {testimonial.initial}
        </div>
        <div>
          <div className="font-display text-ink font-medium">
            {testimonial.name}
          </div>
          <div className="text-xs text-ink-muted mt-0.5">{testimonial.role}</div>
        </div>
      </div>
    </article>
  );
}
