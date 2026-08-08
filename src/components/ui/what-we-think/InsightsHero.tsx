import React, { useState } from "react";
import { Heart, Share2, ChevronLeft } from "lucide-react";

interface InsightsHeroProps {
  onBackToHome?: () => void;
}

export default function InsightsHero({ onBackToHome }: InsightsHeroProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareSuccess(true);
    setTimeout(() => setShareSuccess(false), 2000);
  };

  return (
    <div className="w-full flex flex-col font-sans select-none">
      {/* 1. Sub-navigation Bar */}
      <div className="bg-[#242b3c] border-b border-white/5 py-3 px-4 sm:px-6 lg:px-8 flex items-center justify-between text-white text-xs z-15 select-none shadow-sm">
        <button 
          onClick={onBackToHome}
          className="flex items-center gap-1.5 font-medium text-white/90 hover:text-white transition cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 text-white" />
          <span>Home</span>
        </button>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className="hover:scale-110 transition cursor-pointer p-1"
            title="Favorite"
          >
            <Heart className={`w-4.5 h-4.5 transition-colors ${isLiked ? "fill-red-500 text-red-500" : "text-white/80 hover:text-white"}`} />
          </button>
          
          <div className="relative">
            <button 
              onClick={handleShare}
              className="hover:scale-110 transition cursor-pointer p-1"
              title="Share Page"
            >
              <Share2 className="w-4.5 h-4.5 text-white/80 hover:text-white" />
            </button>
            {shareSuccess && (
              <span className="absolute right-0 top-7 bg-black/80 text-white text-[10px] px-2 py-1 rounded whitespace-nowrap animate-fade-in font-sans">
                Link Copied!
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 2. Hero Body */}
      <div className="relative w-full h-[340px] sm:h-[420px] lg:h-[500px] bg-gradient-to-r from-[#ce1a6e] via-[#91187d] to-[#451167] overflow-hidden flex items-center">
        
        {/* Decorative background grid pattern */}
        <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        {/* Faint Concentric Circles in Background matching the brand graphics */}
        <div className="absolute right-[-10%] top-[-10%] w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute right-[-5%] top-[-5%] w-[500px] h-[500px] border border-white/5 rounded-full pointer-events-none" />
        <div className="absolute right-[0%] top-[0%] w-[400px] h-[400px] border border-white/10 rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-full flex flex-col md:flex-row items-center justify-between relative z-10">
          
          {/* Left Text Segment */}
          <div className="w-full md:w-1/2 flex flex-col justify-center text-left py-8 md:py-0">
            <h1 className="text-4xl sm:text-5xl lg:text-[68px] font-bold tracking-tight text-white select-none leading-none">
              What We Think
            </h1>
          </div>

          {/* Right Image Mask Segment (Hidden on mobile to preserve layout integrity, shown beautifully on md+) */}
          <div className="hidden md:flex w-1/2 h-full items-center justify-end relative">
            
            {/* White Decorative Rings overlapping the circle as seen in screenshot */}
            <div className="absolute right-[240px] top-[40px] w-[180px] h-[180px] border-[1.5px] border-white/20 rounded-full pointer-events-none z-0" />
            <div className="absolute right-[-30px] bottom-[50px] w-[220px] h-[220px] border-[1.5px] border-white/15 rounded-full pointer-events-none z-0" />
            
            {/* Master Masked Circular Block with specific warmth background */}
            <div className="relative w-[320px] h-[320px] lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden border-[12px] border-white/10 bg-[#f5dfb8] shadow-2xl flex items-center justify-center mr-2 lg:mr-10 z-10">
              
              {/* Internal decorative thin ring inside circle */}
              <div className="absolute inset-4 rounded-full border border-black/[0.03] pointer-events-none" />
              
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                alt="Thought Leader Portrait"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top scale-105"
              />
            </div>
            
          </div>

          {/* Mobile Portrait Integration (Centered beautifully for smaller screens) */}
          <div className="md:hidden flex w-full justify-center pb-8">
            <div className="relative w-[180px] h-[180px] rounded-full overflow-hidden border-4 border-white/25 bg-[#f5dfb8] shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80"
                alt="Thought Leader Portrait"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
