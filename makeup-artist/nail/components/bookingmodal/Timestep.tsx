import { Calendar } from "lucide-react";
import type { BookingState } from "./Bookingmodal";
import StepHeader from "./Stepheader";
import StepFooter from "./Stepfooter";

type Slot = { label: string; booked?: boolean };

const MORNING: Slot[] = [
  { label: "9 - 10" },
  { label: "10 - 11" },
  { label: "11 - 12", booked: true },
];

const AFTERNOON: Slot[] = [
  { label: "14 - 15" },
  { label: "15 - 16" },
  { label: "16 - 17" },
  { label: "17 - 18" },
];

function SlotButton({
  slot,
  selected,
  onSelect,
}: {
  slot: Slot;
  selected: boolean;
  onSelect: () => void;
}) {
  if (slot.booked) {
    return (
      <div className="rounded-2xl bg-brand-100/20 ring-1 ring-ink/5 px-4 py-4 text-center cursor-not-allowed">
        <p className="font-display text-lg text-ink-soft/40 line-through decoration-1">
          {slot.label}
        </p>
        <p className="text-[10px] tracking-[0.2em] uppercase text-ink-soft/50 mt-1">
          Booked
        </p>
      </div>
    );
  }

  if (selected) {
    return (
      <button
        onClick={onSelect}
        className="rounded-2xl bg-brand-400 ring-4 ring-brand-100/70 px-4 py-4 text-center shadow-lg shadow-brand-500/30 transition-all"
      >
        <p className="font-display text-lg text-cream-50">{slot.label}</p>
        <p className="text-[10px] tracking-[0.2em] uppercase text-cream-50/80 mt-1">
          Selected
        </p>
      </button>
    );
  }

  return (
    <button
      onClick={onSelect}
      className="rounded-2xl bg-brand-100/40 hover:bg-brand-100/60 px-4 py-4 text-center transition-all"
    >
      <p className="font-display text-lg text-ink">{slot.label}</p>
      <p className="text-[10px] tracking-[0.2em] uppercase text-ink-soft/70 mt-1">
        Available
      </p>
    </button>
  );
}

type Props = {
  booking: BookingState;
  selected: string | null;
  onSelect: (time: string) => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function TimeStep({ booking, selected, onSelect, onNext, onPrev }: Props) {
  const dateLabel = booking.date
    ? booking.date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    : "";

  return (
    <div>
      <div className="mb-7">
        <p className="text-[11px] tracking-[0.25em] uppercase text-brand-600 font-medium mb-3">
          Available Slots
        </p>
        <h2 className="font-display text-3xl md:text-[2rem] font-normal text-ink leading-tight">
          {booking.date && sameDay(booking.date, new Date()) ? "Today, " : ""}
          {dateLabel}
        </h2>
      </div>

      <div className="h-px bg-ink/10 mb-7" />

      {/* Morning */}
      <div className="mb-7">
        <p className="text-[11px] tracking-[0.25em] uppercase text-ink-soft/70 font-medium mb-3">
          Morning
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {MORNING.map((s) => (
            <SlotButton
              key={s.label}
              slot={s}
              selected={selected === s.label}
              onSelect={() => onSelect(s.label)}
            />
          ))}
        </div>
      </div>

      {/* Afternoon */}
      <div>
        <p className="text-[11px] tracking-[0.25em] uppercase text-ink-soft/70 font-medium mb-3">
          Afternoon
        </p>
        <div className="grid grid-cols-3 gap-2.5">
          {AFTERNOON.map((s) => (
            <SlotButton
              key={s.label}
              slot={s}
              selected={selected === s.label}
              onSelect={() => onSelect(s.label)}
            />
          ))}
        </div>
      </div>

      {/* Appointment summary card */}
      {booking.service && (
        <div className="mt-7 rounded-2xl bg-brand-100/40 px-5 py-4 flex items-center gap-4">
          <span className="h-11 w-11 rounded-full bg-cream-50 flex items-center justify-center shrink-0">
            <Calendar className="h-4 w-4 text-brand-700" strokeWidth={2} />
          </span>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ink-soft/80 font-medium">
              Your appointment
            </p>
            <p className="font-display text-lg text-ink leading-tight mt-0.5">
              {booking.service.name}
            </p>
          </div>
        </div>
      )}

      <StepFooter
        onPrev={onPrev}
        onNext={onNext}
        nextDisabled={!selected}
      />
    </div>
  );
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}