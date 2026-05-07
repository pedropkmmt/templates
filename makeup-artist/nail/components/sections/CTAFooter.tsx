import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "../ui/Button";

export function CTAFooter() {
  return (
    <footer id="book" className="relative overflow-hidden bg-ink text-black">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.06]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* CTA  */}
        <div className="flex flex-col items-center gap-8 py-20 text-center md:py-28">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-black backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Appointments fill quickly — book ahead
          </div>

          <h2 className="max-w-3xl font-display text-5xl leading-[1.02] tracking-tightest md:text-6xl lg:text-[72px]">
            Elevate your <span className="accent-italic">presence.</span>
          </h2>

          <p className="max-w-lg text-base leading-relaxed">
            Join us for a session of unparalleled care. Our appointment diary
            fills quickly — we recommend booking in advance.
          </p>

          <Button href="#book" showArrow className="mt-2 bg-blue-600">
            Secure your appointment
          </Button>
        </div>

        {/* Footer bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-white/10 py-8 md:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500">
              <Zap className="h-4 w-4 fill-white text-white" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl tracking-tightish">
              Nail Atelier
            </span>
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm ">
            <Link href="#services" className="hover:text-white">
              Services
            </Link>
            <Link href="#philosophy" className="hover:text-white">
              Philosophy
            </Link>
            <Link href="#reviews" className="hover:text-white">
              Reviews
            </Link>
            <Link href="#location" className="hover:text-white">
              Location
            </Link>
          </nav>

          <div className="text-xs ">
            © {new Date().getFullYear()} The Nail Atelier
          </div>
        </div>
      </div>
    </footer>
  );
}
