import Link from "next/link";
import { Instagram, Mail } from "lucide-react";

export default function Navbar() {
  const left = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
  ];
  const right = [
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="w-full bg-warm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <ul className="hidden items-center gap-10 text-xs uppercase tracking-[0.25em] text-charcoal/80 md:flex">
          {left.map((link) => (
            <li key={link.name}>
              <Link href={link.href} className="hover:text-charcoal">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/"
          className="font-display text-3xl tracking-wide text-charcoal"
        >
        Name
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-10 text-xs uppercase tracking-[0.25em] text-charcoal/80">
            {right.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="hover:text-charcoal">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3 border-l border-charcoal/15 pl-6 text-charcoal">
            <Link href="#" aria-label="Instagram">
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </Link>
            <Link href="#" aria-label="Email">
              <Mail className="h-4 w-4" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
