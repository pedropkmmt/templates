import Link from "next/link";
import { Instagram, Mail, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-charcoal py-20 text-warm">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <h3 className="font-display text-4xl">Name</h3>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-warm/60">
              A makeup artist available for bridal,
              editorial, and special occasion bookings.
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-champagne">
              Studio
            </p>
            <p className="mt-4 text-sm leading-relaxed text-warm/70">
              1456 Melrose Ave, Suite 12
              <br />
            Location
              <br />
              Tuesday — Saturday, by appointment
            </p>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-champagne">
              Inquiries
            </p>
            <a
              href="mailto:hello@inquire.com"
              className="group mt-4 inline-flex items-center gap-2 font-display text-2xl"
            >
              hello@inquire.com
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-6 flex gap-4">
              <Link
                href="#"
                aria-label="Instagram"
                className="text-warm/70 hover:text-champagne"
              >
                <Instagram className="h-5 w-5" strokeWidth={1.25} />
              </Link>
              <Link
                href="#"
                aria-label="Email"
                className="text-warm/70 hover:text-champagne"
              >
                <Mail className="h-5 w-5" strokeWidth={1.25} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-warm/10 pt-8 text-[11px] uppercase tracking-[0.25em] text-warm/40 md:flex-row">
          <span>© {new Date().getFullYear()} Name</span>
          <span>Designed with care</span>
        </div>
      </div>
    </footer>
  );
}
