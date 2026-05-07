"use client";
import Image from "next/image";

const works = [
  {
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522335789203-aaa9f4c20bd1?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
  },
  {
    image:
      "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="bg-blush/40 py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-champagne">
            Recent Work
          </p>
          <h2 className="mt-4 font-display text-5xl text-charcoal md:text-6xl">
            Portfolio
          </h2>
        </div>

        {/* Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {works.map(({ image, label }, i) => (
            <div
              key={i}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={image}
                alt="client image"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-300 group-hover:bg-charcoal/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}