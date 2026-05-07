import { services } from "./services-data";
import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 md:py-32 bg-cream-50 overflow-hidden"
    >
      {/* Subtle grid background like Appointnet */}
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-b from-cream-50 via-transparent to-cream-50" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section header */}
        <div className="mb-14 max-w-2xl">
          <p className="text-[11px] tracking-[0.25em] uppercase text-brand-500 font-medium mb-4">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500 mr-2 align-middle" />
            Masterful Grooming
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal text-ink leading-[1.05] tracking-tight">
            Our{" "}
            <span className="font-italic italic text-brand-500">Services</span>
          </h2>
          <p className="mt-5 text-ink-muted max-w-lg">
            A considered menu of services, delivered with care. Each
            appointment includes a consultation, refreshment, and the time it
            takes to do things properly.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {services.map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
