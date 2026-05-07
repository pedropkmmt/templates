export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initial: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "The most tranquil experience I've ever had at a salon. My technician's attention to detail during my signature manicure was unmatched.",
    name: "Elena Thorne",
    role: "Loyal Client",
    initial: "E",
  },
  {
    quote:
      "Finally a place that understands minimal nail art. The designs are sophisticated, clean, and exactly what I was looking for.",
    name: "Sophia Rossi",
    role: "Visual Designer",
    initial: "S",
  },
  {
    quote:
      "Their luxury pedicure is worth every penny. The heated lounge and botanical soak are the ultimate city detox.",
    name: "Julianne Banks",
    role: "Artist",
    initial: "J",
  },
];
