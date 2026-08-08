import React from "react";

export default function GroupStatsSection() {
  const stats = [
    {
      value: "10+",
      desc: "Business units driving market-leading enterprises across diverse sectors globally",
    },
    {
      value: "5+",
      desc: "Countries with direct operations including India, UAE, UK, Indonesia, and Madagascar",
    },
    {
      value: "1,000+",
      desc: "Corporate clients served, including top-tier multinationals and government entities",
    },
    {
      value: "6+",
      desc: "Core global industries including logistics, food processing, and corporate advisory",
    },
  ];

  return (
    <section className="bg-white py-16 md:py-24 border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Corporate Narrative */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#e55b13] font-bold block">
                IM IMPACT
              </span>
              <div className="w-16 h-[3px] bg-[#e55b13]" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-bold text-brand-blue-900 leading-tight tracking-tight">
              Powering the success of global industry leaders
            </h2>
            
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed max-w-xl font-sans">
              IM Integrated Multiworks' comprehensive, multi-sector services combine end-to-end supply chain logistics, deep domain expertise, and robust cross-border compliance foundations to deliver superior business outcomes with speed and precision.
            </p>
          </div>

          {/* Right Column: 2x2 Stats Grid (Exactly like the EXL impact reference image) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="bg-[#f5f6f8] p-8 sm:p-10 flex flex-col justify-between min-h-[180px] sm:min-h-[200px] transition-all duration-300 hover:bg-[#ebedf1] group cursor-pointer"
              >
                <span className="text-5xl sm:text-6xl font-display font-bold text-[#e55b13] tracking-tight block mb-4 transition-transform duration-300 group-hover:scale-102">
                  {stat.value}
                </span>
                <p className="text-xs sm:text-sm text-gray-800 font-medium font-sans leading-relaxed">
                  {stat.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
