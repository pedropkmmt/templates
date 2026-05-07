"use client"
import Link from "next/link";
import { Zap } from "lucide-react";
import { Button } from "../ui/Button";
import { useState } from "react";
import BookingModal from "../bookingmodal/Bookingmodal";


const navItems = [
  { label: "Services", href: "#services" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Reviews", href: "#reviews" },
  { label: "Location", href: "#location" },
];

export function Navbar() {
const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <>
    <header className="sticky top-0 z-40 w-full border-b border-surface-border/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500 shadow-cta">
            <Zap className="h-4 w-4 fill-white text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl tracking-tightish text-ink">
            Nail Atelier
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#signin"
            className="hidden text-sm font-medium text-ink-soft transition-colors hover:text-ink sm:block"
          >
            Sign in
          </Link>
          <Button
          onClick={() => setBookingOpen(true)} 
          showArrow 
          className="bg-blue-600">
            Book now
          </Button>
        </div>
      </div>
    </header>
     <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
    </>
  );
}
