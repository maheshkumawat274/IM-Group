import React from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { INDUSTRIES } from "../../../data";

interface IndustriesSectionProps {
  setCurrentPage: (page: string) => void;
  setActiveIndustryId: (id: string | null) => void;
}

// Derives a short "file code" from the industry title, e.g. "Healthcare" -> "HC"
function getIndustryCode(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export default function IndustriesSection({ setCurrentPage, setActiveIndustryId }: IndustriesSectionProps) {
  const handleIndustryClick = (industryId: string) => {
    setActiveIndustryId(industryId);
    setCurrentPage("industries");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 bg-white border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 border-b border-brand-charcoal-100 pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">
              Diverse Domain Expertise
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-blue-800 mt-3">
              Industries We Serve
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-sm leading-relaxed font-mono">
            Each vertical below is backed by a documented case file — click through to see how we approached it.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind) => {
            const code = getIndustryCode(ind.title);
            return (
              <div
                key={ind.id}
                onClick={() => handleIndustryClick(ind.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") handleIndustryClick(ind.id);
                }}
                className="relative group cursor-pointer bg-white border border-brand-charcoal-100 rounded-lg
                           hover:border-brand-blue-800 hover:shadow-xl hover:-translate-y-1
                           transition-all duration-300 ease-out
                           focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue-500 focus-visible:ring-offset-2"
              >
                {/* Folder tab */}
                <div
                  className="absolute -top-4 left-6 px-3 py-1 rounded-t-md
                             bg-brand-blue-900 text-brand-gold-300 text-[11px] font-mono font-bold tracking-wider
                             border border-brand-blue-800 border-b-0
                             group-hover:bg-brand-gold-500 group-hover:text-brand-blue-900
                             transition-colors duration-300"
                >
                  {code}
                </div>

                <div className="p-8 pt-10 flex flex-col h-full">
                  <div className="w-11 h-11 flex items-center justify-center rounded-lg
                                   bg-brand-charcoal-50 text-brand-blue-800 border border-brand-charcoal-100
                                   group-hover:bg-brand-blue-900 group-hover:text-brand-gold-300
                                   transition-colors duration-300 mb-6">
                    <ShieldCheck className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-display font-semibold text-brand-blue-800 leading-snug">
                    {ind.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-3 leading-relaxed flex-1">
                    {ind.description}
                  </p>

                  <div className="mt-8 pt-4 border-t border-dashed border-brand-charcoal-200 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-brand-charcoal-400">
                      File No. {code}-{ind.id.toString().padStart(2, "0")}
                    </span>
                    <span className="w-8 h-8 rounded-full flex items-center justify-center
                                     bg-brand-charcoal-50 text-brand-blue-800
                                     group-hover:bg-brand-blue-800 group-hover:text-white
                                     transition-all duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}