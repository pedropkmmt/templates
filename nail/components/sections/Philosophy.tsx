import Image from "next/image";
import { Eyebrow } from "../ui/Eyebrow";
import { Leaf, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Non-Toxic",
    description:
      "We use 10-free polishes and organic botanical oils exclusively.",
  },
  {
    icon: ShieldCheck,
    title: "Precision",
    description: "Our tools are sterilized to medical-grade standards daily.",
  },
];

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-surface py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image column */}
          <div className="relative">
            <div className="relative aspect-[5/6] w-full overflow-hidden rounded-3xl border border-surface-border shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1604654894610-df63bc536371?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="An artisan's hand gently holding a nail polish bottle"
                fill
                sizes="(min-width: 1024px) 500px, 90vw"
                className="object-cover"
              />
            </div>

            {/*  quote badge */}
            <div className="absolute -bottom-6 -right-2 max-w-[240px] rounded-full bg-brand-500 p-6 text-center shadow-cta sm:-right-6 sm:h-56 sm:w-56">
              <p className="text-xs italic leading-snug text-white sm:mt-8">
                &ldquo;True artistry begins where precision meets passion.&rdquo;
              </p>
            </div>
          </div>

          {/* Content column */}
          <div className="flex flex-col gap-6">
            <Eyebrow>The Atelier Philosophy</Eyebrow>
            <h2 className="font-display text-4xl leading-[1.05] tracking-tightish text-ink md:text-5xl">
              Artistry in every <span className="accent-italic">detail.</span>
            </h2>
            <div className="flex flex-col gap-4 text-ink-muted">
              <p className="leading-relaxed">
                At The Nail Atelier, we believe that nail care is an essential
                component of self-expression and wellness. Our sanctuary is
                designed for those who value the quiet luxury of meticulous
                craftsmanship.
              </p>
              <p className="leading-relaxed">
                We prioritize your health by using only premium, non-toxic
                products that are as gentle on your body as they are stunning
                on your hands. Every technician is a trained artist, focusing
                on the unique architecture of your natural nails.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {features.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="rounded-2xl border border-surface-border bg-surface-soft p-5"
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50">
                    <Icon className="h-5 w-5 text-brand-600" strokeWidth={2} />
                  </div>
                  <h4 className="mb-1 font-semibold text-ink">{title}</h4>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
