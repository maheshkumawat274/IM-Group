import React from "react";
import { Star, UserCheck } from "lucide-react";

export default function CareerSidebar() {
  return (
    <div className="lg:col-span-5 space-y-8">
      <div className="p-6 bg-white border border-brand-charcoal-100 rounded-2xl space-y-4">
        <div className="p-2 bg-amber-50 text-brand-gold-500 rounded-lg w-10 h-10 flex items-center justify-center">
          <Star className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-display font-semibold text-brand-blue-800">
          Life at IM MultiWorks
        </h3>
        <p className="text-xs text-gray-500 leading-relaxed font-light">
          We empower autonomous thinkers and cross-border specialists. Working inside IM Group means collaborating with colleagues across London, Dubai, Mumbai, and East Africa, handling physical cold-chain cargos or legal structuring frameworks. We reward performance with swift upward mobilities.
        </p>
      </div>

      <div className="p-6 bg-brand-blue-900 text-white rounded-2xl border border-brand-gold-500/10 space-y-4">
        <div className="p-2 bg-white/5 text-brand-gold-300 rounded-lg w-10 h-10 flex items-center justify-center">
          <UserCheck className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-display font-semibold text-brand-gold-300">
          Graduate Strategy Track
        </h3>
        <p className="text-xs text-gray-300 leading-relaxed font-light">
          Our 18-month rotational training program recruits exceptionally gifted graduates of economics, corporate finance, and logistics engineering. Recruits participate in real-world assignments at multiple sovereignties, learning the mechanics of transcontinental bulk commodity trading.
        </p>
      </div>
    </div>
  );
}
