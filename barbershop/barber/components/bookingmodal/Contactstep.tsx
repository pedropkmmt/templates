"use client";

import { useState } from "react";
import { User, Mail, Phone } from "lucide-react";
import type { BookingState } from "./Bookingmodal";
import StepHeader from "./Stepheader";

export type Contact = {
  name: string;
  email: string;
  phone: string;
};

function formatPhone(v: string) {
  // Keep leading + if present, strip other non-digits
  const hasPlus = v.trim().startsWith("+");
  const digits = v.replace(/\D/g, "").slice(0, 15);
  return hasPlus ? `+${digits}` : digits;
}

type Props = {
  booking: BookingState;
  initial: Contact;
  onSubmit: (c: Contact) => void;
  onPrev: () => void;
};

export default function ContactStep({ booking, initial, onSubmit, onPrev }: Props) {
  const [name, setName] = useState(initial.name);
  const [email, setEmail] = useState(initial.email);
  const [phone, setPhone] = useState(initial.phone);
  const [touched, setTouched] = useState({ name: false, email: false, phone: false });

  const nameValid = name.trim().length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneDigits = phone.replace(/\D/g, "");
  const phoneValid = phoneDigits.length >= 7 && phoneDigits.length <= 15;

  const isValid = nameValid && emailValid && phoneValid;

  const handleContinue = () => {
    setTouched({ name: true, email: true, phone: true });
    if (!isValid) return;
    onSubmit({ name: name.trim(), email: email.trim(), phone: phone.trim() });
  };

  const fieldRing = (valid: boolean, isTouched: boolean) =>
    isTouched && !valid
      ? "ring-red-400/60 focus:ring-red-400"
      : "ring-transparent focus:ring-brand-400";

  return (
    <div>
      <StepHeader current={5} total={6} title="Your Details" />

      <p className="text-sm text-ink-soft -mt-4 mb-7 max-w-md">
        So we know who&apos;s dropping by for a{" "}
        {booking.service?.name.toLowerCase() ?? "cut"} with{" "}
        {booking.barber?.name ?? "us"}.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleContinue();
        }}
        className="space-y-5"
      >
        {/* Name */}
        <div>
          <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
            Full Name
          </label>
          <div className="relative">
            <User
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft/60"
              strokeWidth={2}
            />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              placeholder="Your name"
              autoComplete="name"
              className={`w-full rounded-xl bg-brand-100/30 pl-11 pr-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 focus:bg-cream-50 outline-none transition-all ${fieldRing(
                nameValid,
                touched.name
              )}`}
            />
          </div>
          {touched.name && !nameValid && (
            <p className="text-xs text-red-500/90 mt-1.5 ml-1">
              Please enter your name.
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
            Email
          </label>
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft/60"
              strokeWidth={2}
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              placeholder="you@example.com"
              autoComplete="email"
              className={`w-full rounded-xl bg-brand-100/30 pl-11 pr-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 focus:bg-cream-50 outline-none transition-all ${fieldRing(
                emailValid,
                touched.email
              )}`}
            />
          </div>
          {touched.email && !emailValid && (
            <p className="text-xs text-red-500/90 mt-1.5 ml-1">
              Please enter a valid email.
            </p>
          )}
          {emailValid && (
            <p className="text-xs text-ink-soft/70 mt-1.5 ml-1">
              We&apos;ll send your confirmation here.
            </p>
          )}
        </div>

        {/* Phone */}
        <div>
          <label className="block text-[11px] tracking-[0.2em] uppercase text-ink-soft/80 font-medium mb-2">
            Phone
          </label>
          <div className="relative">
            <Phone
              className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-soft/60"
              strokeWidth={2}
            />
            <input
              type="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(formatPhone(e.target.value))}
              onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
              placeholder="+27 82 123 4567"
              autoComplete="tel"
              className={`w-full rounded-xl bg-brand-100/30 pl-11 pr-4 py-3 text-ink placeholder:text-ink-soft/50 ring-1 focus:bg-cream-50 outline-none transition-all tabular-nums ${fieldRing(
                phoneValid,
                touched.phone
              )}`}
            />
          </div>
          {touched.phone && !phoneValid && (
            <p className="text-xs text-red-500/90 mt-1.5 ml-1">
              Please enter a valid phone number.
            </p>
          )}
        </div>
      </form>

      {/* Footer */}
      <div className="mt-9 flex items-center justify-between gap-3">
        <button
          onClick={onPrev}
          className="inline-flex items-center rounded-full border border-ink/15 bg-cream-50 px-6 py-3 text-sm font-medium text-ink hover:bg-brand-100/40 transition-colors"
        >
          Previous
        </button>
        <button
          onClick={handleContinue}
          disabled={!isValid}
          className="group inline-flex items-center gap-2 rounded-full bg-brand-500 px-7 py-3 text-sm font-medium text-cream-50 shadow-sm shadow-brand-500/20 hover:bg-brand-600 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue to payment
        </button>
      </div>
    </div>
  );
}