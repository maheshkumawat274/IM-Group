import React from "react";
import { Compass, Lightbulb, Workflow, Scale } from "lucide-react";

export default function LeadershipPrinciples() {
  const principles = [
    {
      icon: <Workflow className="w-6 h-6 text-[#e55b13]" />,
      title: "Operational Agility",
      desc: "Evolving operating models rapidly to bypass geopolitical frictions, customs constraints, and localized supply chain disruptions with asset-backed durability."
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-[#e55b13]" />,
      title: "Pragmatic Intelligence",
      desc: "Deploying deep neural networks and automated computer vision sorters not to simulate progress, but to capture real, verifiable custom compliance and quality metrics."
    },
    {
      icon: <Compass className="w-6 h-6 text-[#e55b13]" />,
      title: "Corridor Sourcing",
      desc: "Creating tax-efficient and legally synchronized maritime freight lanes bridging East Africa, India, Southeast Asia, and European retail hubs."
    },
    {
      icon: <Scale className="w-6 h-6 text-[#e55b13]" />,
      title: "Ethical Stewardship",
      desc: "Sustaining ethical direct-to-farm trade corridors to ensure equitable compensation, organic safety standards, and ESG metrics for absolute compliance."
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b from-white to-[#fdfdfd] py-16 sm:py-20 border-t border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map((p, idx) => (
            <div 
              key={idx} 
              className="p-6 sm:p-8 bg-white border border-gray-100/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 text-left flex flex-col space-y-4"
            >
              <div className="p-3 w-fit rounded-lg bg-orange-50 border border-orange-100">
                {p.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1c0c3a] font-sans">
                {p.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
