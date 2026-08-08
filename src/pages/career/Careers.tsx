import React, { useState } from "react";
import CareerHero from "../../components/ui/career/CareerHero";
import JobListings from "../../components/ui/career/JobListings";
import JobDetailsForm from "../../components/ui/career/JobDetailsForm";
import CareerSidebar from "../../components/ui/career/CareerSidebar";

export default function Careers() {
  const [selectedJob, setSelectedJob] = useState<any>(null);

  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      <CareerHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          <div className="lg:col-span-7 space-y-8">
            {selectedJob ? (
              <JobDetailsForm 
                job={selectedJob} 
                onBack={() => setSelectedJob(null)} 
              />
            ) : (
              <JobListings onSelectJob={setSelectedJob} />
            )}
          </div>

          <CareerSidebar />

        </div>
      </div>
    </div>
  );
}
