import React from "react";
import { 
  Milestone, 
  Flag, 
  Compass, 
  Calendar, 
  ChevronRight, 
  Cpu, 
  Briefcase, 
  Film, 
  Globe, 
  ShieldCheck, 
  Utensils, 
  Star,
  Sparkles
} from "lucide-react";

export default function LeadershipTimeline() {
  const milestones = [
    {
      year: "Early Years",
      title: "Information Technology Beginnings",
      desc: "Began journey as an IT services company, delivering technology-driven solutions and enterprise process management to leading telecom and enterprise organizations.",
      icon: <Cpu className="w-4 h-4 text-white" />,
      tag: "FOUNDATION"
    },
    {
      year: "2013",
      title: "Business Consulting Expansion",
      desc: "Expanded into business consulting and advisory services, helping companies streamline operations, improve efficiency, and accelerate growth.",
      icon: <Briefcase className="w-4 h-4 text-white" />,
      tag: "CONSULTING"
    },
    {
      year: "2014",
      title: "Launch of Media Production Venture",
      desc: "Launched a specialized Media & Film Production venture, delivering premium content and visual storytelling formats.",
      icon: <Film className="w-4 h-4 text-white" />,
      tag: "MEDIA"
    },
    {
      year: "2016",
      title: "Export-Import Operations & Food Processing",
      desc: "Entered export-import operations and food manufacturing. Established vital international business operations in Dubai and Madagascar.",
      icon: <Globe className="w-4 h-4 text-white" />,
      tag: "GLOBAL TRADE"
    },
    {
      year: "2017",
      title: "Entry into Travel & Tourism",
      desc: "Launched IM Destinations, expanding the group's footprint into bespoke travel management and international tourism.",
      icon: <Compass className="w-4 h-4 text-white" />,
      tag: "HOSPITALITY"
    },
    {
      year: "2019",
      title: "Packaged Foods & Technical Audits",
      desc: "Expanded operations into Packaged Food Manufacturing and premium portside Technical Inspection Services.",
      icon: <ShieldCheck className="w-4 h-4 text-white" />,
      tag: "COMPLIANCE"
    },
    {
      year: "2021",
      title: "North-East Manufacturing & Corporate Services",
      desc: "Established manufacturing operations in the North-East. Simultaneously launched high-value Digital Production and Corporate Consulting businesses.",
      icon: <Milestone className="w-4 h-4 text-white" />,
      tag: "DIVERSIFICATION"
    },
    {
      year: "2022–2024",
      title: "Strategic International Expansion",
      desc: "Scaled diversified business units across international markets through strategic joint ventures, investments, and supply partnerships.",
      icon: <Star className="w-4 h-4 text-white" />,
      tag: "SCALE"
    },
    {
      year: "2026",
      title: "Mokshamrit & Maharashtra Logistics",
      desc: "Launched logistics operations in Maharashtra. Expanded into Fresh Fruits, Vegetables, Trading, and Agricultural Businesses through the specialized Mokshamrit brand.",
      icon: <Utensils className="w-4 h-4 text-white" />,
      tag: "AGRICULTURE & LOGISTICS"
    },
    {
      year: "Today",
      title: "Multinational Conglomerate",
      desc: "Operating as a premier diversified group with deep interests in Logistics, Tourism, Food Processing, Consulting, Inspection, Manufacturing, Trading, and Media Solutions.",
      icon: <Sparkles className="w-4 h-4 text-white" />,
      tag: "INTEGRATED MULTIWORKS"
    }
  ];

  return (
    <section className="w-full bg-[#fcfbfc] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none border-t border-gray-100">
      
      {/* Background ambient lighting */}
      <div className="absolute left-[10%] top-1/4 w-[300px] h-[300px] bg-[#428ED4]/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute right-[5%] bottom-1/4 w-[400px] h-[400px] bg-purple-50 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-24 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-100/50 text-[#e55b13] text-xs font-mono font-bold uppercase tracking-wider">
            <Milestone className="w-3.5 h-3.5 text-[#e55b13]" />
            <span>ESTABLISHED CHRONICLE</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1c0c3a] font-sans leading-none">
            Our Evolutionary Timeline
          </h2>
          
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-2xl mx-auto font-sans">
            How our leadership team steered a boutique trading operation into a transcontinental logistics power.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="relative max-w-5xl mx-auto">
          
          {/* Central Vertical Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#e55b13]/80 via-[#428ED4]/60 to-gray-200 transform sm:-translate-x-1/2" />

          {/* Timeline Cards Stack */}
          <div className="space-y-12 sm:space-y-16">
            {milestones.map((mil, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className={`relative flex flex-col sm:flex-row items-stretch w-full ${isEven ? "sm:flex-row-reverse" : ""}`}
                >
                  
                  {/* Circle Checkpoint Pin */}
                  <div className="absolute left-4 sm:left-1/2 top-4 w-9 h-9 rounded-full bg-[#1c0c3a] border-4 border-white shadow-md flex items-center justify-center transform -translate-x-1/2 z-10">
                    {mil.icon}
                  </div>

                  {/* Left spacing for small screens, exact col layouts for desktop */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:px-10 flex flex-col justify-center text-left">
                    <div className={`p-6 sm:p-8 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-gray-200/80 transition-all duration-300 relative ${isEven ? "sm:text-left" : "sm:text-right"}`}>
                      
                      {/* Year badge */}
                      <span className="inline-block text-lg font-black text-[#e55b13] font-mono mb-2">
                        {mil.year}
                      </span>

                      {/* Header Title */}
                      <h3 className="text-lg sm:text-xl font-bold text-[#1c0c3a] font-sans tracking-tight mb-2">
                        {mil.title}
                      </h3>

                      {/* Sub-tag */}
                      <span className="inline-block text-[9px] font-black text-[#428ED4] bg-[#428ED4]/10 border border-[#428ED4]/20 px-2.5 py-0.5 rounded-full font-mono mb-4 tracking-wider">
                        {mil.tag}
                      </span>

                      {/* Description copy */}
                      <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                        {mil.desc}
                      </p>

                    </div>
                  </div>

                  {/* Empty counterpart placeholder block for perfect spacing on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
