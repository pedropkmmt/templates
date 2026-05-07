"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import StepHeader from "./Stepheader";
import StepFooter from "./Stepfooter";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const DAY_NAMES = ["S", "M", "T", "W", "T", "F", "S"];

function buildMonthGrid(year: number, month: number) {
  // Returns 6 weeks x 7 days of Date objects (some from prev/next month)
  const firstOfMonth = new Date(year, month, 1);
  const startDay = firstOfMonth.getDay(); // 0 = Sunday
  const gridStart = new Date(year, month, 1 - startDay);
  const weeks: Date[][] = [];
  for (let w = 0; w < 6; w++) {
    const week: Date[] = [];
    for (let d = 0; d < 7; d++) {
      const dt = new Date(gridStart);
      dt.setDate(gridStart.getDate() + w * 7 + d);
      week.push(dt);
    }
    weeks.push(week);
  }
  return weeks;
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

type Props = {
  selected: Date | null;
  onSelect: (d: Date) => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function DateStep({ selected, onSelect, onNext, onPrev }: Props) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(
    (selected ?? today).getFullYear()
  );
  const [viewMonth, setViewMonth] = useState((selected ?? today).getMonth());

  const weeks = buildMonthGrid(viewYear, viewMonth);

  const goPrev = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };
  const goNext = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div>
      <StepHeader current={3} title="Choose a Date" />

      {/* Month navigation */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={goPrev}
          aria-label="Previous month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-brand-100/50 transition-colors"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={2} />
        </button>
        <p className="font-display text-lg text-ink">
          {MONTH_NAMES[viewMonth]} {viewYear}
        </p>
        <button
          onClick={goNext}
          aria-label="Next month"
          className="h-9 w-9 rounded-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-brand-100/50 transition-colors"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={2} />
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {DAY_NAMES.map((d, i) => (
          <div
            key={i}
            className="text-center text-xs uppercase tracking-wider text-ink-soft/70 py-2"
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-1">
        {weeks.flat().map((dt, i) => {
          const inMonth = dt.getMonth() === viewMonth;
          const isPast = dt < today;
          const isSelected = selected && sameDay(dt, selected);
          const isToday = sameDay(dt, today);
          const disabled = isPast || !inMonth;

          return (
            <button
              key={i}
              onClick={() => !disabled && onSelect(dt)}
              disabled={disabled}
              className={`
                aspect-square rounded-xl text-sm font-medium transition-all
                ${isSelected ? "bg-brand-400 text-cream-50 shadow-sm shadow-brand-500/30" : ""}
                ${!isSelected && inMonth && !isPast ? "text-ink hover:bg-brand-100/50" : ""}
                ${!isSelected && isToday ? "ring-1 ring-brand-300" : ""}
                ${!inMonth ? "text-ink-soft/30 cursor-default" : ""}
                ${isPast && inMonth ? "text-ink-soft/40 cursor-not-allowed" : ""}
              `}
            >
              {dt.getDate()}
            </button>
          );
        })}
      </div>

      <StepFooter
        onPrev={onPrev}
        onNext={onNext}
        nextDisabled={!selected}
      />
    </div>
  );
}