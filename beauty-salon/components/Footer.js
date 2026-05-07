import Link from "next/link";
import { Facebook, Instagram, Twitter, Flower2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-rose/60 py-16">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="flex justify-center">
          <Flower2 className="h-8 w-8 text-black" strokeWidth={1.25} />
        </div>
        <h3 className="mt-3 font-display text-3xl italic text-black">
          Beauty Salon
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-sm text-black">
          Est tortor egestas sed feugiat elementum. Viverra nulla amet a
          ultrices massa dui. Tortor est purus morbi vitae arcu suspendisse
          amet.
        </p>

        <div className="mt-6 flex justify-center gap-5 text-black">
          <Link href="#" aria-label="Facebook">
            <Facebook className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link href="#" aria-label="Instagram">
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link href="#" aria-label="Twitter">
            <Twitter className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        <p className="mt-10 text-xs text-black">
          © {new Date().getFullYear()} Beauty Salon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
