import { Check } from "lucide-react";
import type { Barber } from "./Bookingmodal";
import StepHeader from "./Stepheader";
import StepFooter from "./Stepfooter";

const BARBERS: Barber[] = [
  {
    id: "andreas",
    name: "Andreas",
    tagline: "Der Perfektionist",
    avatar:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "juwan",
    name: "Juwan",
    tagline: "Der Allrounder",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "marco",
    name: "Marco",
    tagline: "Der Traditionalist",
    avatar:
      "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=200&auto=format&fit=crop",
  },
];

type Props = {
  selected: Barber | null;
  onSelect: (b: Barber) => void;
  onNext: () => void;
  onClose: () => void;
};

export default function BarberStep({ selected, onSelect, onNext, onClose }: Props) {
  return (
    <div>
      <StepHeader current={1} title="Choose Your Barber" />

      <ul className="space-y-3">
        {BARBERS.map((b) => {
          const isSelected = selected?.id === b.id;
          return (
            <li key={b.id}>
              <button
                onClick={() => onSelect(b)}
                className={`w-full flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? "bg-brand-100/60 ring-2 ring-brand-400"
                    : "bg-transparent ring-1 ring-transparent hover:bg-brand-100/30"
                }`}
              >
                <img
                  src={b.avatar}
                  alt={b.name}
                  className="h-14 w-14 rounded-full object-cover ring-2 ring-cream-50"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-display text-lg text-ink leading-tight">
                    {b.name}
                  </p>
                  <p className="text-sm text-ink-soft italic font-italic mt-0.5">
                    {b.tagline}
                  </p>
                </div>
                <span
                  className={`h-7 w-7 rounded-full flex items-center justify-center transition-all ${
                    isSelected
                      ? "bg-brand-500 text-cream-50"
                      : "bg-transparent text-transparent"
                  }`}
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <StepFooter
        onPrev={onClose}
        onNext={onNext}
        nextDisabled={!selected}
      />
    </div>
  );
}