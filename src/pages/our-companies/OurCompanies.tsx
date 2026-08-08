import React from "react";
import { COMPANIES } from "../../data";
import CompaniesHero from "../../components/ui/our-companies/CompaniesHero";
import CompanyDetailCard from "../../components/ui/our-companies/CompanyDetailCard";
import CompanyListGrid from "../../components/ui/our-companies/CompanyListGrid";

interface OurCompaniesProps {
  activeCompanyId: string | null;
  setActiveCompanyId: (id: string | null) => void;
}

export default function OurCompanies({ 
  activeCompanyId, 
  setActiveCompanyId 
}: OurCompaniesProps) {
  
  const selectedCompany = COMPANIES.find(c => c.id === activeCompanyId);
  const isAgriFood = selectedCompany && ["foods", "madagascar", "indonesia", "uk", "dubai", "mokshamrit"].includes(selectedCompany.id);

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      <CompaniesHero isAgriFood={!!isAgriFood} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {selectedCompany ? (
          <CompanyDetailCard 
            company={selectedCompany} 
            isAgriFood={!!isAgriFood} 
            onBack={() => setActiveCompanyId(null)} 
          />
        ) : (
          <CompanyListGrid onSelectCompanyId={setActiveCompanyId} />
        )}
      </div>
    </div>
  );
}
