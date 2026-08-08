import React from "react";
import { Users, Award, HeartHandshake, TrendingUp } from "lucide-react";

export default function ValuesGrid() {
  const values = [
    {
      title: "Transnational Synergy",
      icon: Users,
      description: "Harnessing the collective wisdom and geographic distribution of our operating companies to deliver cross-border advantages."
    },
    {
      title: "Absolute Safety & Compliance",
      icon: Award,
      description: "Operating certified safe workflows, standard quarantine audits, and conforming strictly with international legal architectures."
    },
    {
      title: "Ethical Integrity",
      icon: HeartHandshake,
      description: "Forming direct-contracting frameworks with local farming communities, eliminating exploitation, and providing clean corporate reporting."
    },
    {
      title: "Pioneering Innovation",
      icon: TrendingUp,
      description: "Investing continuously in cold-chain telemetry, AI grain sortation, and next-generation cloud logistics ERPs."
    }
  ];

  return (
    <section className="py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Our Shared Philosophy</span>
          <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Core Corporate Values</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, idx) => {
            const Icon = v.icon;
            return (
              <div key={idx} className="p-6 bg-white border border-brand-charcoal-100 rounded-2xl hover:border-brand-gold-500 hover:shadow-lg transition-all duration-300">
                <div className="p-3 bg-brand-blue-50 text-brand-blue-600 rounded-xl w-12 h-12 flex items-center justify-center mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-display font-semibold text-brand-blue-800">{v.title}</h3>
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                  {v.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
