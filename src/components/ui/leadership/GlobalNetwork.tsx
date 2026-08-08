import React from "react";
import { Globe, MapPin, Navigation, Send } from "lucide-react";

export default function GlobalNetwork() {
  const offices = [
    {
      region: "United Kingdom",
      city: "London",
      address: "Canary Wharf, E14 5AB",
      role: "Global Advisory & Compliance HQ",
      coords: "51.5055° N, 0.0235° W",
      tag: "FINANCIAL HUB"
    },
    {
      region: "United Arab Emirates",
      city: "Dubai",
      address: "Jumeirah Lakes Towers (JLT)",
      role: "Strategic Freight Routing & Commercial Ops",
      coords: "25.0773° N, 55.1438° E",
      tag: "GLOBAL CROSSROAD"
    },
    {
      region: "Madagascar",
      city: "Antananarivo & Sambava",
      address: "Sourcing Depots & Mills",
      role: "Direct-to-Farm Agri-Corridor Hub",
      coords: "18.8792° S, 47.5079° E",
      tag: "PRODUCTION HQ"
    },
    {
      region: "India",
      city: "Indore",
      address: "Logistics Terminal & IT Services",
      role: "Asset Development & Systems Engineering",
      coords: "22.7196° N, 75.8577° E",
      tag: "ENGINEERING HUB"
    }
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none border-t border-gray-100">
      
      {/* Dynamic graphic lines mimicking connections */}
      <div className="absolute top-1/4 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-65 pointer-events-none hidden md:block" />
      <div className="absolute bottom-1/3 left-[20%] right-[20%] h-[1px] bg-gradient-to-r from-transparent via-[#428ED4]/20 to-transparent opacity-65 pointer-events-none hidden md:block" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Block */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#428ED4]/10 border border-[#428ED4]/20 text-[#428ED4] text-xs font-mono font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>GLOBAL FOOTPRINT</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1c0c3a] font-sans leading-none">
            Global Leadership Network
          </h2>
          
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-2xl mx-auto font-sans">
            Our directors coordinate multi-channel assets across integrated commercial corridors, linking remote direct agricultural origins with metropolitan consumer markets.
          </p>
        </div>

        {/* Global Hubs Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {offices.map((off, idx) => (
            <div 
              key={idx} 
              className="group relative p-6 sm:p-8 bg-gradient-to-b from-[#fdfbff] to-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-2xl hover:border-gray-200 transition-all duration-500 text-left flex flex-col justify-between space-y-6"
            >
              {/* Card visual elements */}
              <div className="space-y-4">
                
                {/* Header Tag and Marker */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-black font-mono tracking-widest text-[#e55b13] bg-orange-50 border border-orange-100 px-2 py-0.5 rounded-full">
                    {off.tag}
                  </span>
                  <MapPin className="w-4 h-4 text-gray-300 group-hover:text-[#428ED4] group-hover:scale-125 transition-all duration-300" />
                </div>

                {/* Region & City */}
                <div className="space-y-1">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block font-mono">
                    {off.region}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1c0c3a] tracking-tight font-sans">
                    {off.city}
                  </h3>
                </div>

                {/* Role and Responsibilities */}
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans font-medium">
                  {off.role}
                </p>

                <p className="text-xs text-gray-400 font-sans italic">
                  {off.address}
                </p>

              </div>

              {/* Coordinates Indicator */}
              <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-mono font-bold">
                  <Navigation className="w-3 h-3 text-[#428ED4]" />
                  <span>{off.coords}</span>
                </div>
                <Send className="w-3.5 h-3.5 text-gray-300 group-hover:text-[#e55b13] group-hover:translate-x-1 transition-all duration-300" />
              </div>

            </div>
          ))}
        </div>

        {/* Visual Map/Connecting Graphic Banner */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#1c0c3a] via-[#102a63] to-[#428ED4] text-white flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px]" />
          
          <div className="text-left relative z-10 max-w-xl space-y-2">
            <h4 className="text-lg sm:text-xl font-bold tracking-tight font-sans">
              Inter-Hub Secure Trade Routing
            </h4>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
              Every logistics channel operates with server-synchronized custom API handshakes and dual-custody verification protocols, bridging trade channels without structural friction.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 relative z-10">
            <div className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-xs font-mono font-bold tracking-wider">
              ESTABLISHED CORRIDORS: 04
            </div>
            <div className="px-4 py-2 rounded-lg bg-[#e55b13] text-xs font-mono font-bold tracking-wider shadow-md">
              LIVE NETWORK STATE
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
