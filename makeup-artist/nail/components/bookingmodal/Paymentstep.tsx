"use client";

import { useState } from "react";
import { Lock, CreditCard } from "lucide-react";
import type { BookingState } from "./Bookingmodal";
import StepHeader from "./Stepheader";

function formatCardNumber(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
}

function formatExpiry(v: string) {
  const digits = v.replace(/\D/g, "").slice(0, 4);
  if (digits.length < 3) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

type Props = {
  booking: BookingState;
  onConfirm: () => void;
  onPrev: () => void;
};

export default function PaymentStep({ booking, onConfirm, onPrev }: Props) {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  const total = booking.service?.price ?? 0;

  const cardDigits = number.replace(/\s/g, "");
  const isValid =
    name.trim().length >= 2 &&
    cardDigits.length === 16 &&
    /^\d{2}\/\d{2}$/.test(expiry) &&
    /^\d{3,4}$/.test(cvv);

  const handleConfirm = () => {
    if (!isValid || processing) return;
    setProcessing(true);
    // Simulate processing
    setTimeout(() => {
      setProcessing(false);
      onConfirm();
    }, 1100);
  };

  return (
    <div>
      <StepHeader current={5} title="Payment Details" />

      {/* Order summary */}
      <div className="rounded-2xl bg-brand-100/40 px-5 py-4 mb-6 space-y-2.5">
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-ink-soft">Service</span>
          <span className="text-ink font-medium">
            {booking.service?.name ?? "—"}
          </span>
        </div>
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-ink-soft">Barber</span>
          <span className="text-ink font-medium">
            {booking.barber?.name ?? "—"}
          </span>
        </div>
        <div className="flex items-baseline justify-between text-sm">
          <span className="text-ink-soft">When</span>
          <span className="text-ink font-medium">
            {booking.date?.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
            {booking.time ? `, ${booking.time}` : ""}
          </span>
        </div>
        <div className="h-px bg-ink/10 my-2" />
        <div className="flex items-baseline justify-between">
          <span className="text-ink font-medium">Total</span>
          <span className="font-display text-2xl text-ink tabular-nums">
            R{total}
          </span>
        </div>
      </div>

      {/* Card form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleConfirm();
        }}
        className="space-y-4"
      >
        <div>
          <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
            Cardholder Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="As shown on card"
            className="w-full border border-black  rounded-xl bg-brand-100/30 px-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 ring-transparent focus:ring-brand-400 focus:bg-cream-50 outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
            Card Number
          </label>
          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              value={number}
              onChange={(e) => setNumber(formatCardNumber(e.target.value))}
              placeholder="1234 5678 9012 3456"
              className="w-full border border-black  rounded-xl bg-brand-100/30 pl-4 pr-12 py-3 text-ink placeholder:text-ink-soft/50 ring-1 ring-transparent focus:ring-brand-400 focus:bg-cream-50 outline-none transition-all tabular-nums tracking-wide"
            />
            <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft/60" strokeWidth={2} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
              Expiry
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={expiry}
              onChange={(e) => setExpiry(formatExpiry(e.target.value))}
              placeholder="MM/YY"
              className="w-full border border-black  rounded-xl bg-brand-100/30 px-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 ring-transparent focus:ring-brand-400 focus:bg-cream-50 outline-none transition-all tabular-nums"
            />
          </div>
          <div>
            <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
              CVV
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={cvv}
              onChange={(e) =>
                setCvv(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              placeholder="123"
              className="w-full border border-black  rounded-xl bg-brand-100/30 px-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 ring-transparent focus:ring-brand-400 focus:bg-cream-50 outline-none transition-all tabular-nums"
            />
          </div>
        </div>

        <p className="flex items-center gap-1.5 text-xs text-ink-soft/70 pt-1">
          <Lock className="h-3 w-3" strokeWidth={2} />
          Encrypted & secure. Your card will be charged R{total}.
        </p>
      </form>

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={onPrev}
          disabled={processing}
          className="inline-flex items-center rounded-full border border-ink/15 bg-cream-50 px-6 py-3 text-sm font-medium text-ink hover:bg-brand-100/40 transition-colors disabled:opacity-40"
        >
          Previous
        </button>
        <button
          onClick={handleConfirm}
          disabled={!isValid || processing}
          className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-medium text-cream-50 shadow-sm shadow-brand-500/20 hover:bg-brand-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {processing ? (
            <>
              <span className="h-4 w-4 rounded-full border-2 border-cream-50/40 border-t-cream-50 animate-spin" />
              Processing…
            </>
          ) : (
            <>Pay R{total}</>
          )}
        </button>
      </div>
    </div>
  );
}