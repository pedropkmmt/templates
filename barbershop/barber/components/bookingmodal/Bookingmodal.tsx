"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import BarberStep from "./Barberstep";
import ServiceStep from "./Servicestep";
import DateStep from "./Datestep";
import TimeStep from "./Timestep";
import ContactStep, { type Contact } from "./Contactstep";
import PaymentStep from "./Paymentstep";
import SuccessStep from "./Successstep";

export type Barber = {
  id: string;
  name: string;
  tagline: string;
  avatar: string;
};

export type Service = {
  id: string;
  name: string;
  price: number;
  icon: "scissors" | "beard" | "razor" | "leaf";
};

export type BookingState = {
  barber: Barber | null;
  service: Service | null;
  date: Date | null;
  time: string | null;
  contact: Contact;
};

const EMPTY_CONTACT: Contact = { name: "", email: "", phone: "" };

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function BookingModal({ open, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingState>({
    barber: null,
    service: null,
    date: null,
    time: null,
    contact: EMPTY_CONTACT,
  });

  // Lock body scroll when open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const handleClose = () => {
    onClose();
    // Reset after animation
    setTimeout(() => {
      setStep(1);
      setBooking({
        barber: null,
        service: null,
        date: null,
        time: null,
        contact: EMPTY_CONTACT,
      });
    }, 300);
  };

  const next = () => setStep((s) => Math.min(s + 1, 7));
  const prev = () => setStep((s) => Math.max(s - 1, 1));

  const update = <K extends keyof BookingState>(key: K, value: BookingState[K]) =>
    setBooking((b) => ({ ...b, [key]: value }));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6"
      aria-modal="true"
      role="dialog"
    >
      {/* Backdrop  */}
      <div
        className="absolute inset-0 bg-white/60 backdrop-blur-[2px]"
        onClick={handleClose}
      />

      {/* Card */}
      <div className="relative w-full max-w-[620px] max-h-[92vh] overflow-y-auto bg-red-50 rounded-[28px] shadow-2xl shadow-ink/20 ring-1 ring-ink/5">
        {/* Close button */}
        {step !== 7 && (
          <button
            onClick={handleClose}
            aria-label="Close"
            className="absolute top-5 right-5 h-9 w-9 rounded-full flex items-center justify-center text-ink-soft hover:text-ink hover:bg-brand-100/50 transition-colors z-10"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        )}

        <div className="p-7 md:p-10">
          {step === 1 && (
            <BarberStep
              selected={booking.barber}
              onSelect={(b) => update("barber", b)}
              onNext={next}
              onClose={handleClose}
            />
          )}
          {step === 2 && (
            <ServiceStep
              selected={booking.service}
              onSelect={(s) => update("service", s)}
              onNext={next}
              onPrev={prev}
            />
          )}
          {step === 3 && (
            <DateStep
              selected={booking.date}
              onSelect={(d) => update("date", d)}
              onNext={next}
              onPrev={prev}
            />
          )}
          {step === 4 && (
            <TimeStep
              booking={booking}
              selected={booking.time}
              onSelect={(t) => update("time", t)}
              onNext={next}
              onPrev={prev}
            />
          )}
          {step === 5 && (
            <ContactStep
              booking={booking}
              initial={booking.contact}
              onSubmit={(c) => {
                update("contact", c);
                next();
              }}
              onPrev={prev}
            />
          )}
          {step === 6 && (
            <PaymentStep
              booking={booking}
              onConfirm={next}
              onPrev={prev}
            />
          )}
          {step === 7 && (
            <SuccessStep booking={booking} onClose={handleClose} />
          )}
        </div>
      </div>
    </div>
  );
}