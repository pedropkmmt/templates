import ServiceCategory from "./ServiceCategory";

const categories = [
  {
    id: "bridal",
    description:
      "A signature, full-trial experience designed to feel like you on the most photographed day of your life.",
    items: [
      {
        name: "Bridal Trial",
        price: "R250",
        note: "90 minutes, in studio",
        image:
          "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Bridal Day-Of",
        price: "R450",
        image:
          "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Bridesmaids",
        price: "R175",
        note: "per person",
        image:
          "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Mother of the Bride",
        price: "R165",
        image:
          "https://images.unsplash.com/photo-1503236823255-94609f598e71?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "editorial",
    description:
      "Concept-led looks for print, lookbooks, campaigns and content shoots.",
    items: [
      {
        name: "Half-Day Rate",
        price: "R650",
        note: "up to 4 hours",
        image:
          "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Full-Day Rate",
        price: "R1,200",
        note: "up to 10 hours",
        image:
          "https://images.unsplash.com/photo-1522335789203-aaa9f4c20bd1?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Look Change",
        price: "R150",
        note: "per additional look",
        image:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Travel Day",
        price: "R400",
        image:
          "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
  {
    id: "occasion",
    description:
      "Galas, engagements, birthdays, holiday events.",
    items: [
      {
        name: "Soft Glam",
        price: "R165",
        image:
          "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Full Glam",
        price: "R195",
        image:
          "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "Lashes Add-On",
        price: "R250",
        image:
          "https://images.unsplash.com/photo-1583241800698-9c2e0c47d04f?auto=format&fit=crop&w=800&q=80",
      },
      {
        name: "On-Location Travel",
        price: "from R750",
        image:
          "https://images.unsplash.com/photo-1522337094846-8a818192de1f?auto=format&fit=crop&w=800&q=80",
      },
    ],
  },
];

export default function ServicesAndPrices() {
  return (
    <section className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-champagne">
            The Menu
          </p>
          <h2 className="mt-4 font-display text-6xl text-charcoal md:text-7xl">
            Services & pricing
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/60 md:text-lg">
            Every booking begins with a short consultation so I can understand
            your skin, your event, and the version of yourself you want to walk
            out as.
          </p>
        </div>

        <div className="mt-24 space-y-24">
          {categories.map((c) => (
            <ServiceCategory key={c.id} {...c} />
          ))}
        </div>

        <div className="mt-24 flex justify-center">
          <a
            href="#book"
            className="inline-flex items-center justify-center bg-charcoal px-12 py-5 text-sm uppercase tracking-[0.4em] text-white transition hover:bg-charcoal/85"
          >
            Book Your Appointment
          </a>
        </div>
      </div>
    </section>
  );
}