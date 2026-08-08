import React from "react";

export default function ContactHero() {
  return (
    <section className="relative bg-brand-blue-950 py-20 text-white overflow-hidden border-b border-brand-gold-500/10">
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
      <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
        <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">
          Central Communications Registry
        </span>
        <h1 className="text-4xl sm:text-5xl font-display font-bold">Contact Us</h1>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto font-light leading-relaxed">
          Connect with our sovereign desks to orchestrate cargo logistics, agro-sourcing, corporate consultations, or strategic partnerships.
        </p>
      </div>
    </section>
  );
}
