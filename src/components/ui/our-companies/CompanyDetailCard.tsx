import React from "react";
import { ArrowLeft, Mail, Phone, ArrowUpRight, CheckCircle2 } from "lucide-react";

interface CompanyDetailCardProps {
  company: any;
  isAgriFood: boolean;
  onBack: () => void;
}

export default function CompanyDetailCard({ company, isAgriFood, onBack }: CompanyDetailCardProps) {
  return (
    <div className="space-y-8 animate-fadeIn">
      <button 
        onClick={onBack}
        className={`px-4 py-2.5 text-white font-semibold text-xs uppercase tracking-wider rounded flex items-center gap-2 transition-colors cursor-pointer ${
          isAgriFood ? "bg-emerald-800 hover:bg-emerald-900 shadow-lg shadow-emerald-950/10" : "bg-brand-blue-900 hover:bg-brand-blue-800"
        }`}
      >
        <ArrowLeft className="w-4 h-4" /> Back to Company Directory
      </button>

      <div className={`bg-white rounded-2xl border overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-0 ${
        isAgriFood ? "border-emerald-100" : "border-brand-charcoal-100"
      }`}>
        
        {/* Left Column: Visual Sourcing Gallery */}
        <div className="lg:col-span-5 relative h-64 lg:h-auto min-h-[350px]">
          <img 
            src={company.gallery} 
            alt={company.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white space-y-1">
            <span className={`text-[10px] uppercase font-mono tracking-widest font-bold block ${
              isAgriFood ? "text-emerald-400" : "text-brand-gold-300"
            }`}>
              {company.city}
            </span>
            <h2 className="text-2xl font-display font-bold leading-tight">{company.name}</h2>
            <span className="text-xs text-gray-300 block leading-tight">{company.country}</span>
          </div>
        </div>

        {/* Right Column: Full Corporate Profile details */}
        <div className="lg:col-span-7 p-8 sm:p-12 space-y-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className={`text-xs uppercase font-mono tracking-widest font-bold ${
                isAgriFood ? "text-emerald-600" : "text-brand-gold-500"
              }`}>
                Subsidiary Overview
              </span>
              {company.isComingSoon ? (
                <span className="text-[10px] uppercase tracking-wider bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full font-mono font-bold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-600 animate-ping"></span>
                  Hub Operation / Sourcing
                </span>
              ) : (
                <span className="text-[10px] uppercase tracking-wider bg-emerald-50 border border-emerald-200 text-emerald-700 px-3 py-1 rounded-full font-mono font-bold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-600"></span>
                  Active Operation
                </span>
              )}
            </div>
            <h3 className={`text-xl sm:text-2xl font-display font-bold mt-2 ${
              isAgriFood ? "text-emerald-900" : "text-brand-blue-800"
            }`}>
              {company.tagline}
            </h3>
            <p className="text-sm text-gray-500 mt-4 leading-relaxed font-light">
              {company.overview}
            </p>
          </div>

          {/* Core Services Capability */}
          <div className="space-y-4">
            <h4 className={`text-xs uppercase font-mono tracking-wider font-bold border-b pb-2 ${
              isAgriFood ? "text-emerald-800 border-emerald-100" : "text-brand-blue-800 border-brand-charcoal-100"
            }`}>
              Core Operational Services
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {company.services.map((service: string, idx: number) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-500">
                  <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${
                    isAgriFood ? "text-emerald-500" : "text-brand-gold-500"
                  }`} />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subsidiary Direct Contacts */}
          <div className={`pt-6 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-gray-400 ${
            isAgriFood ? "border-emerald-100" : "border-brand-charcoal-100"
          }`}>
            <div className="space-y-1">
              <span className="font-mono uppercase text-[10px] tracking-wider text-gray-500 block">E-mail Dispatch</span>
              <a href={`mailto:${company.contactEmail}`} className={`font-semibold hover:underline flex items-center gap-1 ${
                isAgriFood ? "text-emerald-850 hover:text-emerald-950" : "text-brand-blue-800"
              }`}>
                <Mail className={`w-3.5 h-3.5 ${isAgriFood ? "text-emerald-500" : "text-brand-gold-500"}`} /> {company.contactEmail}
              </a>
            </div>
            <div className="space-y-1">
              <span className="font-mono uppercase text-[10px] tracking-wider text-gray-500 block">Direct Dial line</span>
              <a href={`tel:${company.contactPhone}`} className={`font-semibold hover:underline flex items-center gap-1 ${
                isAgriFood ? "text-emerald-850 hover:text-emerald-950" : "text-brand-blue-800"
              }`}>
                <Phone className={`w-3.5 h-3.5 ${isAgriFood ? "text-emerald-500" : "text-brand-gold-500"}`} /> {company.contactPhone}
              </a>
            </div>
          </div>

          {/* External Portal Links */}
          <div className={`pt-6 border-t flex items-center justify-between ${
            isAgriFood ? "border-emerald-100" : "border-brand-charcoal-100"
          }`}>
            <div>
              <span className="text-[10px] uppercase font-mono text-gray-500 block">External Digital Portal</span>
              {company.isComingSoon ? (
                <span className={`text-xs font-mono font-semibold mt-1 block ${
                  isAgriFood ? "text-emerald-600" : "text-brand-gold-500"
                }`}>Coming Soon / Internal Sourcing Hub</span>
              ) : (
                <a 
                  href={company.websiteUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className={`text-xs font-mono font-semibold mt-1 flex items-center gap-1 ${
                    isAgriFood ? "text-emerald-650 hover:text-emerald-800" : "text-brand-blue-600 hover:text-brand-gold-500"
                  }`}
                >
                  Visit Subsidiary Website <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <span className={`text-xs font-mono font-bold uppercase tracking-widest ${
              isAgriFood ? "text-emerald-650" : "text-gray-400"
            }`}>{company.city} Office</span>
          </div>

        </div>

      </div>
    </div>
  );
}
