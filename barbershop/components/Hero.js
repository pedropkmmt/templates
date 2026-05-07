import Image from "next/image";
import { MapPin, Phone } from "lucide-react";

export default function Hero() {
  const locations = [
    { address: "254 W 27ST ST, lorem ispsum", phone: "(212) 123-4567" },
    { address: "341 W 11ST ST, lorme ispsum", phone: "(212) 123-4567" },
  ];

  return (
    <section
      id="home"
      className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-20 pt-8 md:grid-cols-2 md:items-center"
    >
      {/* Left: copy */}
      <div>
        <p className="text-xs font-semibold tracking-[0.25em] text-ink/70">
          WELCOME TO
        </p>

        <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] text-ink md:text-6xl">
          Barbershop in
          <br />
         
          <br />
        
        </h1>

        <ul className="mt-8 space-y-3 text-sm text-ink/80">
          {locations.map((loc, i) => (
            <li key={i} className="space-y-2">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-sand" strokeWidth={2} />
                <span>{loc.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-sand" strokeWidth={2} />
                <span>{loc.phone}</span>
              </div>
            </li>
          ))}
        </ul>

        <button className="mt-10 rounded-md border border-ink/20 bg-white px-8 py-3 text-sm font-medium text-ink shadow-sm transition hover:border-ink hover:bg-ink hover:text-white">
          Book Online
        </button>
      </div>

      {/* Right: image */}
      <div className="relative h-[460px] w-full overflow-hidden rounded-md md:h-[520px]">
        <Image
          src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=80"
          alt="Professional barber"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
