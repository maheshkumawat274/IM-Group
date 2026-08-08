import React from "react";
import { ArrowRight } from "lucide-react";
import { CAREER_JOBS } from "../../../data";
import { useNavigate } from "react-router-dom";



export default function CareersSection() {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-brand-blue-900 text-white border-b border-brand-gold-500/10 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-80 h-80 rounded-full bg-brand-gold-500/5 blur-3xl" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold-300 font-semibold">Join Our Corporate Talent Desk</span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold">Build Your Future With A Global Group</h2>
            <p className="text-sm text-gray-400 leading-relaxed font-light">
              At IM Integrated MultiWorks, we invite brilliant technical brains, chartered corporate analysts, and operations leaders to steer cross-border commerce portfolios. We deploy robust development programs to nurture leadership talent.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="text-sm font-semibold text-brand-gold-300">Global Graduate Program</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">18-month cross-border rotational strategy track for high-performing business, finance, and engineering majors.</p>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <h4 className="text-sm font-semibold text-brand-gold-300">Executive Fast-Track</h4>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">Senior operational assignments driving critical infrastructure assets across London, Dubai, and Mumbai.</p>
              </div>
            </div>

            <div className="pt-2">
              <button 
                onClick={() => navigate("/careers")}
                className="px-6 py-3 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-blue-950 font-semibold text-xs uppercase tracking-wider rounded shadow-md transition-colors cursor-pointer"
              >
                Explore Global Vacancies &rarr;
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-sm font-mono uppercase tracking-widest text-brand-gold-300 font-semibold border-b border-white/10 pb-2">
              Featured Global Postings
            </h3>
            <div className="space-y-3">
              {CAREER_JOBS.slice(0, 2).map((job) => (
                <div key={job.id} className="p-5 bg-white/5 border border-white/5 rounded-xl hover:border-brand-gold-500/40 hover:bg-white/10 transition-all">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-base font-semibold font-display text-white">{job.title}</h4>
                      <span className="text-[10px] font-mono text-brand-gold-300 uppercase tracking-wider block mt-0.5">{job.department}</span>
                    </div>
                    <span className="text-[10px] bg-brand-gold-500/15 border border-brand-gold-500/30 text-brand-gold-300 px-2 py-0.5 rounded font-mono">
                      {job.location.split(',')[0]}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-3 line-clamp-2 leading-relaxed">{job.description}</p>
                  <button 
                    onClick={() => navigate("/careers")}
                    className="text-[11px] text-brand-gold-300 hover:underline mt-4 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    Audit Requirements & Apply <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
