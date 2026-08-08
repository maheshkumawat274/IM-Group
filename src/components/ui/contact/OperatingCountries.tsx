import React from "react";
import { OFFICE_LOCATIONS } from "../../../data";

export default function OperatingCountries() {
  return (
    <div className="lg:col-span-5 space-y-6">
      <div>
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-medium">Headquarters Directories</span>
        <h2 className="text-2xl font-display font-bold text-brand-blue-800 mt-1 mb-6">Our Operating Countries</h2>
      </div>
      
      <div className="space-y-4">
        {OFFICE_LOCATIONS.map((loc, idx) => (
          <div key={idx} className="p-6 bg-white border border-brand-charcoal-100 rounded-2xl flex items-center justify-between shadow-sm hover:shadow transition-shadow">
            <div>
              <h4 className="text-base font-bold font-display text-brand-blue-800">{loc.country}</h4>
              <p className="text-xs text-gray-500 font-mono mt-1 uppercase tracking-wider">{loc.city}</p>
            </div>
            <span className="w-2 h-2 rounded-full bg-brand-gold-500 animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
