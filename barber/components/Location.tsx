import { MapPin, Clock } from "lucide-react";

export default function Location() {
  return (
    <section
      id="location"
      className="relative py-24 md:py-32 bg-cream-50 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — info */}
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-brand-500 font-medium mb-4">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-500 mr-2 align-middle" />
              Visit us
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal text-ink leading-[1.05] tracking-tight">
              Our{" "}
              <span className="font-italic italic text-brand-500">
                Location
              </span>
            </h2>

            <p className="mt-5 text-ink-muted max-w-md">
              Corner small street across tom toms. Walk-ins welcome, but we
              recommend booking to secure your preferred time.
            </p>

            <div className="mt-10 space-y-7">
              <div className="flex gap-4">
                <span className="h-10 w-10 shrink-0 rounded-full bg-brand-50 flex items-center justify-center text-brand-500">
                  <MapPin className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-ink-muted font-medium">
                    Address
                  </div>
                  <div className="mt-1 text-ink">123 232 323</div>
                </div>
              </div>

              <div className="flex gap-4">
                <span className="h-10 w-10 shrink-0 rounded-full bg-brand-50 flex items-center justify-center text-brand-500">
                  <Clock className="h-4 w-4" strokeWidth={2} />
                </span>
                <div>
                  <div className="text-[11px] tracking-[0.2em] uppercase text-ink-muted font-medium">
                    Hours
                  </div>
                  <div className="mt-1 text-ink">Mon–Fri: 9:00 – 20:00</div>
                  <div className="text-ink">Sat: 10:00 – 18:00</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right — stylised map */}
          <div className="relative aspect-square w-full rounded-2xl bg-cream-100 border border-brand-100 overflow-hidden card-shadow">
            {/* Grid lines */}
            <div className="absolute inset-0 bg-grid opacity-80" />

            {/* Soft roads */}
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 140 L400 160"
                stroke="rgba(139,94,52,0.15)"
                strokeWidth="2"
              />
              <path
                d="M0 260 L400 250"
                stroke="rgba(139,94,52,0.15)"
                strokeWidth="2"
              />
              <path
                d="M160 0 L140 400"
                stroke="rgba(139,94,52,0.15)"
                strokeWidth="2"
              />
              <path
                d="M280 0 L300 400"
                stroke="rgba(139,94,52,0.15)"
                strokeWidth="2"
              />
            </svg>

            {/* Pin */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                {/* Pulse */}
                <span className="absolute inset-0 rounded-full bg-brand-500/30 animate-ping" />
                <div className="relative h-14 w-14 rounded-full bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
                  <MapPin
                    className="h-6 w-6 text-cream-50"
                    strokeWidth={2}
                    fill="currentColor"
                  />
                </div>
                {/* Label */}
                <div className="absolute left-1/2 -translate-x-1/2 mt-3 bg-cream-50 border border-brand-100 rounded-md px-3 py-1.5 shadow-sm whitespace-nowrap">
                  <div className="text-[10px] tracking-[0.15em] uppercase text-ink-muted">
                    The
                  </div>
                  <div className="font-display text-sm text-ink -mt-0.5">
                    Atelier
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
