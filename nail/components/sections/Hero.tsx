import Image from "next/image";
import { Button } from "../ui/Button";
import { CheckCircle2 } from "lucide-react";

const trustPoints = [
  "Non-toxic products",
  "Medical-grade sterilization",
  "By appointment only",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=1920&auto=format&fit=crop"
          alt="Close-up of expertly manicured nails with artistic detail"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20"
          aria-hidden
        />
      </div>

      <div className="relative mx-auto flex min-h-[640px] max-w-6xl flex-col justify-center px-5 py-20 sm:px-6 md:min-h-[720px] md:py-28 lg:px-8">
        <div className="flex max-w-xl flex-col gap-8">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Now booking for April & May
          </div>

          <h1 className="font-display text-5xl leading-[1.02] tracking-tightest text-white md:text-6xl lg:text-[76px]">
            Nails &amp;
            <br />
            <span className="accent-italic">Hand Care.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
            Experience the art of the perfect manicure in our serene atelier. We
            define elegance through precision and non-toxic craftsmanship.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button href="#book" showArrow>
              Book appointment
            </Button>
            <Button href="#services" variant="secondary">
              View menu
            </Button>
          </div>

          <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
            {trustPoints.map((point) => (
              <li
                key={point}
                className="inline-flex items-center gap-1.5 text-xs text-white/80"
              >
                <CheckCircle2 className="h-4 w-4 text-brand-400" strokeWidth={2.5} />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* floating review pill  */}
        <div className="absolute bottom-8 right-5 hidden -rotate-2 rounded-full bg-white px-4 py-2 text-xs font-medium text-ink shadow-card md:right-8 md:block">
          ★ 4.9 / 5 · 280+ reviews
        </div>
      </div>
    </section>
  );
}