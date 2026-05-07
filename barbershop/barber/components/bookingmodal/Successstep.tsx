import { Check, Calendar, User, Scissors } from "lucide-react";
import type { BookingState } from "./Bookingmodal";

type Props = {
  booking: BookingState;
  onClose: () => void;
};

export default function SuccessStep({ booking, onClose }: Props) {
  const dateLabel = booking.date
    ? booking.date.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="text-center py-4">
      {/* Animated checkmark */}
      <div className="relative mx-auto mb-7 h-20 w-20">
        <div className="absolute inset-0 rounded-full bg-brand-100/60 animate-[ping_1.2s_ease-out_1]" />
        <div className="absolute inset-2 rounded-full bg-brand-100/80" />
        <div className="absolute inset-4 rounded-full bg-brand-500 flex items-center justify-center shadow-lg shadow-brand-500/30">
          <Check className="h-6 w-6 text-cream-50" strokeWidth={3} />
        </div>
      </div>

      <p className="text-[11px] tracking-[0.25em] uppercase text-brand-600 font-medium mb-3">
        Confirmed
      </p>
      <h2 className="font-display text-3xl md:text-[2.25rem] font-normal text-ink leading-tight tracking-tight">
        You&apos;re all set
        <span className="block font-italic italic text-brand-600 mt-1">
          see you soon
        </span>
      </h2>
      <p className="mt-4 text-ink-soft text-sm max-w-sm mx-auto">
        A confirmation has been sent to your email. We look forward to having
        you in the chair.
      </p>

      {/* Booking summary */}
      <div className="mt-8 text-left rounded-2xl bg-brand-100/40 px-5 py-5 space-y-3.5">
        <div className="flex items-center gap-4">
          <span className="h-9 w-9 rounded-full bg-cream-50 flex items-center justify-center shrink-0">
            <Calendar className="h-4 w-4 text-brand-700" strokeWidth={2} />
          </span>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ink-soft/80 font-medium">
              When
            </p>
            <p className="text-ink font-medium mt-0.5">
              {dateLabel}
              {booking.time ? `, ${booking.time}` : ""}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="h-9 w-9 rounded-full bg-cream-50 flex items-center justify-center shrink-0">
            <Scissors className="h-4 w-4 text-brand-700" strokeWidth={2} />
          </span>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ink-soft/80 font-medium">
              Service
            </p>
            <p className="text-ink font-medium mt-0.5">
              {booking.service?.name}
              <span className="text-ink-soft font-normal ml-2">
                · R{booking.service?.price}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <span className="h-9 w-9 rounded-full bg-cream-50 flex items-center justify-center shrink-0">
            <User className="h-4 w-4 text-brand-700" strokeWidth={2} />
          </span>
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-ink-soft/80 font-medium">
              With
            </p>
            <p className="text-ink font-medium mt-0.5">
              {booking.barber?.name}
              <span className="text-ink-soft font-normal italic ml-2 font-italic">
                — {booking.barber?.tagline}
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-8 py-3 text-sm font-medium text-cream-50 shadow-sm shadow-brand-500/20 hover:bg-brand-600 transition-all"
        >
          Done
        </button>
      </div>
    </div>
  );
}