import React, { useState, useEffect } from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { apiCall } from "@/src/services/apiCall";
import type { Career } from "@/src/services/apiCall";

interface JobListingsProps {
  onSelectJob: (job: Career) => void;
}

export default function JobListings({ onSelectJob }: JobListingsProps) {
  const [jobs, setJobs] = useState<Career[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiCall.careers.getCareers();
      if (Array.isArray(data)) {
        // Only show Open positions
        const openJobs = data.filter(job => job.status === 'Open');
        setJobs(openJobs);
      } else {
        setJobs([]);
      }
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError('Failed to load job listings. Please try again.');
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display font-bold text-brand-blue-800 border-b border-brand-charcoal-100 pb-3">
          Current Global Vacancies
        </h3>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-brand-blue-600" />
          <span className="ml-3 text-gray-500">Loading vacancies...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display font-bold text-brand-blue-800 border-b border-brand-charcoal-100 pb-3">
          Current Global Vacancies
        </h3>
        <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center">
          <p className="text-red-600">{error}</p>
          <button 
            onClick={fetchJobs}
            className="mt-3 text-sm text-brand-blue-600 hover:underline font-semibold"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (jobs.length === 0) {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display font-bold text-brand-blue-800 border-b border-brand-charcoal-100 pb-3">
          Current Global Vacancies
        </h3>
        <div className="p-8 text-center bg-gray-50 rounded-xl border border-gray-200">
          <p className="text-gray-500">No open positions available at this time.</p>
          <p className="text-sm text-gray-400 mt-2">Please check back later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-display font-bold text-brand-blue-800 border-b border-brand-charcoal-100 pb-3">
        Current Global Vacancies
      </h3>
      
      <div className="space-y-4">
        {jobs.map((job) => (
          <div 
            key={job.id} 
            onClick={() => {
              onSelectJob(job);
              window.scrollTo({ top: 400, behavior: "smooth" });
            }}
            className="p-6 bg-white border border-brand-charcoal-100 hover:border-brand-gold-500 rounded-2xl hover:shadow-lg transition-all cursor-pointer group"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-lg font-display font-semibold text-brand-blue-800 group-hover:text-brand-gold-500 transition-colors">
                  {job.job_title}
                </h4>
                <span className="text-[10px] font-mono text-brand-gold-500 uppercase tracking-widest font-bold block mt-0.5">
                  {job.department}
                </span>
              </div>
              <span className="text-xs bg-brand-blue-50 text-brand-blue-800 px-3 py-1 rounded font-mono self-start sm:self-center">
                {job.location}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-3 line-clamp-2 leading-relaxed">
              {job.short_description}
            </p>
            <div className="flex flex-wrap gap-3 mt-3 text-[10px] font-mono text-gray-400">
              <span>Type: {job.employment_type}</span>
              <span>•</span>
              <span>Experience: {job.experience}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-brand-blue-600 font-bold mt-4">
              View Details & Apply <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}