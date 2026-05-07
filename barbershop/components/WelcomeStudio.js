import Image from "next/image";

export default function WelcomeStudio() {
  return (
    <section className="relative w-full overflow-hidden bg-ink">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div className="relative h-[420px] w-full">
          <div className="absolute -left-6 top-4 h-56 w-56 rounded-[60%_40%_55%_45%/55%_45%_60%_40%] bg-sand/80" />
          <div className="absolute -bottom-4 right-6 h-48 w-48 rounded-[50%_50%_40%_60%/45%_55%_45%_55%] bg-emerald-200/70" />

          <div className="relative mx-auto h-full w-[85%] overflow-hidden rounded-md shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80"
              alt="Barber giving a beard trim"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>

        <div className="rounded-2xl bg-white/90 p-10 shadow-xl backdrop-blur">
          <h2 className="font-display text-3xl font-bold leading-tight text-ink md:text-4xl">
            Welcome to the
            <br />
            upscale barber studio
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-ink/70">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <button className="mt-7 rounded-md bg-ink px-8 py-3 text-sm font-medium text-white transition hover:bg-sand">
            Book Online
          </button>
        </div>
      </div>
    </section>
  );
}
