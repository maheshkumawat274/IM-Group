import React from "react";
import HeroSection from "../../components/ui/home/HeroSection";
import ChairmanSection from "../../components/ui/home/ChairmanSection";
import GroupStatsSection from "../../components/ui/home/GroupStatsSection";
// import CompaniesSection from "../../components/ui/home/CompaniesSection";
import IndustriesSection from "../../components/ui/home/IndustriesSection";
// import SustainabilitySection from "../../components/ui/home/SustainabilitySection";
import TechSection from "../../components/ui/home/TechSection";
import InsightsSection from "../../components/ui/home/InsightsSection";
import CareersSection from "../../components/ui/home/CareersSection";
import InvestorsSection from "../../components/ui/home/InvestorsSection";
import ContactSection from "../../components/ui/home/ContactSection";

interface HomeProps {
  setCurrentPage: (page: string) => void;
  setActiveCompanyId: (id: string | null) => void;
  setActiveIndustryId: (id: string | null) => void;
}

export default function Home({ 
  setCurrentPage, 
  setActiveCompanyId, 
  setActiveIndustryId 
}: HomeProps) {
  return (
    <div className="font-sans text-brand-charcoal-900 overflow-x-hidden">
      {/* 1. Hero / Orbiting Core */}
      <HeroSection 
        setCurrentPage={setCurrentPage} 
        setActiveCompanyId={setActiveCompanyId} 
      />

      {/* 2. Chairman Address */}
      <ChairmanSection />

      {/* 3. Group At A Glance */}
      <GroupStatsSection />

      {/* 4. Operating Companies */}
      {/* <CompaniesSection 
        setCurrentPage={setCurrentPage} 
        setActiveCompanyId={setActiveCompanyId} 
      /> */}

      {/* 5. Industries We Serve */}
      <IndustriesSection 
        setCurrentPage={setCurrentPage} 
        setActiveIndustryId={setActiveIndustryId} 
      />

      {/* 6. Sustainability & ESG */}
      {/* <SustainabilitySection /> */}

      {/* 7. Technology Integration */}
      <TechSection />

      {/* 8. Latest Insights */}
      <InsightsSection setCurrentPage={setCurrentPage} />

      {/* 9. Careers */}
      <CareersSection setCurrentPage={setCurrentPage} />

      {/* 10. Investor Relations */}
      <InvestorsSection setCurrentPage={setCurrentPage} />

      {/* 11. Contact & Global Desk */}
      <ContactSection/>
    </div>
  );
}
