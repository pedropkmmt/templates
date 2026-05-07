"use client";

import { useState } from "react";
import Link from "next/link";
import { Scissors } from "lucide-react";
import BookingModal from "./bookingmodal/Bookingmodal";

export default function Navbar() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <>
      <header className="absolute top-0 left-0 right-0 z-20 text-white">
        <nav className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="h-9 w-9 rounded-lg bg-brand-500 flex items-center justify-center shadow-sm">
              <Scissors className="h-4.5 w-4.5 text-cream-50" strokeWidth={2.2} />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-ink">
              Classic Cuts
            </span>
          </Link>

          {/* Nav links */}
          <ul className="hidden md:flex items-center gap-9 text-sm text-ink font-medium">
            <li>
              <Link
                href="#services"
                className="hover:text-brand-500 transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                href="#testimonials"
                className="hover:text-brand-500 transition-colors"
              >
                Reviews
              </Link>
            </li>
            <li>
              <Link
                href="#location"
                className="hover:text-brand-500 transition-colors"
              >
                Location
              </Link>
            </li>
            <li>
              <Link
                href="#contact"
                className="hover:text-brand-500 transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>

          {/* CTA  */}
          <button
            onClick={() => setBookingOpen(true)}
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm text-cream-50 hover:bg-brand-500 transition-colors"
          >
            Book now
          </button>
        </nav>
      </header>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}