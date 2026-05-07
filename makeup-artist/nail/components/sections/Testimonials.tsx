import { Section } from "../ui/Section";
import { SectionHeading } from "../ui/SectionHeading";
import { TestimonialCard, type TestimonialData } from "./TestimonialCard";

const testimonials: TestimonialData[] = [
  {
    rating: 5,
    quote:
      "The most tranquil experience I've ever had at a salon. My technician's attention to detail during my signature manicure was unmatched.",
    name: "Elena Thorne",
    title: "Loyal Client",
    initial: "E",
  },
  {
    rating: 5,
    quote:
      "Finally a place that celebrates minimal nail art. The designs are sophisticated, clean, and exactly what I was looking for.",
    name: "Sophia Rossi",
    title: "Visual Designer",
    initial: "S",
  },
  {
    rating: 5,
    quote:
      "Their luxury pedicure is worth every penny. The heated lounge and botanical soak are the ultimate city detox.",
    name: "Julianne Banks",
    title: "Artist",
    initial: "J",
  },
];

export function Testimonials() {
  return (
    <Section id="reviews" className="bg-surface-soft">
      <div className="mb-14 flex flex-col items-center gap-4 text-center">
        <SectionHeading
          eyebrow="Client Voices"
          title={
            <>
              A legacy of <span className="accent-italic">satisfaction.</span>
            </>
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} data={t} />
        ))}
      </div>
    </Section>
  );
}
