import React from "react";
import { Eye, Target, Sparkles } from "lucide-react";

export default function VisionMission() {
  return (
    <section className="py-24 bg-brand-charcoal-50 border-b border-brand-charcoal-100 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(#e55b1305_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] h-[300px] bg-brand-gold-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header Badge */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100/80 text-xs font-bold text-[#e55b13] font-mono tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR GUIDING PRINCIPLES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-brand-blue-800 tracking-tight leading-tight">
            Vision &amp; Mission Statements
          </h2>
          <p className="text-sm text-gray-500 leading-relaxed max-w-xl mx-auto">
            Anchored in trust, driven by absolute compliance, and built to create sustainable, long-term global impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          
          {/* Vision Statement Card */}
          <div className="relative group p-8 sm:p-10 bg-white rounded-3xl border border-gray-150/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-[#e55b13] rounded-t-3xl" />
            <div className="space-y-6">
              <div className="inline-flex p-4 rounded-2xl bg-orange-50 border border-orange-100 text-[#e55b13]">
                <Eye className="w-7 h-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-sans text-brand-blue-800 tracking-tight">
                  Vision Statement
                </h3>
                <p className="text-base text-gray-600 leading-relaxed font-normal">
                  To build a globally respected business group that creates sustainable value through innovation, diversification, and excellence across industries and international markets.
                </p>
              </div>
            </div>
            <div className="pt-8 text-xs font-bold text-[#e55b13] font-mono tracking-widest uppercase flex items-center gap-2">
              <span>Future-Facing Outlook</span>
              <span className="w-8 h-[1px] bg-orange-200" />
            </div>
          </div>

          {/* Mission Statement Card */}
          <div className="relative group p-8 sm:p-10 bg-white rounded-3xl border border-gray-150/80 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-blue-900 rounded-t-3xl" />
            <div className="space-y-6">
              <div className="inline-flex p-4 rounded-2xl bg-blue-50 border border-blue-100 text-brand-blue-800">
                <Target className="w-7 h-7" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-bold font-sans text-brand-blue-800 tracking-tight">
                  Mission Statement
                </h3>
                <p className="text-base text-gray-600 leading-relaxed font-normal">
                  To deliver world-class products and services, foster long-term partnerships, and drive responsible business growth while contributing to economic development across the regions we serve.
                </p>
              </div>
            </div>
            <div className="pt-8 text-xs font-bold text-brand-blue-800 font-mono tracking-widest uppercase flex items-center gap-2">
              <span>Operational Directive</span>
              <span className="w-8 h-[1px] bg-blue-200" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
