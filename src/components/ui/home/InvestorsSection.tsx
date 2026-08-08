import React from "react";
import { TrendingUp, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";



export default function InvestorsSection() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-white border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Institutional Finance Desk</span>
            <h2 className="text-3xl font-display font-bold text-brand-blue-800">Investor Relations</h2>
            <p className="text-sm text-gray-500 leading-relaxed">
              IM Integrated MultiWorks maintains a highly disciplined corporate structure focused on compound fiscal efficiency and transparent audit schedules.
            </p>
            <div className="pt-2">
              <button 
                onClick={() => navigate("/investors")}
                className="px-5 py-3 bg-brand-blue-900 hover:bg-brand-blue-800 text-white font-semibold text-xs uppercase tracking-wider rounded transition-colors cursor-pointer"
              >
                Access Financial Disclosures &rarr;
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-brand-charcoal-50 rounded-xl border border-brand-charcoal-100">
              <TrendingUp className="w-8 h-8 text-brand-gold-500 mb-4" />
              <h4 className="text-base font-semibold text-brand-blue-800">Financial Highlights</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">Stable compound annual growth rate driven by diversified revenue flows in food processing exports and high-margin corporate services.</p>
            </div>
            <div className="p-6 bg-brand-charcoal-50 rounded-xl border border-brand-charcoal-100">
              <Building2 className="w-8 h-8 text-brand-gold-500 mb-4" />
              <h4 className="text-base font-semibold text-brand-blue-800">Corporate Governance</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">Comprehensive board policies and anti-bribery framework compliance aligning with leading UK and UAE enterprise standards.</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
