import ServiceCategory from "./ServiceCategory";

const categories = [
  {
    title: "Make up",
    description: "Velit in dui dictum arcu felis tempor in feugiat in mauris.",
    image:
      "https://images.unsplash.com/photo-1522335789203-aaa9f4c20bd1?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Makeup application",
    reverse: true,
    items: [
      { name: "Daily make up", price: "R35" },
      { name: "Night make up", price: "R40" },
      { name: "Bridal make up", price: "R50" },
      { name: "Ocassion make up", price: "R50" },
      { name: "Television make up", price: "R70" },
    ],
  },
  {
    title: "Hair styling",
    description: "Velit in dui dictum arcu felis tempor in feugiat in mauris.",
    image:
      "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Hair styling",
    items: [
      { name: "Simple haircut", price: "R30" },
      { name: "Hair Styling", price: "R25" },
      { name: "Full hair color", price: "R99" },
      { name: "Protein treatment", price: "R50" },
      { name: "Hair mask", price: "R15" },
    ],
  },
  {
    title: "Nail care",
    description: "Velit in dui dictum arcu felis tempor in feugiat in mauris.",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80",
    imageAlt: "Nail care",
    reverse: true,
    items: [
      { name: "Manicure", price: "R15" },
      { name: "Pedicure", price: "R35" },
      { name: "French manicure", price: "R20" },
      { name: "Manicure & gel nails", price: "R40" },
      { name: "Gel polish + reaplication", price: "R25" },
    ],
  },
  {
    title: "SPA procedures",
    description: "Velit in dui dictum arcu felis tempor in feugiat in mauris.",
    image:
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=80",
    imageAlt: "SPA",
    reverse: true,
    items: [
      { name: "Body scrub & smoothing", price: "$50" },
      { name: "Indulge & relax", price: "$60" },
      { name: "Slimming & drainage", price: "$55" },
      { name: "Aromatherapy", price: "$60" },
      { name: "Foot revive treatment", price: "$50" },
    ],
  },
];

export default function ServicesAndPrices() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl font-semibold text-black md:text-5xl">
          Services and prices
        </h2>
        <p className="mt-4 text-sm text-black">
          Est tortor egestas sed feugiat elementum. Viverra nulla amet a
          ultrices massa dui. Tortor est purus morbi vitae arcu suspendisse
          amet.
        </p>
      </div>

      <div className="mt-20 space-y-24">
        {categories.map((category) => (
          <ServiceCategory key={category.title} {...category} />
        ))}
      </div>
    </section>
  );
}
