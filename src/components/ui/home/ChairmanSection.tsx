import React from "react";
import { Quote } from "lucide-react";

export default function ChairmanSection() {
  return (
    <section className="bg-gradient-corporate py-20 border-b border-white/5 relative overflow-hidden">
      <div className="absolute -left-32 -top-32 w-96 h-96 rounded-full bg-brand-gold-500/5 blur-3xl" />
      <div className="absolute -right-32 -bottom-32 w-96 h-96 rounded-full bg-brand-blue-500/5 blur-3xl" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative">
        <Quote className="w-16 h-16 text-brand-gold-500/20 mx-auto mb-6" />
        <span className="text-xs uppercase font-mono tracking-[0.25em] text-brand-gold-300 font-semibold">
          CHAIRMAN & MANAGING DIRECTOR ADDRESS
        </span>
        <h2 className="text-3xl sm:text-4xl font-display font-medium text-white mt-4 mb-8">
          Leading Businesses Beyond Borders
        </h2>
        <blockquote className="text-lg sm:text-xl lg:text-2xl font-light text-gray-300 leading-relaxed font-sans max-w-4xl mx-auto">
          "At IM Integrated MultiWorks, our corporate vision transcends conventional market parameters. By harmonizing global shipping cold chains, state-of-the-art agricultural processing, and premium legal structuring, we construct trade corridors that deliver enduring, ethical value. We do not just build services—we cultivate transnational partnerships anchored on absolute institutional trust."
        </blockquote>
        <div className="mt-8 border-t border-white/10 pt-6 inline-block">
          <p className="text-sm font-semibold tracking-wider text-brand-gold-300 uppercase font-mono">Executive Board of Directors</p>
          <p className="text-xs text-gray-400 mt-1 font-mono">IM Integrated MultiWorks Group Ltd.</p>
        </div>
      </div>
    </section>
  );
}
