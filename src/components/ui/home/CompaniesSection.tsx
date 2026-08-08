import React from "react";
import { ArrowRight } from "lucide-react";
import { COMPANIES } from "../../../data";

interface CompaniesSectionProps {
  setCurrentPage: (page: string) => void;
  setActiveCompanyId: (id: string | null) => void;
}

export default function CompaniesSection({ setCurrentPage, setActiveCompanyId }: CompaniesSectionProps) {
  const handleCompanyClick = (companyId: string) => {
    setActiveCompanyId(companyId);
    setCurrentPage("our-companies");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-20 bg-brand-charcoal-50 border-b border-brand-charcoal-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Enterprise Directory</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-blue-800 mt-2">Our Operating Companies</h2>
          </div>
          <button 
            onClick={() => setCurrentPage("our-companies")}
            className="mt-4 md:mt-0 text-sm font-semibold text-brand-blue-600 hover:text-brand-blue-800 flex items-center gap-1.5 group cursor-pointer"
          >
            Enterprise Portfolio Directory <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANIES.map((company) => (
            <div 
              key={company.id}
              onClick={() => handleCompanyClick(company.id)}
              className="bg-white rounded-xl overflow-hidden border border-brand-charcoal-100 hover:border-brand-gold-400 hover:shadow-xl transition-all duration-300 flex flex-col h-full group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${company.gallery})` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute top-3 right-3 px-2 py-1 bg-brand-blue-900/90 border border-white/10 rounded text-[9px] font-mono text-brand-gold-300 uppercase">
                  {company.country.split("&")[0]}
                </div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-display font-semibold text-brand-blue-800 group-hover:text-brand-gold-500 transition-colors">
                    {company.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono mt-1 leading-tight uppercase tracking-wider">
                    {company.tagline}
                  </p>
                  <p className="text-sm text-gray-400 mt-4 line-clamp-3 leading-relaxed">
                    {company.overview}
                  </p>
                </div>
                <div className="border-t border-brand-charcoal-100 pt-4 mt-6 flex justify-between items-center text-xs">
                  <span className="text-gray-400 font-mono">{company.city}</span>
                  <span className="text-brand-blue-600 font-semibold group-hover:text-brand-gold-500 transition-colors flex items-center gap-1">
                    Prospectus <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
