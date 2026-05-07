import { testimonials } from "./testimonials-data";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 md:py-32 bg-cream-100 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid opacity-30" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header — centered, editorial */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-[11px] tracking-[0.25em] uppercase text-brand-500 font-medium mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500 mr-2 align-middle" />
            Words from our guests
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal text-ink leading-[1.05] tracking-tight">
            Legacy of{" "}
            <span className="font-italic italic text-brand-500 accent-underline">
              Satisfaction
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
