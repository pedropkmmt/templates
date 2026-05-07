import Image from "next/image";

export default function WhyChooseUs() {
  const reasons = [
    "Always welcoming environment",
    "Our masters focus on the quality",
    "We value both the time and the money of our clients",
    "We work only with high-quality, hypoallergenic premium products",
    "All surfaces and tools are cleaned, disinfected before and after using",
  ];

  const hours = [
    ["SUNDAY", "10 AM – 5 PM"],
    ["MONDAY", "9 AM – 7 PM"],
    ["TUESDAY", "8 AM – 8 PM"],
    ["WEDNESDAY", "8 AM – 8 PM"],
    ["THURSDAY", "8 AM – 8 PM"],
    ["FRIDAY", "8 AM – 7 PM"],
    ["SATURDAY", "9 AM – 6 PM"],
  ];

  return (
    <section className="relative w-full bg-ink">
      {/* background image overlay */}
      <div className="absolute inset-0 opacity-20">
        <Image
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1600&q=80"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        {/* Left */}
        <div className="text-white">
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Why choose us?
          </h2>
          <p className="mt-4 max-w-md text-sm text-white/80">
            In addition, there 5 more reasons why men prefer us Barbershop :
          </p>

          <ul className="mt-6 space-y-4 text-sm text-white/90">
            {reasons.map((reason) => (
              <li key={reason} className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sand" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: working hours card */}
        <div className="rounded-md bg-white p-10 shadow-xl">
          <h3 className="text-center font-display text-2xl font-bold tracking-wider text-sand">
            WORKING HOURS
          </h3>
          <ul className="mt-6 space-y-2 text-center text-sm tracking-wider text-ink/85">
            {hours.map(([day, time]) => (
              <li key={day}>
                {day} {time}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex justify-center">
            <button className="rounded-md border border-ink/20 px-8 py-3 text-sm font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-white">
              Book Online
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
