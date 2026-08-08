import React from "react";
import { Quote, Sparkles, Award } from "lucide-react";

export default function ChairmansMessage() {
  return (
    <section className="w-full bg-[#fdfcff] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden select-none border-t border-gray-100">
      
      {/* Decorative background visual elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-50 rounded-full filter blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-orange-50 rounded-full filter blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute left-[5%] top-1/3 text-gray-300 font-sans font-black text-[120px] leading-none select-none opacity-25 select-none pointer-events-none">
        MESSAGE
      </div>

      <div className="max-w-4xl mx-auto relative z-10 text-left">
        
        {/* Top decorative badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100/60 w-fit text-xs font-bold text-[#e55b13] font-mono tracking-wider mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>CHAIRMAN&apos;S FORESIGHT</span>
        </div>

        {/* Main Statement Quote with decorative visual accent */}
        <div className="relative mb-8">
          <Quote className="absolute -left-6 -top-10 w-16 h-16 text-[#e55b13]/10 transform -scale-x-100" />
          <h3 className="text-2xl sm:text-3xl lg:text-[36px] font-black text-[#1c0c3a] leading-tight font-sans tracking-tight relative z-10">
            &ldquo;We don&apos;t just move cargo or audit transactions; we synchronize continental trade corridors to build generational asset-backed value.&rdquo;
          </h3>
        </div>

        {/* Body Paragraphs styled elegantly */}
        <div className="space-y-6 text-base sm:text-lg text-gray-600 leading-relaxed font-sans border-l-2 border-orange-150 pl-6 sm:pl-8 mb-10">
          <p>
            At Integrated Multiworks (IM Group), we approach global supply chains as living infrastructures. In an era dominated by fleeting digital promises and transient assets, we remain steadfastly anchored in tangible reality—re-engineering maritime corridors, operating state-of-the-art sorting networks, and driving direct-to-farm transparent cooperatives.
          </p>
          <p>
            Our philosophy is simple: complete structural integration. By maintaining full operational control over everything from Madagascan clove processing to temperature-controlled multi-modal ports, we eliminate geopolitical friction and deliver predictable, ethical, and high-performance trade solutions.
          </p>
        </div>

        {/* Signature & Name Block with Chairman Badge */}
        <div className="pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-orange-50 border border-orange-100 text-[#e55b13] shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-black text-[#1c0c3a] font-sans">Inderjeet Singh</h4>
              <p className="text-xs font-bold text-[#e55b13] font-mono uppercase tracking-widest mt-1">
                Chairman &amp; Chief Architect, IM Group
              </p>
            </div>
          </div>
          
          {/* Executive Signature Mockup */}
          <div className="text-left sm:text-right">
            <span className="font-serif italic text-3xl sm:text-4xl text-gray-300 select-none tracking-widest block">
              I. Singh
            </span>
            <span className="text-[10px] font-bold text-gray-400 font-mono tracking-wider block mt-1 uppercase">
              Official Endorsement
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
