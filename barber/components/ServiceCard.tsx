import Link from "next/link";
import type { Service } from "./services-data";

export default function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;

  return (
    <article className="group bg-cream-50 rounded-2xl border border-brand-100 card-shadow overflow-hidden transition-all hover:border-brand-200 hover:-translate-y-0.5">
      {/* Image */}
      <div className="relative h-44 overflow-hidden bg-brand-100">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
          style={{ backgroundImage: `url('${service.image}')` }}
        />
      </div>

      {/* Body */}
      <div className="p-5">
        {/* Icon + price row */}
        <div className="flex items-center justify-between mb-4">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand-500">
            <Icon className="h-4 w-4" strokeWidth={2} />
          </span>
          <div className="text-right">
            <div className="font-display text-lg font-medium text-ink">
              {service.price}
            </div>
            <div className="text-[10px] tracking-[0.15em] text-ink-muted mt-0.5">
              {service.duration}
            </div>
          </div>
        </div>

        {/* Name */}
        <h3 className="font-display text-xl text-ink mb-4">{service.name}</h3>

        {/* CTA */}
        <Link
          href="#"
          className="block w-full text-center rounded-lg border border-brand-200 bg-transparent px-4 py-2.5 text-[11px] tracking-[0.2em] font-medium uppercase text-ink-soft hover:bg-brand-500 hover:border-brand-500 hover:text-cream-50 transition-colors"
        >
          Book Appointment
        </Link>
      </div>
    </article>
  );
}
