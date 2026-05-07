import Link from "next/link";
import { Flower2, ArrowRight } from "lucide-react";

export function BridalPackageCard() {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-brand-600 p-7 text-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:bg-brand-700">
      {/* Decorative ring */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute -bottom-24 -right-8 h-64 w-64 rounded-full border border-white/10" />

      <div className="relative flex flex-col gap-4">
        <Flower2 className="h-6 w-6 text-white/80" strokeWidth={1.5} />
        <h3 className="font-display text-4xl leading-tight tracking-tightish">
          Bridal Packages
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-white/80">
          Complete hand and foot care designed for your special day. Personalized
          consultations included, with a trial session before the event.
        </p>
      </div>

      <div className="relative mt-8 flex items-end justify-between">
        <div>
          <div className="text-xs uppercase tracking-widest text-white/60">
            Starting at
          </div>
          <div className="font-display text-4xl">R1 200</div>
        </div>
        <Link
          href="#book"
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-medium text-ink transition-all hover:bg-white/90"
        >
          Book consultation
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
