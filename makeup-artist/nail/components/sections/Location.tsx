import { Eyebrow } from "../ui/Eyebrow";
import { MapPin, Phone, Clock } from "lucide-react";

const details = [
  {
    icon: MapPin,
    label: "Address",
    lines: ["Corner Small Street across Tom Toms", "Johannesburg, 2000"],
  },
  {
    icon: Phone,
    label: "Reservations",
    lines: ["+27 (0) 12 325 2523"],
  },
  {
    icon: Clock,
    label: "Hours",
    lines: ["Mon – Fri · 09:00 – 20:00", "Sat · 10:00 – 18:00"],
  },
];

export function Location() {
  return (
    <section id="location" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Info column */}
          <div className="flex flex-col gap-8">
            <Eyebrow>Visit Us</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.05] tracking-tightish text-ink md:text-5xl">
              Our <span className="accent-italic">Location.</span>
            </h2>

            <dl className="flex flex-col gap-6">
              {details.map(({ icon: Icon, label, lines }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50">
                    <Icon className="h-5 w-5 text-brand-600" strokeWidth={2} />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
                      {label}
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {lines.map((line) => (
                        <div key={line}>{line}</div>
                      ))}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          {/* Stylized map column */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-surface-border bg-surface-soft shadow-card">
            <div className="absolute inset-0 bg-grid opacity-60" />
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 400 300"
              fill="none"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M0 180 Q100 160 200 180 T400 170"
                stroke="rgba(59,130,246,0.18)"
                strokeWidth="14"
                fill="none"
              />
              <path
                d="M140 0 L160 300"
                stroke="rgba(59,130,246,0.15)"
                strokeWidth="10"
                fill="none"
              />
              <path
                d="M300 0 L290 300"
                stroke="rgba(15,23,42,0.08)"
                strokeWidth="6"
                fill="none"
              />
            </svg>

            {/* Pin */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="absolute inset-0 animate-ping rounded-full bg-brand-500/40" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-brand-500 shadow-cta">
                  <MapPin className="h-6 w-6 fill-white text-white" strokeWidth={2} />
                </div>
              </div>
              <div className="mt-3 whitespace-nowrap rounded-lg bg-white px-3 py-1.5 text-center text-xs font-semibold text-ink shadow-card">
                The Nail Atelier
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
