import { Scissors, User, Wand2, Baby } from "lucide-react";

export default function ServiceIcons() {
  const services = [
    { name: "Regular Haircut", icon: Scissors },
    { name: "Men's Facial", icon: User },
    { name: "Royal Shave", icon: Wand2 },
    { name: "Kids Haircut", icon: Baby },
  ];

  return (
    <section className="mx-auto max-w-7xl px-6 pb-20">
      <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <div
              key={service.name}
              className="flex flex-col items-center text-center"
            >
              <Icon className="h-12 w-12 text-ink" strokeWidth={1.5} />
              <h3 className="mt-4 text-base font-semibold text-ink">
                {service.name}
              </h3>
              <button className="mt-4 rounded-md bg-ink px-8 py-2 text-xs font-semibold tracking-wider text-white transition hover:bg-sand">
                MORE
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
