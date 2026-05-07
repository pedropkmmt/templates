type Props = {
  current: number;
  total?: number;
  title: string;
};

export default function StepHeader({ current, total = 4, title }: Props) {
  return (
    <div className="mb-8">
      <p className="text-[11px] tracking-[0.25em] uppercase text-brand-600 font-medium mb-3">
        Step {current}/{total}
      </p>
      <h2 className="font-display text-3xl md:text-[2.25rem] font-normal text-ink leading-tight tracking-tight">
        {title}
      </h2>
    </div>
  );
}