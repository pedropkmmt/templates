import Image from "next/image";

export default function ServiceCategory({ id, title, description, items }) {
  return (
    <div id={id} className="scroll-mt-24">
      <div className="border-b border-charcoal/10 pb-8">
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-charcoal/65">
          {description}
        </p>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {items.map(({ name, price, note, image }) => (
          <li
            key={name}
            className="group flex flex-col bg-warm overflow-hidden transition hover:bg-blush/40"
          >
            <div className="relative h-72 w-full overflow-hidden md:h-80">
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="flex flex-col gap-4 p-6">
              <div className="flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <h4 className="font-display text-2xl text-charcoal">
                    {name}
                  </h4>
                  {note && (
                    <p className="mt-1 text-sm text-charcoal/50">{note}</p>
                  )}
                </div>
                <span className="font-display text-3xl text-charcoal whitespace-nowrap">
                  {price}
                </span>
              </div>
              <a
                href="#book"
                className="mt-2 inline-flex items-center justify-center bg-charcoal px-6 py-3 text-xs uppercase tracking-[0.3em] text-white transition hover:bg-charcoal/85"
              >
                Book Now
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
