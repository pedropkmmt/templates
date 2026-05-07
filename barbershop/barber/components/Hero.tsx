import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative h-[640px] md:h-[720px] w-full overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center "
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=2400&auto=format&fit=crop')",
        }}
      />

      <div className="absolute inset-0 bg-cream-50/85" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50/40 via-brand-100/30 to-cream-50" />

      {/* Content */}
      <div className="relative z-10 h-full flex text-white items-center justify-center">
        <div className="text-center max-w-3xl px-6 fade-up">
          <p className="text-xs tracking-[0.25em] uppercase text-brand-700 font-medium mb-6">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500 mr-2 align-middle" />
            Est. a craft worth keeping
          </p>

          <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] leading-[0.95] font-normal text-ink tracking-tight">
            Classic Cuts
            <span className="block font-italic italic text-brand-600 mt-1">
              Barbershop
            </span>
          </h1>

          <p className="mt-8 font-bold text-ink-soft text-base md:text-lg max-w-md mx-auto">
            Where style meets tradition — precision grooming in a refined,
            unhurried setting.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="#services"
              className="group inline-flex items-center gap-2.5 rounded-full bg-brand-500 px-7 py-3.5 text-sm font-medium text-cream-50 shadow-lg shadow-brand-500/20 hover:bg-brand-600 transition-all"
            >
              Book appointment
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-cream-50/90 backdrop-blur px-6 py-3.5 text-sm font-medium text-ink hover:bg-cream-50 transition-all"
            >
              View services
            </Link>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-cream-50" />
    </section>
  );
}