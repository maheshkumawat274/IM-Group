import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronDown, Menu, X, ArrowUpRight, Globe, Building2, 
  Briefcase, Activity, ShieldCheck, HeartHandshake, FileSpreadsheet, 
  MapPin, HelpCircle, FileText
} from "lucide-react";
import { COMPANIES, INDUSTRIES } from "../../data";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  setActiveCompanyId: (id: string | null) => void;
  setActiveIndustryId: (id: string | null) => void;
}

const THINK_ARTICLES = [
  {
    id: "think-1",
    title: "AI is ready, but your operating model and change muscle are not",
    sub: "Wipro-HFS Report: 100+ CXOs say AI is scaling, value isn't.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=300&q=80",
    bg: "bg-[#f4f3f7]"
  },
  {
    id: "think-2",
    title: "Global trade needs AI and leaders willing to invest despite uncertainty",
    sub: "The global business landscape is being reshaped in real time. The US recently imposed sweeping new tariffs, prompting more than 60 countries to prepare retaliatory measures.",
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=300&q=80",
    bg: "bg-white"
  },
  {
    id: "think-3",
    title: "Healthcare Analytics & Digital Transformation in Healthcare 2025",
    sub: "The US healthcare system faces a critical challenge: fragmentation. This disconnect between payers, providers, and patients leads to inefficiencies and escalating costs.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=300&q=80",
    bg: "bg-[#f4f3f7]"
  },
  {
    id: "think-4",
    title: "From Complexity to Clarity: Optimizing Supply Chains with GenAI",
    sub: "How GenAI creates efficient supply chains by streamlining inventory management, forecasting demand, identifying bottlenecks, and optimizing logistics.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=300&q=80",
    bg: "bg-white"
  },
  {
    id: "think-5",
    title: "The Next Big Thing: Supply Chain",
    sub: "A Consumer Goods Technology report in collaboration with Wipro.",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80",
    bg: "bg-[#f4f3f7]"
  },
  {
    id: "think-6",
    title: "State of Data4AI Report 2025",
    sub: "Journeys to Help CDAOs Scale Enterprise-Level AI to capture key performance metrics.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80",
    bg: "bg-white"
  }
];

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  setActiveCompanyId,
  setActiveIndustryId 
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);

  const menuItems = [
    { id: "home", label: "Home", hasMega: false },
    { id: "insights", label: "What We Think", hasMega: false },
    { id: "who-we-are", label: "About IM", hasMega: true, megaType: "aboutim" },
    { id: "our-companies", label: "Our Companies", hasMega: true, megaType: "companies" },
    { id: "careers", label: "Careers", hasMega: false },
    { id: "contact", label: "Contact", hasMega: false }
  ];

  const handleNavClick = (id: string) => {
    setCurrentPage(id);
    setActiveCompanyId(null);
    setActiveIndustryId(null);
    setIsOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCompanyClick = (companyId: string) => {
    setActiveCompanyId(companyId);
    setCurrentPage("our-companies");
    setIsOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleIndustryClick = (industryId: string) => {
    setActiveIndustryId(industryId);
    setCurrentPage("industries");
    setIsOpen(false);
    setActiveMegaMenu(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMobileItemClick = (item: typeof menuItems[0]) => {
    if (item.hasMega) {
      setExpandedMobileMenu(expandedMobileMenu === item.megaType ? null : (item.megaType || null));
    } else {
      handleNavClick(item.id);
    }
  };

  const renderMegaMenu = (type: string) => {
    switch (type) {
      case "aboutim":
        return (
          <div className="grid grid-cols-4 gap-8 p-10 bg-white text-gray-900 select-none text-left">
            {/* Title Column */}
            <div className="col-span-1 border-r border-gray-100 pr-6 flex flex-col justify-between">
              <div>
                <div className="border-l-4 border-[#e55b13] pl-3">
                  <h3 className="text-2xl font-bold tracking-tight text-brand-blue-950 font-sans leading-none">About IM</h3>
                  <p className="text-[10px] text-gray-400 font-mono mt-1 font-bold uppercase tracking-wider">Corporate Hub</p>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mt-4 font-sans">
                  IM Integrated MultiWorks Group drives cross-sector growth and standard-setting operational excellence globally.
                </p>
              </div>
              <button 
                onClick={() => handleNavClick("who-we-are")}
                className="mt-6 flex items-center text-xs text-[#e55b13] hover:text-[#ff7121] transition-all font-mono font-bold tracking-wider group cursor-pointer"
              >
                EXPLORE GROUP PROFILE 
                <ArrowUpRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#e55b13]" />
              </button>
            </div>

            {/* Three Sub-sections */}
            <div className="col-span-3 grid grid-cols-3 gap-8">
              {/* Column 1 */}
              <div>
                <h4 className="text-xs font-mono font-bold uppercase text-[#e55b13] tracking-[0.18em] pb-2 border-b border-gray-100">
                  Corporate Profile
                </h4>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <button 
                      onClick={() => handleNavClick("who-we-are")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">About Us</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("global-presence")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Global Presence</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("sustainability")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Sustainability & ESG</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("who-we-are")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Vision & Mission</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("leadership")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Leadership & Management</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 2 */}
              <div className="border-l border-gray-100 pl-6">
                <h4 className="text-xs font-mono font-bold uppercase text-[#e55b13] tracking-[0.18em] pb-2 border-b border-gray-100">
                  What We Do
                </h4>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <button 
                      onClick={() => handleNavClick("what-we-do")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Core Capabilities</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("our-companies")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Our Group Companies</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("industries")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Industries Served</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("home")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Group At A Glance</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                </ul>
              </div>

              {/* Column 3 */}
              <div className="border-l border-gray-100 pl-6">
                <h4 className="text-xs font-mono font-bold uppercase text-[#e55b13] tracking-[0.18em] pb-2 border-b border-gray-100">
                  Investors & Compliance
                </h4>
                <ul className="mt-4 space-y-2.5">
                  <li>
                    <button 
                      onClick={() => handleNavClick("investors")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Investors Hub</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("investors")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Corporate Governance</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("investors")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Audit & Regulatory</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("careers")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Careers & Openings</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                  <li>
                    <button 
                      onClick={() => handleNavClick("contact")} 
                      className="group flex items-center justify-between text-gray-600 hover:text-[#e55b13] font-medium transition-all text-left w-full py-0.5 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm group-hover:translate-x-2 transition-transform duration-200">Corporate HQ Contacts</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "companies":
        return (
          <div className="grid grid-cols-4 gap-8 p-10 bg-white text-gray-900 select-none text-left">
            <div className="col-span-1 border-r border-gray-100 pr-6 flex flex-col justify-between">
              <div>
                <div className="border-l-4 border-[#e55b13] pl-3">
                  <h3 className="text-2xl font-bold tracking-tight text-brand-blue-950 font-sans leading-none">Our Companies</h3>
                  <p className="text-[10px] text-gray-400 font-mono mt-1 font-bold uppercase tracking-wider">Enterprise Map</p>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mt-4 font-sans">
                  Specialized organizations functioning as autonomous growth centers under unified excellence standards.
                </p>
              </div>
              <button 
                onClick={() => handleNavClick("our-companies")}
                className="mt-6 flex items-center text-xs text-[#e55b13] hover:text-[#ff7121] transition-all font-mono font-bold tracking-wider group cursor-pointer"
              >
                VIEW DIRECTORY 
                <ArrowUpRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#e55b13]" />
              </button>
            </div>
            <div className="col-span-3 grid grid-cols-3 gap-x-6 gap-y-4">
              {COMPANIES.map((comp) => (
                <div 
                  key={comp.id} 
                  className="p-3.5 rounded-lg hover:bg-gray-50/80 border border-transparent hover:border-gray-100 hover:shadow-sm transition-all duration-200 group cursor-pointer"
                  onClick={() => handleCompanyClick(comp.id)}
                >
                  <div className="flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-[13px] font-bold text-brand-blue-950 group-hover:text-[#e55b13] transition-colors">
                          {comp.name}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-300 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-[#e55b13] duration-200 shrink-0" />
                      </div>
                      <p className="text-[11px] text-gray-500 mt-1 line-clamp-1 group-hover:text-gray-700 transition-colors font-sans">
                        {comp.tagline}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "whatwethink":
        return (
          <div className="bg-white text-gray-900 select-none text-left p-8">
            <div className="flex justify-between items-center border-b border-gray-100 pb-4 mb-6">
              <div className="border-l-4 border-[#e55b13] pl-3">
                <h3 className="text-2xl font-bold tracking-tight text-brand-blue-950 font-sans leading-none">What We Think</h3>
                <p className="text-[10px] text-gray-400 font-mono mt-1 font-bold uppercase tracking-wider">Thought Leadership & Intelligence</p>
              </div>
              <button 
                onClick={() => handleNavClick("insights")}
                className="flex items-center text-xs text-[#e55b13] hover:text-[#ff7121] transition-all font-mono font-bold tracking-wider group cursor-pointer"
              >
                GO TO INSIGHTS FEED
                <ArrowUpRight className="ml-1 w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform text-[#e55b13]" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto pr-2 space-y-4 scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
              <div className="grid grid-cols-2 gap-4">
                {THINK_ARTICLES.map((art, index) => {
                  const isLeftCol = index % 2 === 0;
                  return (
                    <button
                      key={art.id}
                      onClick={() => handleNavClick("insights")}
                      className={`text-left w-full h-44 rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 hover:bg-gray-50/30 transition-all flex cursor-pointer group ${
                        art.bg
                      }`}
                    >
                      {isLeftCol ? (
                        <>
                          <div className="w-[58%] p-4 flex flex-col justify-between h-full">
                            <div>
                              <h4 className="text-xs sm:text-sm font-bold text-brand-blue-950 line-clamp-2 leading-snug group-hover:text-[#e55b13] transition-colors">
                                {art.title}
                              </h4>
                              <p className="text-[10px] text-gray-500 line-clamp-3 mt-2 leading-relaxed font-sans">
                                {art.sub}
                              </p>
                            </div>
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#e55b13] flex items-center gap-0.5 mt-2">
                              Read Report <ArrowUpRight className="w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                          <div className="w-[42%] h-full relative overflow-hidden">
                            <img
                              src={art.image}
                              alt={art.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-black/5" />
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-[42%] h-full relative overflow-hidden">
                            <img
                              src={art.image}
                              alt={art.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/5" />
                          </div>
                          <div className="w-[58%] p-4 flex flex-col justify-between h-full">
                            <div>
                              <h4 className="text-xs sm:text-sm font-bold text-brand-blue-950 line-clamp-2 leading-snug group-hover:text-[#e55b13] transition-colors">
                                {art.title}
                              </h4>
                              <p className="text-[10px] text-gray-500 line-clamp-3 mt-2 leading-relaxed font-sans">
                                {art.sub}
                              </p>
                            </div>
                            <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#e55b13] flex items-center gap-0.5 mt-2">
                              Read Report <ArrowUpRight className="w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </div>
                        </>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full glass-nav shadow-lg transition-all">
        {/* Upper mini navigation header for multi-national trust details */}
        <div className="hidden lg:block bg-brand-blue-950/80 border-b border-white/5 py-1.5 text-[11px] text-gray-400 px-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center font-mono">
            <div className="flex items-center gap-6">
              <span className="flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-brand-gold-300" /> Multinational Presence: India | UAE | UK | Indonesia | Madagascar
              </span>
              <span>• FTSE / Corporate Grade Standards</span>
            </div>
            <div className="flex items-center gap-4">
              <span>Time: 2026 UTC</span>
              <button onClick={() => handleNavClick("investors")} className="hover:text-white hover:underline transition-colors">Investor Briefing</button>
              <span className="text-brand-gold-300">|</span>
              <button onClick={() => handleNavClick("contact")} className="hover:text-white hover:underline transition-colors">Corporate HQ Enquiries</button>
            </div>
          </div>
        </div>

        {/* Primary Navbar content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-20">
            {/* Logo area */}
            <div onClick={() => handleNavClick("home")} className="flex items-center cursor-pointer">
  {/* Logo */}
  <div className="h-12 w-24 overflow-hidden flex items-center justify-center">
    <img
      src="/imgs/IM - Logo.png"
      alt="IM Group Logo"
      className="h-full w-full object-contain scale-150"
    />
  </div>

  {/* Text */}
  <div className='uppercase'>
    <h2 className="text-lg md:text-xl font-bold text-white">Integrated</h2>
    <p className="text-[12px] md:text-sm text-[#FF752D]">
      Multi-Works Group
    </p>
  </div>
</div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex space-x-1 items-center">
              {menuItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <div 
                    key={item.id}
                    className=""
                    onMouseEnter={() => item.hasMega && setActiveMegaMenu(item.megaType || null)}
                    onMouseLeave={() => setActiveMegaMenu(null)}
                  >
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className={`px-3.5 py-2.5 rounded-md text-[13px] font-medium uppercase tracking-wider flex items-center gap-1 transition-all hover:text-brand-gold-300 cursor-pointer ${
                        isActive 
                          ? "text-brand-gold-300 bg-white/5" 
                          : "text-gray-300"
                      }`}
                    >
                      {item.label}
                      {item.hasMega && <ChevronDown className="w-3.5 h-3.5 opacity-70" />}
                    </button>

                    {/* Mega Menu container on desktop */}
                    <AnimatePresence>
                      {item.hasMega && activeMegaMenu === item.megaType && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.15 }}
                          className="absolute top-full left-4 right-4 xl:left-0 xl:right-0 mx-auto rounded-xl shadow-[0_24px_54px_rgba(15,23,42,0.18)] overflow-hidden z-50 mt-1.5 border-t-4 border-t-[#e55b13] border-b border-x border-gray-100 bg-white text-gray-900 max-w-5xl"
                        >
                          <div className="absolute inset-x-0 -top-2 h-2 bg-transparent" /> {/* Invisible bridge to prevent hover loss */}
                          {renderMegaMenu(item.megaType || "")}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Mobile Hamburger toggle */}
            <div className="flex xl:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-brand-blue-800 transition-colors focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-brand-blue-950 border-t border-brand-blue-800 text-white shadow-inner overflow-hidden"
            >
              <div className="max-h-[70vh] overflow-y-auto px-4 pt-4 pb-8 space-y-1 scrollbar-thin scrollbar-thumb-brand-gold-500/30 scrollbar-track-transparent">
                {menuItems.map((item) => {
                  const isActive = currentPage === item.id;
                  const isExpanded = expandedMobileMenu === item.megaType;
                  return (
                    <div key={item.id} className="border-b border-brand-blue-900/40">
                      <button
                        onClick={() => handleMobileItemClick(item)}
                        className={`w-full text-left px-3 py-3 rounded-md text-sm font-semibold uppercase tracking-wider flex items-center justify-between hover:bg-brand-blue-800 hover:text-brand-gold-300 ${
                          isActive ? "text-brand-gold-300 bg-brand-blue-900" : "text-gray-300"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.hasMega && (
                          <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? "rotate-180 text-brand-gold-300" : "text-gray-400"}`} />
                        )}
                      </button>

                      {/* Display nested options in mobile list if mega menu and isExpanded is true */}
                      {item.hasMega && isExpanded && (
                        <div className="pl-4 pr-2 py-2 mt-1 mb-2 bg-brand-blue-900/30 rounded-lg max-h-72 overflow-y-auto scrollbar-thin scrollbar-thumb-brand-gold-500/30 scrollbar-track-transparent">
                          {item.megaType === "companies" && (
                            <div className="space-y-1">
                              <button 
                                onClick={() => handleNavClick("our-companies")}
                                className="w-full text-left py-2 px-3 text-xs text-brand-gold-300 hover:text-white font-bold block border-b border-white/5 cursor-pointer"
                              >
                                View Companies Directory &rarr;
                              </button>
                              {COMPANIES.map((comp) => (
                                <button
                                  key={comp.id}
                                  onClick={() => handleCompanyClick(comp.id)}
                                  className="w-full text-left py-2 px-3 text-xs text-gray-300 hover:text-brand-gold-300 hover:bg-white/5 rounded block transition-all cursor-pointer"
                                >
                                  • {comp.name} <span className="text-[10px] text-gray-500 font-light block mt-0.5">{comp.tagline}</span>
                                </button>
                              ))}
                            </div>
                          )}

                          {item.megaType === "aboutim" && (
                            <div className="space-y-4 text-left p-2">
                              <div>
                                <span className="block text-[10px] font-mono font-bold uppercase text-brand-gold-300 tracking-wider">Corporate Profile</span>
                                <div className="mt-1.5 space-y-1 pl-2 border-l border-brand-blue-800">
                                  <button onClick={() => handleNavClick("who-we-are")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• About Us</button>
                                  <button onClick={() => handleNavClick("global-presence")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Global Presence</button>
                                  <button onClick={() => handleNavClick("sustainability")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Sustainability & ESG</button>
                                  <button onClick={() => handleNavClick("leadership")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Leadership & Management</button>
                                </div>
                              </div>
                              <div>
                                <span className="block text-[10px] font-mono font-bold uppercase text-brand-gold-300 tracking-wider">What We Do</span>
                                <div className="mt-1.5 space-y-1 pl-2 border-l border-brand-blue-800">
                                  <button onClick={() => handleNavClick("what-we-do")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Core Capabilities</button>
                                  <button onClick={() => handleNavClick("our-companies")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Our Companies</button>
                                  <button onClick={() => handleNavClick("industries")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Industries Served</button>
                                </div>
                              </div>
                              <div>
                                <span className="block text-[10px] font-mono font-bold uppercase text-brand-gold-300 tracking-wider">Investors & Compliance</span>
                                <div className="mt-1.5 space-y-1 pl-2 border-l border-brand-blue-800">
                                  <button onClick={() => handleNavClick("investors")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Investors Relations</button>
                                  <button onClick={() => handleNavClick("careers")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Careers & Openings</button>
                                  <button onClick={() => handleNavClick("contact")} className="w-full text-left py-2 text-xs text-gray-300 hover:text-white block cursor-pointer">• Corporate Contacts</button>
                                </div>
                              </div>
                            </div>
                          )}

                          {item.megaType === "whatwethink" && (
                            <div className="space-y-4 text-left p-2">
                              <button 
                                onClick={() => handleNavClick("insights")}
                                className="w-full text-left py-2 px-3 text-xs text-brand-gold-300 hover:text-white font-bold block border-b border-white/5 cursor-pointer"
                              >
                                View All Insights &rarr;
                              </button>
                              <div className="space-y-3 pt-2">
                                {THINK_ARTICLES.map((art) => (
                                  <button
                                    key={art.id}
                                    onClick={() => handleNavClick("insights")}
                                    className="w-full text-left p-2 hover:bg-white/5 rounded block transition-all cursor-pointer"
                                  >
                                    <span className="text-xs font-bold text-gray-200 block leading-tight hover:text-brand-gold-300">{art.title}</span>
                                    <span className="text-[10px] text-gray-400 block line-clamp-1 mt-0.5">{art.sub}</span>
                                  </button>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
