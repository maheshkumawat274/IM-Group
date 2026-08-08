import React from "react";
import { COMPANIES } from "../../../data";

interface CompanyListGridProps {
  onSelectCompanyId: (id: string) => void;
}

export default function CompanyListGrid({ onSelectCompanyId }: CompanyListGridProps) {
  return (
    <div className="space-y-12 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {COMPANIES.map((company) => {
          const isCompanyAgriFood = ["foods", "madagascar", "indonesia", "uk", "dubai"].includes(company.id);
          return (
            <div 
              key={company.id}
              onClick={() => {
                onSelectCompanyId(company.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`bg-white rounded-2xl border hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer ${
                isCompanyAgriFood ? "border-emerald-100/80 hover:border-emerald-400" : "border-brand-charcoal-100 hover:border-brand-gold-400"
              }`}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={company.gallery} 
                  alt={company.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-5 left-5 text-white">
                  <span className={`text-[9px] uppercase tracking-widest font-mono font-semibold block ${
                    isCompanyAgriFood ? "text-emerald-300" : "text-brand-gold-300"
                  }`}>
                    {company.city}
                  </span>
                  <h3 className="text-xl font-display font-semibold mt-1">{company.name}</h3>
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div className="space-y-2">
                  <span className={`text-xs font-mono uppercase tracking-wider block font-bold leading-tight ${
                    isCompanyAgriFood ? "text-emerald-600" : "text-brand-gold-500"
                  }`}>
                    {company.tagline}
                  </span>
                  <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
                    {company.overview}
                  </p>
                </div>

                <div className="border-t border-brand-charcoal-100 pt-4 mt-6 flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-mono">Location: {company.country.split("&")[0]}</span>
                  <button 
                    className={`font-bold transition-colors flex items-center gap-1.5 cursor-pointer ${
                      isCompanyAgriFood ? "text-emerald-700 group-hover:text-emerald-600" : "text-brand-blue-600 group-hover:text-brand-gold-500"
                    }`}
                  >
                    Review Prospectus & Services &rarr;
                  </button>
                </div>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
