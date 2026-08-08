import React from "react";
import { 
  Truck, Globe, Utensils, Briefcase, ShieldCheck, 
  ArrowLeftRight, CheckCircle 
} from "lucide-react";

export default function WhatWeDo() {
  const verticals = [
    {
      id: "logistics",
      title: "Logistics & Supply Chain",
      tagline: "End-to-End Transnational Cold Chain & Cargo Systems",
      icon: Truck,
      description: "We deploy state-of-the-art climate-controlled warehousing (-20°C to +8°C) and custom sea-freight corridors to move temperature-sensitive pharmaceuticals, premium food commodities, and high-value cargo globally.",
      services: [
        "Advanced Multi-Modal Air and Sea Freight Networks",
        "Pharmaceutical and Vaccine Cold Chain Logistics Compliance",
        "Automated Dry Shipping and Global Warehousing Hubs",
        "Dedicated Port-Side Customs Brokerage Clearances"
      ],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "tourism",
      title: "Tourism & Premium Destinations",
      tagline: "High-Profile Destination Management & VIP Hospitality",
      icon: Globe,
      description: "IM Destinations crafts travel advisor plans, luxury destination tours, and secure private charter logistics for Fortune 500 corporate officers and international diplomatic missions.",
      services: [
        "Full-Scale Corporate Travel Portfolio Auditing",
        "VIP Ground Transport, Private Jets, and Secure Concierge",
        "Custom Luxury Inbound and Outbound Destination Packaging",
        "High-Profile Corporate Hospitality Event Coordination"
      ],
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "foods",
      title: "Agricultural Food Processing",
      tagline: "State-of-the-Art Agricultural Sourcing & Grading Mills",
      icon: Utensils,
      description: "Through our specialized IM Foods branches (IM Foods India, IM Foods UK, IM Foods Indonesia, IM Foods Madagascar) and IM General Trading (Dubai), we coordinate transnational agricultural import and export operations. We process, package, import, and export premium pulses, grains, spices, sago, and organic vanilla to major global food distributors under strict ISO-22000 metrics.",
      services: [
        "Sustainable Contract Farming and Farmer Support Frameworks",
        "High-Speed Optical SORTEX Grade Cleaning & Sorting",
        "Phytosanitary Inspections & Export Certification Handling",
        "Bulk Shipping and Private Label Packaging Services"
      ],
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "corporate",
      title: "Corporate Restructuring & Advisory",
      tagline: "Corporate Structuring, Governance & Multi-Jurisdictional Tax Compliance",
      icon: Briefcase,
      description: "We consult multinational organizations through complex legal registrations, parent-holding setups, cross-border M&A advice, and compliance reporting under OECD Pillar Two frameworks.",
      services: [
        "International Entity Incorporation & Legal Representation",
        "OECD Pillar Two Tax Alignment & Asset Advisory Services",
        "Board-Level Corporate Governance Secretarial Support",
        "Cross-Border Mergers, Acquisitions and Restructuring advisory"
      ],
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "inspection",
      title: "Technical Quality Inspection",
      tagline: "ISO 17020 Accredited Cargo Grading & Pre-Shipment Supervision",
      icon: ShieldCheck,
      description: "Our accredited port inspectors operate loading supervisions, pre-shipment quality verifications, and Non-Destructive material testings (NDT), eliminating transaction risks for buyers.",
      services: [
        "Visual Cargo Pre-Shipment Audits & Grade Certifications",
        "Container Seal, Loading and Stowage Supervision",
        "Accredited ISO-17020 Standard Document Verification",
        "Maritime Cargo Damage Valuation & Audits"
      ],
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: "trading",
      title: "International Commodity Trading",
      tagline: "Global High-Volume Sourcing of Essential Goods",
      icon: ArrowLeftRight,
      description: "Coordinating multi-market transactions from Southeast Asia and Africa, we trade sustainable palm oils, bio-fuels, premium minerals, and raw agricultural materials to industrial processors.",
      services: [
        "Ethical, Direct Sourcing Chains (Madagascar & Indonesia)",
        "Structured Trade Financing, Hedging and Risk Protection",
        "Sustainable Palm Oil Sourcing (RSPO Standard Compliant)",
        "Industrial Bulk Sourcing and Port Shipping logistics"
      ],
      image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <div className="bg-brand-charcoal-50 font-sans">
      
      {/* Page Header */}
      <section className="relative bg-brand-blue-950 py-24 text-white overflow-hidden border-b border-brand-gold-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_1px] opacity-20" />
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
            Operational Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">What We Do</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Specialized multi-industry solutions designed according to rigorous safety guidelines to power cross-border commerce.
          </p>
        </div>
      </section>

      {/* Services Verticals Loop (Alternating layout like premium enterprise portfolios) */}
      <section className="py-20 bg-white space-y-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {verticals.map((v, idx) => {
            const Icon = v.icon;
            const isEven = idx % 2 === 0;
            return (
              <div key={v.id} className="space-y-12 animate-fadeIn">
                <div 
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                    idx > 0 ? "pt-20 border-t border-brand-charcoal-100" : ""
                  }`}
                >
                  {/* Left/Right Text Column */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? "" : "lg:order-2"}`}>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-brand-blue-900 text-brand-gold-300 rounded">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-wider text-brand-gold-500 font-bold">
                        Vertical Section 0{idx + 1}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-brand-blue-800 leading-tight">
                      {v.title}
                    </h2>
                    <span className="block text-xs uppercase font-mono tracking-wide text-brand-gold-500 font-bold">
                      {v.tagline}
                    </span>

                    <p className="text-sm text-gray-500 leading-relaxed font-light">
                      {v.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {v.services.map((service, sIdx) => (
                        <div key={sIdx} className="flex items-start gap-2 text-xs text-gray-500">
                          <CheckCircle className="w-4.5 h-4.5 text-brand-gold-500 shrink-0 mt-0.5" />
                          <span>{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Left/Right Image Column */}
                  <div className={`lg:col-span-6 ${isEven ? "" : "lg:order-1"}`}>
                    <div className="relative rounded-2xl overflow-hidden border border-brand-charcoal-100 shadow-lg aspect-[1.4/1]">
                      <img 
                        src={v.image} 
                        alt={v.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                    </div>
                  </div>
                </div>

                {v.id === "foods" && (
                  <div className="bg-gradient-to-br from-emerald-950 via-[#01261a] to-[#011a12] p-6 sm:p-10 rounded-2xl text-white space-y-8 shadow-xl relative overflow-hidden border border-emerald-500/20">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl" />
                    <div className="space-y-2 relative z-10">
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-semibold block">Integrated Global Network</span>
                      <h3 className="text-xl sm:text-2xl font-display font-bold">IM Foods: Sourcing, Processing & Trade Divisions</h3>
                      <p className="text-xs sm:text-sm text-gray-300 max-w-4xl font-light leading-relaxed">
                        Our agricultural operations function as a unified ecosystem. From local contract farming in central India to high-end European distribution channels, IM Foods guarantees complete quality ownership of raw commodities, premium grains, sago, and organic spices.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
                      {/* India Branch */}
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
                        <div className="space-y-1.5 flex-grow">
                          <span className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase block font-semibold">01 / India Hub</span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">IM Foods India</h4>
                          <span className="text-[9px] font-mono text-gray-400 block font-bold uppercase">Indore & Mumbai</span>
                          <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                            Owns and operates state-of-the-art ISO 22000 SORTEX mills. Handles contract farming over 12,000+ hectares, optical sortation, and bulk export of high-grade pulses, oilseeds, and ground spices.
                          </p>
                        </div>
                        <div className="text-[9px] text-emerald-400/90 font-mono border-t border-white/5 pt-2 mt-2">
                          * Export Processing Unit
                        </div>
                      </div>

                      {/* UK Branch */}
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
                        <div className="space-y-1.5 flex-grow">
                          <span className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase block font-semibold">02 / European Gateway</span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">IM Foods UK</h4>
                          <span className="text-[9px] font-mono text-gray-400 block font-bold uppercase">London Canary Wharf</span>
                          <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                            Manages phytosanitary compliance, UK customs clearance, and long-term procurement contracts with European supermarket groups and major multinational food brands.
                          </p>
                        </div>
                        <div className="text-[9px] text-emerald-400/90 font-mono border-t border-white/5 pt-2 mt-2">
                          * Customs & Distribution Desk
                        </div>
                      </div>

                      {/* Indonesia Branch */}
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
                        <div className="space-y-1.5 flex-grow">
                          <span className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase block font-semibold">03 / ASEAN Hub</span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">IM Foods Indonesia</h4>
                          <span className="text-[9px] font-mono text-gray-400 block font-bold uppercase">Jakarta CBD</span>
                          <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                            Coordinates regional sourcing of premium organic sago starch, cassia bark (cinnamon), cloves, and bio-energy agricultural raw materials. Oversees port-side quality audits.
                          </p>
                        </div>
                        <div className="text-[9px] text-emerald-400/90 font-mono border-t border-white/5 pt-2 mt-2">
                          * Sourcing & Sago Mills
                        </div>
                      </div>

                      {/* Madagascar Branch */}
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
                        <div className="space-y-1.5 flex-grow">
                          <span className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase block font-semibold">04 / East African Corridor</span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">IM Foods Madagascar</h4>
                          <span className="text-[9px] font-mono text-gray-400 block font-bold uppercase">Antananarivo & Toamasina</span>
                          <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                            Maintains regional curing stations in Sambava and Antalaha for organic Bourbon vanilla beans, cloves, and premium spices. Manages port-side temperature-controlled shipping reefers.
                          </p>
                        </div>
                        <div className="text-[9px] text-emerald-400/90 font-mono border-t border-white/5 pt-2 mt-2">
                          * Vanilla & Spice Curing Desk
                        </div>
                      </div>

                      {/* Dubai Trading */}
                      <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-3 hover:border-emerald-500/40 transition-all duration-300 flex flex-col justify-between group">
                        <div className="space-y-1.5 flex-grow">
                          <span className="text-[8px] font-mono tracking-widest text-emerald-400 uppercase block font-semibold">05 / Commercial Engine</span>
                          <h4 className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">IM General Trading</h4>
                          <span className="text-[9px] font-mono text-gray-400 block font-bold uppercase">Dubai JLT HQ</span>
                          <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                            Orchestrates transcontinental trade financing, vessel chartering, hedging, and high-volume distribution of pulses, sugar, and grains across GCC, Levant, and North African networks.
                          </p>
                        </div>
                        <div className="text-[9px] text-emerald-400/90 font-mono border-t border-white/5 pt-2 mt-2">
                          * Global HQ & Commodities Desk
                        </div>
                      </div>

                    </div>
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </section>

      {/* Global Commitment Bar */}
      <section className="bg-brand-blue-900 py-16 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h3 className="text-2xl font-display font-medium text-brand-gold-300">Need a Unified Multi-Sector Corporate Strategy?</h3>
          <p className="text-xs text-gray-300 font-light leading-relaxed max-w-2xl mx-auto">
            Our Central Corporate Sourcing division can consolidate logistical operations, local food exports, quality cargo inspections, and subsidiary filings under a single consolidated legal framework.
          </p>
          <div className="pt-2">
            <a 
              href="#contact"
              className="inline-block px-6 py-3.5 bg-brand-gold-500 text-brand-blue-950 hover:bg-brand-gold-400 font-semibold text-xs uppercase tracking-wider rounded"
            >
              Consult Central Registry Office &rarr;
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
