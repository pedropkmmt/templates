import Image from "next/image";

export default function ConsultationBanner() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-sand md:text-4xl">
            Get in touch with our expert barbers for a FREE one-on-one
            consultation
          </h2>
          <button className="mt-8 rounded-md border border-ink/20 bg-white px-8 py-3 text-sm font-medium text-ink transition hover:border-ink hover:bg-ink hover:text-white">
            Book Online
          </button>
        </div>

        <div className="relative h-[320px] w-full">
          <div className="absolute -right-4 top-2 h-44 w-44 rounded-[55%_45%_60%_40%/55%_50%_50%_45%] bg-sand/70" />
          <div className="absolute -bottom-2 right-16 h-40 w-40 rounded-[50%_50%_45%_55%] bg-emerald-200/70" />

          <div className="relative ml-auto h-full w-[80%] overflow-hidden rounded-md shadow-xl">
            <Image
              src="https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80"
              alt="Barber working on a client"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
