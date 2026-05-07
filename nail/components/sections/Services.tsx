import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { ServiceCard, type ServiceCardData } from "./ServiceCard";
import { BridalPackageCard } from "./BridalPackageCard";

const services: ServiceCardData[] = [
  {
    eyebrow: "Essentials",
    title: "Signature Manicure",
    description:
      "Expert care with organic oils and a flawless finish. Includes shaping, cuticle grooming, and hand massage.",
    price: "R450",
    duration: "60 min",
    image:
      "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&auto=format&fit=crop",
  },
  {
    eyebrow: "Restorative",
    title: "Nail Health Treatment",
    description:
      "Strengthening base and intensive cuticle nourishment for brittle or recovering nails.",
    price: "R420",
    duration: "45 min",
    image:
      "https://images.unsplash.com/photo-1632344004260-2e10f0f57e58?w=800&auto=format&fit=crop",
  },
  {
    eyebrow: "Creative",
    title: "Gel Polish & Nail Art",
    description:
      "Durable colour and bespoke hand-painted designs. Chip-free finish for up to three weeks.",
    price: "R650",
    duration: "90 min",
    image:
      "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&auto=format&fit=crop",
  },
  {
    eyebrow: "Rejuvenation",
    title: "Luxury Pedicure",
    description:
      "Rejuvenating soak, botanical scrub, and meticulous polish in our heated lounge. Pure indulgence for your feet.",
    price: "R750",
    duration: "75 min",
    image:
      "https://images.unsplash.com/photo-1519415943484-9fa1873496d4?w=800&auto=format&fit=crop",
  },
  {
    eyebrow: "Extension",
    title: "Acrylic Extensions",
    description:
      "Custom-sculpted length and strength for a refined, elongated look that lasts.",
    price: "R850",
    duration: "2 hours",
    tags: ["Tip work", "Bespoke shape"],
    image:
      "https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=800&auto=format&fit=crop",
  },
];

export function Services() {
  return (
    <Section id="services" className="bg-surface-soft">
      <div className="mb-14 flex flex-col items-center gap-4 text-center">
        <SectionHeading
          eyebrow="Our Services"
          title={
            <>
              A menu of <span className="accent-italic">restoration</span>
            </>
          }
          description="Every treatment is a ritual of restoration and aesthetic perfection."
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} data={service} />
        ))}
        <BridalPackageCard />
      </div>
    </Section>
  );
}
