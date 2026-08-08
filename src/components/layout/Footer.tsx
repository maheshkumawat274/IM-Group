import React, { useState } from "react";
import { 
  Building2, Mail, Phone, MapPin, Globe, ArrowRight,
  Linkedin, Twitter, Youtube, ShieldCheck, FileText, Download, 
  Instagram,
  Facebook
} from "lucide-react";
import { COMPANIES, OFFICE_LOCATIONS } from "../../data";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  setActiveCompanyId: (id: string | null) => void;
  setActiveIndustryId: (id: string | null) => void;
}

export default function Footer({ 
  setCurrentPage, 
  setActiveCompanyId,
  setActiveIndustryId 
}: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleLinkClick = (pageId: string) => {
    setCurrentPage(pageId);
    setActiveCompanyId(null);
    setActiveIndustryId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompanyClick = (companyId: string) => {
    setActiveCompanyId(companyId);
    setCurrentPage("our-companies");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-brand-blue-950 border-t border-white/5 text-gray-300 font-sans pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-11 h-11 bg-gradient-to-br from-brand-gold-300 to-brand-gold-500 rounded-lg shadow-md border border-brand-gold-400">
                <span className="font-display font-bold text-lg text-brand-blue-900 tracking-tighter">IM</span>
              </div>
              <div>
                <span className="block text-base font-display font-semibold text-white tracking-wide leading-tight">
                  IM INTEGRATED
                </span>
                <span className="block text-[9px] uppercase font-mono tracking-[0.2em] text-brand-gold-300 font-medium">
                  Multiservices Group
                </span>
              </div>
            </div>
            
            <p className="text-sm text-gray-400 leading-relaxed">
              IM Integrated MultiWorks is an international conglomerate operating market-leading companies across five strategic continents. We excel in logistics, travel services, food export processing, and corporate restructuring advisory.
            </p>

            <div className="pt-2">
              <h4 className="text-xs uppercase font-mono tracking-widest text-brand-gold-300 mb-3 font-semibold">Connect with us</h4>
              <div className="flex space-y-0 space-x-3">
                <a href="#linkedin" className="p-2 bg-white/5 hover:bg-brand-gold-500 hover:text-brand-blue-950 rounded transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://x.com/imgroupofficial" className="p-2 bg-white/5 hover:bg-brand-gold-500 hover:text-brand-blue-950 rounded transition-all">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="https://www.instagram.com/integratedmultiworks/" className="p-2 bg-white/5 hover:bg-brand-gold-500 hover:text-brand-blue-950 rounded transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/integratedmultiworks" className="p-2 bg-white/5 hover:bg-brand-gold-500 hover:text-brand-blue-950 rounded transition-all">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Subsidiaries */}
          <div>
            <h3 className="text-sm font-display font-bold uppercase tracking-widest text-white border-l-2 border-brand-gold-500 pl-3 mb-6">
              Group Companies
            </h3>
            <ul className="space-y-3 text-sm">
              {COMPANIES.map((comp) => (
                <li key={comp.id}>
                  <button 
                    onClick={() => handleCompanyClick(comp.id)}
                    className="hover:text-brand-gold-300 text-gray-400 transition-colors text-left flex items-center justify-between w-full"
                  >
                    <span>{comp.name}</span>
                    <span className="text-[10px] font-mono text-gray-600 group-hover:text-brand-gold-400">{comp.country.split('&')[0]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links & Offices */}
          <div>
            <h3 className="text-sm font-display font-bold uppercase tracking-widest text-white border-l-2 border-brand-gold-500 pl-3 mb-6">
              Core Footprint
            </h3>
            
            <div className="mb-6 space-y-2">
              <h4 className="text-xs font-mono uppercase text-brand-gold-300 font-semibold">Active Locations</h4>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-400">
                <span>• India</span>
                <span>• United Arab Emirates</span>
                <span>• United Kingdom</span>
                <span>• Indonesia</span>
                <span>• Madagascar</span>
                <span>• East Africa Corridor</span>
              </div>
            </div>

            <h3 className="text-sm font-display font-bold uppercase tracking-widest text-white border-l-2 border-brand-gold-500 pl-3 mb-4">
              Resources
            </h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-400">
              <button onClick={() => handleLinkClick("who-we-are")} className="hover:text-brand-gold-300 text-left">About Us</button>
              <button onClick={() => handleLinkClick("what-we-do")} className="hover:text-brand-gold-300 text-left">What We Do</button>
              <button onClick={() => handleLinkClick("investors")} className="hover:text-brand-gold-300 text-left">Investors</button>
              <button onClick={() => handleLinkClick("careers")} className="hover:text-brand-gold-300 text-left">Careers</button>
              <button onClick={() => handleLinkClick("sustainability")} className="hover:text-brand-gold-300 text-left">ESG & Green</button>
              <button onClick={() => handleLinkClick("contact")} className="hover:text-brand-gold-300 text-left">Contact</button>
            </div>
          </div>

          {/* Column 4: Newsletter & Verification */}
          <div className="space-y-6">
            <h3 className="text-sm font-display font-bold uppercase tracking-widest text-white border-l-2 border-brand-gold-500 pl-3 mb-3">
              Investor Relations Brief
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              Subscribe to recieve the quarterly IM Consolidated Performance Digest, ethical business updates, and global expansion announcements.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input 
                  type="email"
                  required
                  placeholder="executive@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-gold-400 focus:border-brand-gold-400"
                />
                <button 
                  type="submit"
                  className="absolute right-2 top-2 p-1 bg-brand-gold-500 text-brand-blue-950 hover:bg-brand-gold-300 rounded transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-brand-gold-300 font-mono">
                  ✓ Successfully registered to investor list.
                </p>
              )}
            </form>

            <div className="p-4 bg-white/5 rounded-lg border border-white/5 flex items-start gap-3">
              <ShieldCheck className="w-6 h-6 text-brand-gold-300 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-semibold text-white">ISO Quality Compliant</h4>
                <p className="text-[10px] text-gray-500 mt-1">
                  Corporate compliance monitored according to strict international legal audit codes.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Lower Corporate bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <div className="mb-4 md:mb-0">
            <span>© 2026 IM Integrated MultiWorks Group. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <a href="#governance" className="hover:text-brand-gold-300 transition-colors">Corporate Code of Conduct</a>
            <a href="#privacy" className="hover:text-brand-gold-300 transition-colors">Privacy Policy & Cookies</a>
            <a href="#terms" className="hover:text-brand-gold-300 transition-colors">Regulatory Filings</a>
            <a href="#disclaimer" className="hover:text-brand-gold-300 transition-colors">Disclaimer</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
