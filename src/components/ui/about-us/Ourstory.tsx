import React from "react";
import { Cpu, Briefcase, Globe, Award, Utensils, ShieldCheck } from "lucide-react";

export default function OurStory() {
  const points = [
    {
      num: "01",
      title: "Foundation in Information Technology Services",
      subtitle: "The Early Years",
      icon: <Cpu className="w-5 h-5" />,
      color: "border-orange-500 bg-orange-50/50 text-[#e55b13]",
      desc: "IM Integrated Multiservices began its journey as a high-performance Information Technology services company, delivering technology-driven solutions to leading telecom and enterprise organizations. Over these early years, we successfully managed critical business processes and built a strong foundation of operational excellence, compliance, and customer trust.",
      metric: "Telecom & Enterprise Grade"
    },
    {
      num: "02",
      title: "Expansion into Consulting & Advisory",
      subtitle: "2013 onwards",
      icon: <Briefcase className="w-5 h-5" />,
      color: "border-blue-800 bg-blue-50/30 text-brand-blue-800",
      desc: "Recognizing the evolving operational challenges of scaling organizations, we diversified into business consulting and advisory services in 2013. We guided companies to streamline operations, optimize workflows, and build multi-market growth strategies.",
      metric: "Workflow Streamlining & Growth"
    },
    {
      num: "03",
      title: "International Trade & Food Sourcing",
      subtitle: "2016",
      icon: <Globe className="w-5 h-5" />,
      color: "border-emerald-600 bg-emerald-50/30 text-emerald-700",
      desc: "Capitalizing on emerging transcontinental trade corridors, the group entered international trade, export-import operations, and premium food manufacturing. This pivotal shift established our physical presence and offices in Dubai, UAE, and Madagascar, opening direct trade links for agricultural sourcing.",
      metric: "Dubai & Madagascar Footprint"
    },
    {
      num: "04",
      title: "Multi-Sector Diversification",
      subtitle: "2017 - 2024",
      icon: <Award className="w-5 h-5" />,
      color: "border-purple-600 bg-purple-50/30 text-purple-700",
      desc: "The group accelerated its expansion by launching premium ventures across high-value sectors, including travel & tourism (IM Destinations), portside cargo quality inspections, film/media production, corporate legal compliance, and regional industrial manufacturing.",
      metric: "Aesthetic Tourism & Quality Audits"
    },
    {
      num: "05",
      title: "Logistics Expansion & Mokshamrit Launch",
      subtitle: "2025 - 2026",
      icon: <Utensils className="w-5 h-5" />,
      color: "border-rose-600 bg-rose-50/30 text-rose-700",
      desc: "Our latest expansion brings high-end logistics operations to Maharashtra, India. Under our new brand name 'Mokshamrit', we have entered trading, cold-chain logistics, and farm-direct supply chains of fresh premium fruits, organic vegetables, and agricultural commodities, ensuring uncompromised preservation from field to market.",
      metric: "Fresh Agro-Chain & Cold Transit"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
      <div className="absolute right-0 top-1/4 w-[350px] h-[350px] bg-[#e55b13]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl text-left mb-20 space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#e55b13] font-bold block">
            THE GROUP EVOLUTION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-brand-blue-800 tracking-tight leading-none">
            Our Story: Building Businesses Since 2000s
          </h2>
          <div className="w-20 h-1 bg-[#e55b13]" />
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed font-light">
            IM Integrated Multiservices began as a specialized technological desk and evolved into a highly diversified, multinational business group with uncompromised standards.
          </p>
        </div>

        {/* Step-by-Step Point-to-Point Layout */}
        <div className="space-y-12">
          {points.map((point, index) => {
            const isEven = index % 2 === 1;
            return (
              <div 
                key={point.num}
                className="relative p-8 sm:p-10 rounded-3xl border border-gray-150 shadow-sm hover:shadow-md transition-all duration-300 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-start group"
              >
                {/* Number Flag + Icon column */}
                <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-start gap-4 lg:space-y-4">
                  <div className="text-5xl sm:text-6xl font-black font-sans text-gray-150 tracking-tight select-none">
                    {point.num}
                  </div>
                  <div className={`p-3 rounded-2xl border ${point.color} shrink-0`}>
                    {point.icon}
                  </div>
                  <div className="hidden lg:block">
                    <span className="text-[10px] font-bold uppercase font-mono tracking-widest text-[#e55b13]">
                      {point.subtitle}
                    </span>
                  </div>
                </div>

                {/* Content column */}
                <div className="lg:col-span-6 space-y-3">
                  <div className="lg:hidden">
                    <span className="text-[10px] font-bold uppercase font-mono tracking-widest text-[#e55b13]">
                      {point.subtitle}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-brand-blue-800 tracking-tight font-sans">
                    {point.title}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                    {point.desc}
                  </p>
                </div>

                {/* Meta Badge column */}
                <div className="lg:col-span-3 h-full lg:flex lg:flex-col lg:justify-between lg:items-end lg:text-right pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-gray-100 lg:pl-6">
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 font-bold block">
                      Core Strength
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-brand-blue-800 font-sans block">
                      {point.metric}
                    </span>
                  </div>
                  <div className="hidden lg:block text-[10px] text-gray-300 font-mono">
                    IM_SEC_0{point.num}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
