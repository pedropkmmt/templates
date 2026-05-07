import { Sparkles } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="w-full bg-charcoal py-2 text-center text-[11px] text-warm">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 tracking-[0.25em]">
        <Sparkles className="h-3 w-3 text-champagne" />
        <span>Bookings Availible</span>
        <Sparkles className="h-3 w-3 text-champagne" />
      </div>
    </div>
  );
}
