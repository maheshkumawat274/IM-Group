import React from "react";

interface CompaniesHeroProps {
  isAgriFood: boolean;
}

export default function CompaniesHero({ isAgriFood }: CompaniesHeroProps) {
  return (
    <section className={`relative py-20 text-white overflow-hidden border-b transition-colors duration-500 ${
      isAgriFood ? "bg-gradient-to-br from-emerald-950 via-[#012d20] to-[#011a12] border-emerald-500/10" : "bg-brand-blue-950 border-b border-brand-gold-500/10"
    }`}>
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-emerald-500/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <span className={`text-xs font-mono uppercase tracking-[0.25em] font-semibold ${
          isAgriFood ? "text-emerald-400" : "text-brand-gold-300"
        }`}>
          Corporate Holdings Portfolio
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-bold">
          {isAgriFood ? "IM Foods & Commodity Trade Portfolio" : "Our Companies"}
        </h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
          {isAgriFood 
            ? "Exclusively reviewing our unified, sustainable agricultural ecosystem and transcontinental trade hubs across India, UK, Indonesia, Madagascar, and Dubai."
            : "Consolidated directory of autonomous business units and international trade corridors functioning under IM Integrated MultiWorks."
          }
        </p>
      </div>
    </section>
  );
}
