"use client";

import Image from "next/image";
import { useState } from "react";

const tabs = [
  "All products",
  "Nail polishes",
  "Makeup bases",
  "Lipsticks",
  "Night creams",
  "Mascaras",
  "Eyebrow pencils",
];

const products = [
  {
    name: "Eye shadow",
    price: "R55",
    image:
      "https://images.unsplash.com/photo-1583241800698-9c2e0c47d04f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Night cream",
    price: "R28",
    sizes: ["50 ml", "75 ml"],
    image:
      "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Makeup base",
    price: "R24",
    sizes: ["50 ml"],
    image:
      "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b3?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Make up brush",
    price: "R20",
    image:
      "https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b3?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Makeup base",
    price: "R32",
    sizes: ["50 ml", "75 ml"],
    image:
      "https://images.unsplash.com/photo-1631214503851-50a3a55b4c79?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Rose lipstick",
    price: "R20",
    image:
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Red lipstick",
    price: "R10",
    image:
      "https://images.unsplash.com/photo-1599733589046-8a35aae1b76f?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Nail polish",
    price: "R15",
    sizes: ["50 ml"],
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Shop() {
  const [active, setActive] = useState("All products");

  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-24">
      <h2 className="text-center font-display text-4xl font-semibold text-black md:text-5xl">
        Our shop
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-sm text-black">
        Eleifend arcu non lorem justo in tempus purus gravida. Est tortor
        egestas sed feugiat.
      </p>

      {/* Tabs */}
      <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-[0.2em]">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`pb-2 transition-colors ${
              active === tab
                ? "border-b border-black text-black"
                : "text-black hover:text-wine"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Products */}
      <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-8">
        {products.map((p, i) => (
          <div key={i} className="group">
            <div className="relative aspect-square w-full overflow-hidden rounded-md bg-cream/60">
              <Image
                src={p.image}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
            <div className="mt-4 text-center">
              <h4 className="text-sm font-medium text-black">{p.name}</h4>
              <p className="mt-1 text-sm text-black">{p.price}</p>
              {p.sizes && (
                <div className="mt-2 flex justify-center gap-2">
                  {p.sizes.map((size) => (
                    <span
                      key={size}
                      className="rounded-sm bg-black px-2 py-0.5 text-[10px] text-white"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
