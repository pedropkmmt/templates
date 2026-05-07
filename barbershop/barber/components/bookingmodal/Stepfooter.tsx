import { ArrowRight } from "lucide-react";

type Props = {
  onPrev?: () => void;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  hidePrev?: boolean;
};

export default function StepFooter({
  onPrev,
  onNext,
  nextLabel = "Next",
  nextDisabled = false,
  hidePrev = false,
}: Props) {
  return (
    <div className="mt-10 flex items-center justify-between gap-3">
      {hidePrev ? (
        <div />
      ) : (
        <button
          onClick={onPrev}
          className="inline-flex items-center rounded-full border border-ink/15 bg-cream-50 px-6 py-3 text-sm font-medium text-ink hover:bg-brand-100/40 transition-colors"
        >
          Previous
        </button>
      )}
      <button
        onClick={onNext}
        disabled={nextDisabled}
        className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-medium text-cream-50 shadow-sm shadow-brand-500/20 hover:bg-brand-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-brand-500"
      >
        {nextLabel}
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-disabled:group-hover:translate-x-0"
          strokeWidth={2}
        />
      </button>
    </div>
  );
}