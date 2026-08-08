import React from "react";

export default function LeadershipHero() {
  return (
    <div className="w-full flex flex-col font-sans select-none overflow-hidden">
      
      {/* 1. Thought Leadership Banner (What We Think Style) */}
      <div className="relative w-full h-[220px] sm:h-[280px] lg:h-[340px] bg-slate-900 overflow-hidden flex items-center justify-center">
        
        {/* Background Image of high-quality team collaboration/concept */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80" 
            alt="Thought Leadership Concept"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-35 filter brightness-75 contrast-125"
          />
        </div>

        {/* Gradient overlay to bridge the color combinations perfectly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#1c0c3a]/85 via-[#428ED4]/75 to-[#102a63]/85 z-1" />

        {/* Decorative Grid of Dots */}
        <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:20px_20px] z-2" />

        {/* Decorative Concentric Rings / Circles like "What We Think" style */}
        <div className="absolute right-[-100px] top-[-100px] w-[350px] h-[350px] border border-white/10 rounded-full pointer-events-none z-2" />
        <div className="absolute right-[-50px] top-[-50px] w-[250px] h-[250px] border border-white/15 rounded-full pointer-events-none z-2" />
        <div className="absolute left-[-120px] bottom-[-120px] w-[400px] h-[400px] border border-white/10 rounded-full pointer-events-none z-2" />
        <div className="absolute left-[10%] top-[15%] w-[120px] h-[120px] border border-white/5 rounded-full pointer-events-none z-2" />

        {/* Elegant typography content inside the banner */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white drop-shadow-md select-none leading-none">
            Thought Leadership
          </h1>
          <p className="mt-3 text-xs sm:text-sm lg:text-base text-white/80 font-normal tracking-wide max-w-xl mx-auto">
            Insights, vision, and strategic foresight from our investment committees and industry architects.
          </p>
        </div>
      </div>

      {/* 2. Main Content Grid (Reimagining Services-as-Software & Mockup Book) */}
      <section className="w-full bg-white py-14 sm:py-18 lg:py-22 px-4 sm:px-6 lg:px-8 select-none overflow-hidden">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Text Column */}
            <div className="lg:col-span-6 xl:col-span-7 flex flex-col space-y-6 text-left">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[48px] font-black tracking-tight text-[#1c0c3a] leading-tight font-sans">
                Reimagining Global Logistics: Integrated Multiworks&apos; Strategic Sourcing Corridors
              </h2>
              
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
                If traditional trade gives you raw commodities, Integrated Multiworks (IM Group) delivers the complete synchronized supply-chain ecosystem. This distinction captures our asset-backed approach to international commerce today.
              </p>
              
              {/* Note: "Read More" button is strictly REMOVED as per user instructions */}
            </div>

            {/* Right Visual Column with large teal circle and floating book cover */}
            <div className="lg:col-span-6 xl:col-span-5 flex items-center justify-center lg:justify-end relative h-[360px] sm:h-[420px] lg:h-[480px] w-full mt-8 lg:mt-0 px-2">
              
              {/* The Enclosed Visual Wrapper to scale elements proportionally and prevent off-screen overflow */}
              <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[420px] lg:h-[420px] flex items-center justify-center shrink-0">
                
                {/* Big Teal Circle in background */}
                <div className="absolute inset-0 bg-[#1e95aa] rounded-full shadow-lg" />
                
                {/* Overlapping Report Mockup Cover */}
                <div className="absolute top-[5%] left-[5%] w-[185px] h-[260px] sm:w-[240px] sm:h-[340px] lg:w-[260px] lg:h-[370px] bg-[#102a63] border border-white/10 rounded-sm shadow-2xl flex flex-col justify-between overflow-hidden transform hover:-translate-y-2 hover:scale-[1.02] transition-all duration-500 z-10 select-none">
                  
                  {/* Cover Top section with Logo and title */}
                  <div className="p-4 sm:p-6 flex flex-col space-y-3 sm:space-y-4">
                    {/* Logo and dot pattern overlay */}
                    <div className="flex items-center justify-end w-full">
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] sm:text-xs font-extrabold tracking-tight text-white font-sans uppercase">im group</span>
                        <div className="relative w-3 h-3 flex items-center justify-center">
                          <div className="absolute inset-0 rounded-full border border-dashed border-white/60 animate-spin" style={{ animationDuration: "12s" }} />
                          <div className="w-1 h-1 rounded-full bg-white" />
                        </div>
                      </div>
                    </div>

                    {/* Cover Title */}
                    <h3 className="text-xs sm:text-sm font-bold text-white tracking-normal font-sans leading-snug">
                      Reimagining Global Logistics: Integrated Multiworks&apos; Strategic Sourcing Corridors
                    </h3>
                  </div>

                  {/* Cover Bottom section with picture and overlapping orange circle */}
                  <div className="relative w-full h-[120px] sm:h-[160px] lg:h-[180px] mt-auto">
                    {/* Sliced image */}
                    <img 
                      src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80" 
                      alt="Corporate Presentation"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top filter contrast-[1.05]"
                    />
                    
                    {/* Orange circular block on the cover */}
                    <div className="absolute -top-5 sm:-top-7 left-3 sm:left-5 w-8 h-8 sm:w-11 sm:h-11 bg-[#ea580c] rounded-full mix-blend-normal opacity-90 shadow-md" />
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
