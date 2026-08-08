import React from "react";
import { TIMELINE_EVENTS } from "../../../data";

export default function JourneyTimeline() {
  return (
    <section className="py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Corporate Genesis</span>
          <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Growth Journey Timeline</h2>
        </div>

        <div className="max-w-3xl mx-auto relative border-l-2 border-brand-blue-100 pl-8 space-y-12 py-4">
          {TIMELINE_EVENTS.map((evt, idx) => (
            <div key={idx} className="relative">
              {/* Glowing Dot on Timeline Line */}
              <div className="absolute -left-[41px] top-1 w-4 h-4 rounded-full bg-brand-gold-500 border-4 border-white shadow-sm" />
              
              <span className="text-sm font-mono font-bold text-brand-gold-500 uppercase tracking-wider">
                {evt.year}
              </span>
              <h3 className="text-lg font-display font-semibold text-brand-blue-800 mt-1">
                {evt.title}
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                {evt.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
