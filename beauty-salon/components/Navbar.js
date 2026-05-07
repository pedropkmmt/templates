import Link from "next/link";
import { Facebook, Instagram, ShoppingBag, Search, Flower2 } from "lucide-react";

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services", active: true },
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
  ];

  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        {/* socials */}
        <div className="flex items-center gap-4 text-black">
          <Link href="#" aria-label="Facebook">
            <Facebook className="h-4 w-4" strokeWidth={1.5} />
          </Link>
          <Link href="#" aria-label="Instagram">
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </div>

        {/* logo mark */}
        <div className="flex items-center gap-10">
          <ul className="flex items-center gap-8 text-xs uppercase tracking-[0.2em]">
            {links.slice(0, 2).map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className={`transition-colors hover:text-black ${
                    link.active ? "text-black" : "text-wine/70"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/" aria-label="Home">
            <Flower2 className="h-7 w-7 text-black" strokeWidth={1.25} />
          </Link>

          <ul className="flex items-center gap-8 text-xs uppercase tracking-[0.2em]">
            {links.slice(2).map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="text-black transition-colors hover:text-wine"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* utilities */}
        <div className="flex items-center gap-4 text-black">
          <button aria-label="Cart">
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button aria-label="Search">
            <Search className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </nav>
    </header>
  );
}
