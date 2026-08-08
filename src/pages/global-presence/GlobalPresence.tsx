import React, { useState } from "react";
import { Globe, MapPin, Compass } from "lucide-react";
import { OFFICE_LOCATIONS } from "../../data";

export default function GlobalPresence() {
  const [hoveredLocation, setHoveredLocation] = useState<any>(null);

  const regionInfo = [
    {
      country: "United Arab Emirates",
      focus: "Global Corporate HQ & IM General Trading Corridor",
      details: "Our Dubai office at Platinum Tower JLT serves as the executive epicenter of IM Integrated MultiWorks. Here, IM General Trading LLC manages high-volume global imports, exports, and distribution of agricultural commodities, pulses, grains, and consumer products across key global hubs.",
      footprint: "Middle East logistics, corporate treasury management, agri product imports & distribution."
    },
    {
      country: "India",
      focus: "IM Foods India & Corporate Services Hub",
      details: "With operating locations in Indore and Mumbai, IM Foods India oversees our premium agro-processing facilities. We handle contract farming, high-capacity optical sorting, and global exports of high-quality pulses, grains, and spices conforming to strict ISO-22000 standards.",
      footprint: "ISO-22000 processing plants, legal consulting services, contract farming network."
    },
    {
      country: "United Kingdom",
      focus: "IM Foods UK & European Trade Hub",
      details: "Operating from London, IM Foods UK manages European agricultural agricultural imports, compliance, and supply contracts. We integrate global trade lanes with European retail distribution, ensuring strict compliance with UK customs and phytosanitary metrics.",
      footprint: "Phytosanitary clearances, European distribution contracts, commodity trade finance."
    },
    {
      country: "Indonesia",
      focus: "IM Foods Indonesia & Southeast Asian Sourcing Desk",
      details: "Located in Jakarta, IM Foods Indonesia anchors Southeast Asian sourcing. We handle large-scale sago, palm oil, and regional spices, facilitating sustainable import-export logistics and port quality compliance for transcontinental clients.",
      footprint: "Sago & palm sourcing networks, port-side quality grade testing, customs cleared corridors."
    },
    {
      country: "Madagascar",
      focus: "IM Foods Madagascar & East African Agri Corridor",
      details: "Operating from Antananarivo and Toamasina Port, IM Foods Madagascar coordinates ethical sourcing. We handle direct vanilla, cloves, and organic agricultural commodity collections, managing port-side cold storage and direct global shipping lanes.",
      footprint: "Vanilla & clove processing stations, Toamasina cold storage, direct-farmer trade."
    }
  ];

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      
      {/* Header Banner */}
      <section className="relative bg-brand-blue-950 py-20 text-white overflow-hidden border-b border-brand-gold-500/10">
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
        <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
            Transnational Operations
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold">Global Presence</h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
            Directly operating across five strategic sovereignties, orchestrating essential supply corridors bridging multiple borders.
          </p>
        </div>
      </section>

      {/* Map & Coordinates Interactive Dashboard */}
      <section className="py-16 bg-brand-blue-900 text-white relative border-b border-brand-gold-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Interactive Vector Map Screen */}
            <div className="lg:col-span-8 bg-brand-blue-950/80 border border-white/10 rounded-2xl p-6 relative min-h-[400px] flex flex-col justify-center shadow-2xl">
              <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs text-brand-gold-300 font-mono">
                <Globe className="w-4 h-4 animate-spin" /> Transnational Coordination Desk
              </div>
              
              <div className="relative w-full aspect-[2/1] bg-brand-blue-900/30 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
                
                {/* World Map Background SVG */}
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/f/f0/World_map_blank_without_borders.svg" 
                  alt="World Map Background" 
                  className="absolute inset-0 w-full h-full object-contain opacity-[0.08] pointer-events-none select-none filter invert brightness-[1.8] contrast-[1.2]"
                  referrerPolicy="no-referrer"
                />

                {OFFICE_LOCATIONS.map((loc, idx) => (
                  <button
                    key={idx}
                    onMouseEnter={() => setHoveredLocation(loc)}
                    onMouseLeave={() => setHoveredLocation(null)}
                    className="absolute cursor-pointer"
                    style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                  >
                    <span className="flex h-5 w-5 relative items-center justify-center">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-gold-500"></span>
                    </span>
                  </button>
                ))}

                {/* Info Card Drawer */}
                {hoveredLocation && (
                  <div className="absolute bottom-4 right-4 max-w-xs bg-brand-blue-950 border border-brand-gold-500/45 rounded-xl p-4 shadow-2xl z-20 animate-fadeIn">
                    <h4 className="text-sm font-semibold text-brand-gold-300 flex items-center gap-1 font-display">
                      <MapPin className="w-3.5 h-3.5" /> {hoveredLocation.city}
                    </h4>
                    <span className="text-[9px] font-mono text-gray-400 uppercase tracking-wider block mt-0.5">{hoveredLocation.country}</span>
                    <p className="text-xs text-gray-300 mt-2 line-clamp-2 leading-relaxed">{hoveredLocation.address}</p>
                    <div className="border-t border-white/10 pt-2 mt-2 text-[10px] font-mono text-brand-gold-400">
                      <div>E: {hoveredLocation.email}</div>
                      <div>P: {hoveredLocation.phone}</div>
                    </div>
                  </div>
                )}

                {!hoveredLocation && (
                  <div className="absolute bottom-3 text-center text-[10px] font-mono text-gray-500">
                    Hover over regional coordinates to view office directories
                  </div>
                )}
              </div>
            </div>

            {/* General coordination summary */}
            <div className="lg:col-span-4 space-y-6">
              <div className="flex items-center gap-2 text-brand-gold-300">
                <Compass className="w-6 h-6" />
                <h3 className="text-lg font-display font-semibold">Operational Center</h3>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                IM Integrated MultiWorks structures active hubs at the crossroads of world shipping lanes. This ensures continuous cargo tracking, rapid customs clearances, and immediate legal authorizations under local laws.
              </p>
              <div className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-2">
                <h4 className="text-xs font-semibold text-white">Consolidated Office Stats</h4>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-gray-400">
                  <div>• 5 Sovereign Desks</div>
                  <div>• 10+ Operating Units</div>
                  <div>• ISO 17020 Audited</div>
                  <div>• Unified Group ERP</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Regional Operations Cards list */}
      <section className="py-20 bg-white border-b border-brand-charcoal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Active Footprint Details</span>
            <h2 className="text-3xl font-display font-bold text-brand-blue-800 mt-2">Regional Operational Profiles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regionInfo.map((region, idx) => (
              <div key={idx} className="p-8 bg-white rounded-2xl border border-emerald-100/75 hover:border-emerald-400 hover:shadow-xl hover:shadow-emerald-950/5 transition-all duration-300 flex flex-col justify-between animate-fadeIn">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-emerald-100/50 pb-3">
                    <h3 className="text-xl font-display font-bold text-emerald-900">{region.country}</h3>
                    <span className="p-1 bg-emerald-900 text-emerald-300 rounded text-xs font-mono font-bold">0{idx + 1}</span>
                  </div>
                  <span className="block text-xs font-mono uppercase text-emerald-600 font-bold leading-tight">
                    {region.focus}
                  </span>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    {region.details}
                  </p>
                </div>
                <div className="border-t border-emerald-100/50 pt-4 mt-6">
                  <span className="text-[10px] font-mono uppercase text-emerald-800 block font-bold">Local Asset Footprint</span>
                  <p className="text-xs text-brand-blue-950 font-semibold mt-1">{region.footprint}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
