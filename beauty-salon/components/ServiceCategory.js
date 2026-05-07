import Image from "next/image";

export default function ServiceCategory({
  title,
  description,
  items,
  image,
  imageAlt,
  reverse = false,
}) {
  return (
    <div
      className={`grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-16 ${
        reverse ? "md:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Image */}
      <div className="relative mx-auto h-[360px] w-full max-w-md md:h-[420px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 40vw"
        />
      </div>

      {/* Text + price list */}
      <div>
        <h3 className="font-display text-4xl font-semibold text-black md:text-5xl">
          {title}
        </h3>
        <p className="mt-3 max-w-md text-sm text-black">{description}</p>

        <ul className="mt-8 space-y-3">
          {items.map(({ name, price }) => (
            <li
              key={name}
              className="flex items-baseline gap-3 border-b border-wine/10 pb-2 text-sm"
            >
              <span className="text-black">{name}</span>
              <span className="flex-1 border-b border-dotted border-black" />
              <span className="text-xs text-black">from</span>
              <span className="font-medium text-black">{price}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
