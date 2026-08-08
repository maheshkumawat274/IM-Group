import React from "react";
import { Leaf, HeartHandshake, ShieldCheck } from "lucide-react";

export default function SustainabilitySection() {
  return (
    <section className="py-20 bg-white border-b border-brand-charcoal-100 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Ethical Institutional Duty</span>
          <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Sustainability & ESG Commitment</h2>
          <p className="text-xs text-gray-500 font-mono mt-2">Aligning multinational trade with strict environmental safety parameters</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 bg-brand-charcoal-50 rounded-2xl border border-brand-charcoal-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-emerald-100 text-emerald-800 flex items-center justify-center rounded-xl mb-6">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-blue-800">Environmental Responsibility</h3>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                IM Logistics commits to deploying certified zero-emission reefer trailers and monitoring transcontinental logistics carbon indexes to offset 100% of sea-cargo emissions by 2032.
              </p>
            </div>
            <span className="text-xs font-mono text-emerald-700 mt-6 block">Targeting Net-Zero Carbon Logistics</span>
          </div>

          <div className="p-8 bg-brand-charcoal-50 rounded-2xl border border-brand-charcoal-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-blue-100 text-blue-800 flex items-center justify-center rounded-xl mb-6">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-blue-800">Community Impact Sourcing</h3>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Through IM Foods India and our East African hubs, we fund localized fair-trade contract farming structures. We secure direct capital payments to agricultural workers, bypassing exploitative brokers.
              </p>
            </div>
            <span className="text-xs font-mono text-blue-700 mt-6 block">Empowering 2,500+ Local Sourcing Families</span>
          </div>

          <div className="p-8 bg-brand-charcoal-50 rounded-2xl border border-brand-charcoal-100 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-amber-100 text-amber-800 flex items-center justify-center rounded-xl mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-display font-semibold text-brand-blue-800">Ethical Business Governance</h3>
              <p className="text-sm text-gray-500 mt-3 leading-relaxed">
                Uncompromising board transparency and ISO-accredited audit processes ensure clean multi-jurisdiction reporting. Financial disclosures comply with the highest standards of international tax safety.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-700 mt-6 block">Accredited ISO-17020 Audit Frameworks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
