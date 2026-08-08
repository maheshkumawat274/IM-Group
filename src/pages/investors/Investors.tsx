import React from "react";
import { TrendingUp, Download, CheckCircle2 } from "lucide-react";

export default function Investors() {
  const financialHighlights = [
    { label: "Consolidated Revenue FY25", value: "$42.8M", change: "+16.4% YoY" },
    { label: "Group Gross Margin", value: "34.2%", change: "+2.1% Margin Improvement" },
    { label: "Institutional ESG Score", value: "A- (Excellent)", change: "Ranked Top 10% in Logistics Sourcing" },
    { label: "Active Capital Assets", value: "$18.5M", change: "Includes Indore sorting mills & Toamasina warehousing" }
  ];

  const filings = [
    { title: "IM Group Consolidated Financial Report FY25", size: "2.4 MB", type: "PDF Document" },
    { title: "Annual Corporate Governance Compliance Statement 2025", size: "1.1 MB", type: "PDF Document" },
    { title: "Transnational Ethical Sourcing & ESG Progress Audit 2026", size: "3.8 MB", type: "PDF Document" }
  ];

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-brand-blue-950 py-20 text-white overflow-hidden border-b border-brand-gold-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
            Institutional Finance Desk
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">Investor Relations</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Corporate governance charters, financial highlights, and sustainable capital expansion disclosures for IM Integrated MultiWorks Group.
          </p>
        </div>
      </section>

      {/* Financial Indicators Grid */}
      <section className="py-16 bg-white border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Financial Highlights</span>
            <h2 className="text-2xl font-display font-bold text-brand-blue-800 mt-1">Consolidated Group Metrics</h2>
            <p className="text-xs text-gray-500 font-mono mt-2">*Consolidated performance figures for FY25 audited according to standard international accounting rules.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {financialHighlights.map((stat, idx) => (
              <div key={idx} className="p-6 bg-brand-charcoal-50 rounded-xl border border-brand-charcoal-100 text-center space-y-2">
                <span className="block text-xs font-mono text-gray-500 uppercase tracking-wider font-semibold">{stat.label}</span>
                <span className="block text-3xl font-display font-bold text-brand-blue-800">{stat.value}</span>
                <span className="inline-block text-[10px] font-mono font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                  {stat.change}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Governance & Strategy */}
      <section className="py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Capital Allocation Strategy</span>
              <h2 className="text-3xl font-display font-bold text-brand-blue-800 leading-tight">
                Driving Sustainable Compound Value Across Sourcing Corridors
              </h2>
              <div className="w-12 h-1 bg-brand-gold-500" />
              <p className="text-sm text-gray-500 leading-relaxed font-light">
                IM Integrated MultiWorks channels capital expenditures to secure high-barrier logistics assets and sustainable raw sourcing networks. This includes the automation of our Indore sorting mills (India) and construction of temperature-controlled freight corridors inside East Africa.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed font-light">
                By investing heavily in physical assets and operating under strict fair-trade community directives, the group hedges against regional supply chain volatilities, unlocking high-margin commodity trades connecting emerging sectors to Western buyers.
              </p>
            </div>

            <div className="lg:col-span-6 bg-white p-8 rounded-2xl border border-brand-charcoal-100 shadow-sm space-y-6">
              <h3 className="text-lg font-display font-bold text-brand-blue-800 border-b border-brand-charcoal-100 pb-3">
                Corporate Governance Matrix
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-brand-blue-800">Board Independence</h4>
                    <p className="text-xs text-gray-400 mt-1">Audit, compensation, and governance committees are led entirely by certified non-executive corporate officers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-brand-blue-800">Anti-Bribery and Fair-Pay Policies</h4>
                    <p className="text-xs text-gray-400 mt-1">Zero-tolerance protocols across all port installations, with verified direct compensation registers for agricultural workers.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold-500 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-brand-blue-800">ISO-Compliance Auditing</h4>
                    <p className="text-xs text-gray-400 mt-1">Continuous external regulatory audits verifying quarantine standards, packing safety, and double taxation compliance.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Downloadable Annual Reports section */}
          <div className="bg-brand-blue-900 text-white p-8 rounded-2xl border border-brand-gold-500/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold-300 font-bold block">Annual Reports & Disclosures</span>
              <h3 className="text-xl font-display font-medium">Regulatory Filings & Documents</h3>
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                Access official audits, governance statements, and regional ESG compliance document sets compiled by IM Group's Legal and Treasury team.
              </p>
            </div>
            
            <div className="lg:col-span-7 space-y-3">
              {filings.map((file, idx) => (
                <div key={idx} className="flex justify-between items-center p-3.5 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl transition-all">
                  <div>
                    <h4 className="text-xs font-semibold text-white">{file.title}</h4>
                    <span className="text-[10px] font-mono text-gray-400 mt-1 block">{file.type} • {file.size}</span>
                  </div>
                  <button className="p-2 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-blue-950 rounded transition-colors cursor-pointer">
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
