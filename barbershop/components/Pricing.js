export default function Pricing() {
  const left = [
    ["Regular Haircut", "R34+"],
    ["Haircut + Royal Shave", "R60+"],
    ["Beard Trim Machine", "R23+"],
    ["Haircut and Facial", "R50+"],
  ];

  const right = [
    ["Royal Shave", "R35+"],
    ["Haircut + Beard Trim", "R65+"],
    ["Beard + Facial", "R55+"],
    ["Men's Facial", "R25+"],
  ];

  const Row = ({ name, price }) => (
    <li className="flex items-center justify-between border-b border-ink/10 py-5 text-sm">
      <span className="text-ink/85">{name}</span>
      <span className="font-semibold text-sand">{price}</span>
    </li>
  );

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center font-display text-4xl font-bold text-ink md:text-5xl">
        Our Pricing
      </h2>

      <div className="mt-12 grid grid-cols-1 gap-x-16 md:grid-cols-2">
        <ul>
          {left.map(([name, price]) => (
            <Row key={name} name={name} price={price} />
          ))}
        </ul>
        <ul>
          {right.map(([name, price]) => (
            <Row key={name} name={name} price={price} />
          ))}
        </ul>
      </div>
    </section>
  );
}
