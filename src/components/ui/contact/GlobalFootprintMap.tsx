import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Globe, MapPin } from "lucide-react";
import { OFFICE_LOCATIONS } from "../../../data";

export default function GlobalFootprintMap() {
  const [hoveredLocation, setHoveredLocation] = useState<any>(null);

  return (
    <section className="py-20 bg-brand-blue-900 text-white border-t border-b border-brand-gold-500/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold-300 font-semibold">A Transnational Network</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-2">Our Global Footprint</h2>
          <p className="text-xs text-gray-400 font-mono mt-2">Active operations coordinating regional commodities, quality audits, and legal offices</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Stylized Digital Map Graphic with Interactive Pins */}
          <div className="lg:col-span-8 bg-brand-blue-950/80 border border-white/10 rounded-2xl p-6 relative min-h-[400px] flex flex-col justify-center">
            <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs text-brand-gold-300 font-mono">
              <Globe className="w-4 h-4 animate-spin" /> Interactive Operations Map
            </div>
            
            {/* Digital Map Representation SVG */}
            <div className="relative w-full aspect-[2/1] bg-brand-blue-900/30 rounded-xl overflow-hidden border border-white/5 flex items-center justify-center">
              
              {/* Visual World Map Background */}
              <img 
                src="https://upload.wikimedia.org/wikipedia/commons/f/f0/World_map_blank_without_borders.svg" 
                alt="World Map Background" 
                className="absolute inset-0 w-full h-full object-contain opacity-[0.08] pointer-events-none select-none filter invert brightness-[1.8] contrast-[1.2]"
                referrerPolicy="no-referrer"
              />

              {/* Pulsing Coordinates pins */}
              {OFFICE_LOCATIONS.map((loc, idx) => (
                <button
                  key={idx}
                  onMouseEnter={() => setHoveredLocation(loc)}
                  onMouseLeave={() => setHoveredLocation(null)}
                  className="absolute group focus:outline-none cursor-pointer"
                  style={{ left: `${loc.coordinates.x}%`, top: `${loc.coordinates.y}%` }}
                >
                  <span className="flex h-4 w-4 relative items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-gold-500"></span>
                  </span>
                </button>
              ))}

              {/* Floating On-Hover Location Detail (Only Country Name) */}
              <AnimatePresence>
                {hoveredLocation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute bottom-4 right-4 bg-brand-blue-950 border border-brand-gold-500/40 rounded-xl px-4 py-2.5 shadow-2xl z-20"
                  >
                    <h4 className="text-sm font-semibold text-brand-gold-300 flex items-center gap-1.5 font-display">
                      <MapPin className="w-3.5 h-3.5" /> {hoveredLocation.country}
                    </h4>
                    <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mt-0.5">{hoveredLocation.city}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Help tip when map is silent */}
              {!hoveredLocation && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] font-mono text-gray-500">
                  Hover over coordinate pins to see the country names
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Key Operating Countries List Cards */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-lg font-display font-medium text-brand-gold-300 border-b border-white/10 pb-2">
              Operational Countries
            </h3>
            <div className="space-y-3">
              {OFFICE_LOCATIONS.map((loc, idx) => (
                <div 
                  key={idx}
                  className="p-4 bg-white/5 border border-white/5 hover:border-brand-gold-500/50 hover:bg-white/10 rounded-xl transition-all group"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-sm group-hover:text-brand-gold-300 transition-colors">{loc.country}</span>
                    <span className="text-xs font-mono text-gray-400 group-hover:text-white">{loc.city}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
