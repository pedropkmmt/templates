import { Sparkles } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="w-full bg-black py-2 text-center text-xs text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-6 tracking-wider">
        <Sparkles className="h-3.5 w-3.5" />
        <span>ONLY THIS MONTH 20% DISCOUNT ON ALL SERVICES</span>
        <Sparkles className="h-3.5 w-3.5" />
      </div>
    </div>
  );
}
