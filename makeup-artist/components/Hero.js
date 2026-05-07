import Image from "next/image";
import { ArrowRight, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-warm">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-2 md:gap-16 md:pb-28">
        {/* Left: copy */}
        <div>
          <h1 className="mt-6 font-display text-6xl leading-[0.95] text-charcoal md:text-7xl">
         Look Your Best
            <br />
            <span className="italic">Feel like</span>
            <br />
            Your Best
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-charcoal/65">
            Bridal, editorial, and special occasion makeup designed around your
            features — soft, photographable, and lasting from first look to
            last dance.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button className="group inline-flex items-center gap-3 bg-charcoal px-8 py-4 text-xs font-medium uppercase tracking-[0.25em] text-warm transition hover:bg-champagne hover:text-charcoal">
              Book Now
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#services"
              className="group inline-flex items-center gap-2 px-2 py-4 text-xs uppercase tracking-[0.25em] text-charcoal underline-offset-4 hover:underline"
            >
              View Services
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right: single clean portrait */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1000&q=80"
            alt="Editorial bridal makeup"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
