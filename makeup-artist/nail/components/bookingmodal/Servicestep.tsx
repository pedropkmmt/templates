import { Scissors, Droplet, Leaf } from "lucide-react";
import type { Service } from "./Bookingmodal";
import StepHeader from "./Stepheader";
import StepFooter from "./Stepfooter";

const SERVICES: Service[] = [
  { id: "haircut", name: "Haircut, Style", price: 20, icon: "scissors" },
  { id: "beard", name: "Beard Trim", price: 25, icon: "beard" },
  { id: "shave", name: "Classic Shave", price: 25, icon: "razor" },
  { id: "facial", name: "Signature Facial", price: 40, icon: "leaf" },
];

function ServiceIcon({ icon }: { icon: Service["icon"] }) {
  const className = "h-4 w-4 text-brand-700";
  switch (icon) {
    case "scissors":
      return <Scissors className={className} strokeWidth={2} />;
    case "beard":
      // Minimal stylized face icon
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <circle cx="9" cy="10" r="0.5" fill="currentColor" />
          <circle cx="15" cy="10" r="0.5" fill="currentColor" />
          <path d="M8 14c.5 2 2 3 4 3s3.5-1 4-3" />
        </svg>
      );
    case "razor":
      // Simple razor silhouette
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="8" y="3" width="8" height="5" rx="1" />
          <path d="M11 8v3h2V8" />
          <path d="M12 11v10" />
        </svg>
      );
    case "leaf":
      return <Leaf className={className} strokeWidth={2} />;
    default:
      return <Droplet className={className} strokeWidth={2} />;
  }
}

type Props = {
  selected: Service | null;
  onSelect: (s: Service) => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function ServiceStep({ selected, onSelect, onNext, onPrev }: Props) {
  return (
    <div>
      <StepHeader current={2} title="Choose Your Service" />

      <ul className="space-y-2.5">
        {SERVICES.map((s) => {
          const isSelected = selected?.id === s.id;
          return (
            <li key={s.id}>
              <button
                onClick={() => onSelect(s)}
                className={`w-full flex items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-all ${
                  isSelected
                    ? "bg-brand-100/60 ring-2 ring-brand-400"
                    : "bg-brand-100/25 ring-1 ring-transparent hover:bg-brand-100/40"
                }`}
              >
                <span className="h-10 w-10 rounded-xl bg-cream-50 flex items-center justify-center shrink-0 shadow-sm">
                  <ServiceIcon icon={s.icon} />
                </span>
                <span className="flex-1 font-medium text-ink">{s.name}</span>
                <span className="text-ink font-medium tabular-nums">
                  R{s.price}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <StepFooter
        onPrev={onPrev}
        onNext={onNext}
        nextDisabled={!selected}
      />
    </div>
  );
}