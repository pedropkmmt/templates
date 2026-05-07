import Link from "next/link";
import { Scissors } from "lucide-react";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-ink text-cream-100 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-brand-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 py-20">
        {/* Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-lg bg-brand-500 flex items-center justify-center">
                <Scissors className="h-4 w-4 text-cream-50" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl font-semibold tracking-tight text-cream-50">
                Classic Cuts
              </span>
            </Link>

            <p className="mt-5 text-cream-100/60 text-sm max-w-xs leading-relaxed">
              Where style meets tradition. A refined grooming experience,
              delivered with craft and care.
            </p>

            {/* Socials */}
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <div className="text-[11px] tracking-[0.2em] uppercase text-cream-100/40 font-medium mb-4">
              Explore
            </div>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="#services"
                  className="text-cream-100/80 hover:text-brand-300 transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-cream-100/80 hover:text-brand-300 transition-colors"
                >
                  Reviews
                </Link>
              </li>
              <li>
                <Link
                  href="#location"
                  className="text-cream-100/80 hover:text-brand-300 transition-colors"
                >
                  Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <div className="text-[11px] tracking-[0.2em] uppercase text-cream-100/40 font-medium mb-4">
              Contact
            </div>
            <ul className="space-y-3 text-sm">
              <li className="text-cream-100/80">123 232 323</li>
              <li>
                <Link
                  href="mailto:hello@classiccuts.co.za"
                  className="text-cream-100/80 hover:text-brand-300 transition-colors"
                >
                  hello@classiccuts.co.za
                </Link>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <div className="text-[11px] tracking-[0.2em] uppercase text-cream-100/40 font-medium mb-4">
              Hours
            </div>
            <ul className="space-y-2 text-sm text-cream-100/80">
              <li className="flex justify-between">
                <span>Mon – Fri</span>
                <span>9:00 – 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 – 18:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-cream-100/40">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 pt-8 border-t border-cream-100/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-cream-100/40">
            © {new Date().getFullYear()} Classic Cuts Barbershop. All rights
            reserved.
          </p>
          <p className="text-xs text-cream-100/40">
            Crafted with care in South Africa.
          </p>
        </div>
      </div>
    </footer>
  );
}
