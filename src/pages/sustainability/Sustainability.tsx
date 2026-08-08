import React from "react";
import { Leaf, HeartHandshake, ShieldCheck } from "lucide-react";

export default function Sustainability() {
  const objectives = [
    {
      title: "Decarbonizing Transcontinental Logistics",
      focus: "Environmental Commitment",
      icon: Leaf,
      color: "emerald",
      details: "IM Logistics is continuously modernizing its maritime and road transport setups. We commit to introducing 100% certified zero-emission reefers inside major EU routes, optimizing route navigation using AI meteorological indices, and achieving carbon neutrality across our global operations by 2032.",
      metric: "Target: 100% Offset of Sea-Freight Emissions"
    },
    {
      title: "Direct Sourcing and Community Equity",
      focus: "Social Responsibility",
      icon: HeartHandshake,
      color: "blue",
      details: "Through IM Foods India and East African trade corridors, we operate a direct-contracting framework. By guaranteeing immediate, transparent financial payments to farmers and regional communities in Toamasina (Madagascar) and Indore (India), we eliminate predatory brokers and nurture local health and education infrastructures.",
      metric: "Over 2,500 local sourcing families empowered"
    },
    {
      title: "Rigorous Board Auditing and Integrity",
      focus: "Corporate Governance",
      icon: ShieldCheck,
      color: "amber",
      details: "We align all subsidiaries with our Central Ethical Charter. This includes regular external financial accounting audits, strict anti-bribery parameters across shipping port terminals, and maintaining accredited ISO 17020 and ISO 22000 quality systems.",
      metric: "100% compliant with UK and UAE corporate laws"
    }
  ];

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-brand-blue-950 py-20 text-white overflow-hidden border-b border-brand-gold-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
            Institutional ESG Commitments
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">Sustainability & ESG</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Integrating robust environmental goals, direct sourcing community equity, and rigorous governance metrics across all group companies.
          </p>
        </div>
      </section>

      {/* ESG Pillars Segment */}
      <section className="py-20 bg-white border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Our Triple Bottom Line</span>
            <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">ESG Performance Objectives</h2>
            <p className="text-xs text-gray-500 font-mono mt-2">Audited continuously according to international sustainability standards</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {objectives.map((obj, idx) => {
              const IconComp = obj.icon;
              return (
                <div key={idx} className="p-8 bg-brand-charcoal-50 rounded-2xl border border-brand-charcoal-100 flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                  <div className="space-y-4">
                    <div className="p-3 bg-brand-blue-900 text-brand-gold-300 rounded-xl w-12 h-12 flex items-center justify-center border border-brand-blue-800">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-brand-gold-500 font-bold block">{obj.focus}</span>
                    <h3 className="text-lg font-display font-bold text-brand-blue-800 leading-snug">{obj.title}</h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-light">{obj.details}</p>
                  </div>
                  <div className="border-t border-brand-charcoal-100 pt-4 mt-6">
                    <span className="text-[10px] font-mono uppercase text-gray-400 block font-semibold">ESG Metric Audit</span>
                    <p className="text-xs font-semibold text-brand-blue-950 mt-1">{obj.metric}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Community Development Case Study */}
      <section className="py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 sm:p-12 rounded-2xl border border-brand-charcoal-100 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-4 shrink-0">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-blue-800">The Sourcing Trust Pledge</h3>
              <p className="text-xs text-gray-400 mt-2 font-light">Direct contract farming operations and standard clean audits in India and East Africa.</p>
            </div>
            
            <div className="md:col-span-8 space-y-4 text-xs text-gray-500 leading-relaxed font-light">
              <p>
                In emerging commodity markets, traditional supply systems rely on long networks of intermediary brokers. This often dilutes crop quality and limits the financial compensation reaching local families. IM Foods India works directly with local farming cooperatives, coordinating clean sorting and high-capacity optical mills.
              </p>
              <p>
                By providing immediate capital payments and deploying direct bank transfers, we secure financial integrity, reduce regional trade disputes, and supply global supermarket channels with premium agricultural grade pulses and grains conforming strictly with ISO food safety codes.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
