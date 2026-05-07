import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export interface ServiceCardData {
  eyebrow: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  image?: string;
  featured?: boolean;
  tags?: string[];
}

export function ServiceCard({ data }: { data: ServiceCardData }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-surface-border bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_20px_40px_-20px_rgba(15,23,42,0.15)]">
      {data.image && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
          <Image
            src={data.image}
            alt={data.title}
            fill
            sizes="(min-width: 1024px) 400px, 90vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-500">
          {data.eyebrow}
        </div>

        <h3 className="font-display text-2xl leading-tight tracking-tightish text-ink">
          {data.title}
        </h3>

        <p className="text-sm leading-relaxed text-ink-muted">
          {data.description}
        </p>

        {data.tags && (
          <div className="flex flex-wrap gap-2 pt-1">
            {data.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md bg-surface-muted px-2 py-1 text-[11px] font-medium text-ink-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <div className="font-display text-2xl text-ink">{data.price}</div>
            <div className="text-xs text-ink-subtle">{data.duration}</div>
          </div>
          <Link
            href="#book"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition-colors hover:text-brand-700"
          >
            Book
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
