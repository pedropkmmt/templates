import Link from "next/link";

export default function Navbar() {
  const links = [
    { name: "Services", href: "#home" },
    { name: "WhyChoose Us", href: "#whycooseus" },
    { name: "Book", href: "#book" },
  ];

  return (
    <header className="w-full bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:py-8">
        <Link
          href="/"
          className="font-display text-2xl italic text-sand tracking-wide"
        >
          Logo
        </Link>

        <ul className="flex items-center gap-8 text-sm">
          {links.map((link, i) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className={`transition-colors hover:text-sand ${
                  i === 0 ? "text-sand" : "text-ink/80"
                }`}
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
