import React from "react";
import { CheckCircle } from "lucide-react";

export default function TechSection() {
  return (
    <section className="py-14 md:py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">The Enterprise Edge</span>
          <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Innovation & Technology Integration</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-2xl font-display font-semibold text-brand-blue-800">Tech-Enabled Holding</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              At IM Integrated MultiWorks, technology acts as our core catalyst to unify operating units. We do not operate antiquated systems. Each business unit deploys next-generation platforms to scale:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-xs text-gray-500">
                <CheckCircle className="w-4.5 h-4.5 text-brand-gold-500 shrink-0 mt-0.5" />
                <span><strong>AI-Driven Crop Sorting:</strong> High-speed optical grain inspection matching EU import grading standards.</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-500">
                <CheckCircle className="w-4.5 h-4.5 text-brand-gold-500 shrink-0 mt-0.5" />
                <span><strong>IoT Cold-Chain Telemetry:</strong> Reefer trailer tracking preventing transit spoilage.</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-gray-500">
                <CheckCircle className="w-4.5 h-4.5 text-brand-gold-500 shrink-0 mt-0.5" />
                <span><strong>Cloud Compliance Hubs:</strong> Automated tax filings mapping OECD Pillar Two parameters across jurisdictions.</span>
              </li>
            </ul>
          </div>
          
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 bg-white border border-brand-charcoal-100 rounded-xl">
              <div className="p-2 bg-brand-blue-50 text-brand-blue-600 rounded-lg w-10 h-10 flex items-center justify-center font-bold font-mono">01</div>
              <h4 className="text-base font-semibold mt-4 text-brand-blue-800">Advanced Analytics</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">Real-time sea freight indices analysis and supply chain routing logs mapping maritime weather patterns.</p>
            </div>
            <div className="p-6 bg-white border border-brand-charcoal-100 rounded-xl">
              <div className="p-2 bg-brand-blue-50 text-brand-blue-600 rounded-lg w-10 h-10 flex items-center justify-center font-bold font-mono">02</div>
              <h4 className="text-base font-semibold mt-4 text-brand-blue-800">Digitized QA</h4>
              <p className="text-xs text-gray-400 mt-2 leading-relaxed">ISO compliance records and inspection certificates digitally timestamped to preserve buyer auditing integrity.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
