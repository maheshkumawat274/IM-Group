import React from "react";
import { Building2 } from "lucide-react";

export default function LeadershipBoard() {
  const leadership = [
    {
      name: "Pradeep Nair",
      role: "Founder & Group Managing Director",
      bio: "Highly respected corporate leader with over 20 years of transcontinental trading, cold-chain logistics, and multi-sector investment expertise."
    },
    {
      name: "S. Raghavan",
      role: "Executive Director - Legal & Corporate Services",
      bio: "Advises on multi-jurisdictional tax compliance, corporate restructuring, and global mergers and acquisitions."
    },
    {
      name: "Amit K. Sharma",
      role: "Chief of Global Sourcing & Agro-Operations",
      bio: "Coordinates IM Foods India contract-farming programs, state-of-the-art sorting mills, and EU compliance exports."
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Executive Leadership</span>
          <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Board of Directors</h2>
          <p className="text-xs text-gray-500 font-mono mt-2">Guiding IM Integrated MultiWorks Group with institutional discipline</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {leadership.map((leader, idx) => (
            <div key={idx} className="bg-brand-charcoal-50 p-8 rounded-2xl border border-brand-charcoal-100 flex flex-col justify-between">
              <div>
                <div className="w-16 h-16 bg-brand-blue-900 rounded-full border border-brand-gold-500/30 flex items-center justify-center mb-6 text-brand-gold-300">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-semibold text-brand-blue-800">{leader.name}</h3>
                <span className="text-xs font-mono text-brand-gold-500 uppercase tracking-widest font-bold block mt-1">{leader.role}</span>
                <p className="text-xs text-gray-400 mt-4 leading-relaxed font-light">
                  {leader.bio}
                </p>
              </div>
              <div className="border-t border-brand-charcoal-100 pt-4 mt-6 text-[10px] font-mono text-gray-400">
                IM Executive Board Member
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
