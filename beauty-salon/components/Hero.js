import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden">
      {/* Background image */}
      <div className="relative h-[520px] w-full md:h-[600px]">
        <Image
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1800&q=80"
          alt="Beauty salon interior"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-rose/70 via-rose/50 to-cream/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-wine/20 via-transparent to-wine/20" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="mx-auto w-full max-w-4xl px-6 text-center">
          <p className="font-display text-sm uppercase tracking-[0.4em] text-black">
            Beauty Salon
          </p>
          <h1 className="mt-4 font-display text-5xl font-semibold leading-tight text-black md:text-7xl">
            Where Beauty
            <br />
            <em className="font-light italic">Meets Care</em>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-black md:text-base">
            Discover a curated menu of hair, skin and SPA treatments crafted to
            help you look — and feel — your absolute best.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button className="group inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-medium uppercase tracking-[0.2em] text-white shadow-lg transition hover:bg-wine/90">
              Book Now
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href="#services"
              className="hidden text-sm uppercase tracking-[0.2em] text-black underline-offset-4 hover:underline md:inline"
            >
              View Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
