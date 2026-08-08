import React, { useState, useEffect } from "react";
import { ArrowRight, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HeroSectionProps {
  setCurrentPage: (page: string) => void;
  setActiveCompanyId: (id: string | null) => void;
}

export default function HeroSection({ setCurrentPage, setActiveCompanyId }: HeroSectionProps) {
  const [activeRightCard, setActiveRightCard] = useState<string>("logistics");
  const [isHovered, setIsHovered] = useState(false);
  const [rotationAngle, setRotationAngle] = useState(0);

  const [activeSlide, setActiveSlide] = useState(0);
  const [progress, setProgress] = useState(0);
   const navigate = useNavigate(); 
  const SLIDES = [
    {
      id: "logistics",
      tag: "IM LOGISTICS | INTEL",
      title: "IM Logistics expands Cold Chain Network",
      shortDesc: "Expanding our state-of-the-art temperature-controlled logistics corridors connecting fresh and critical supply channels between India, UAE, and the United Kingdom.",
      linkId: "logistics"
    },
    {
      id: "foods",
      tag: "IM FOODS | ACCREDITED",
      title: "IM Foods secures elite food safety marks",
      shortDesc: "Securing Grade-A BRCGS and ISO 22000 certifications across main sorting centers, clearing premium export paths into UK and EU food markets.",
      linkId: "foods"
    },
    {
      id: "csc",
      tag: "IM CSC | REGULATORY",
      title: "Strategic Consulting & Advisory solutions",
      shortDesc: "Securing robust cross-border market entry setups and premium corporate compliance structures for high-value sovereign clients.",
      linkId: "csc"
    },
    {
      id: "inspection",
      tag: "IM INSPECTION | COMPLIANCE",
      title: "Sovereign Maritime trade inspection and audit",
      shortDesc: "Deploys portside loading supervisions and high-fidelity bulk commodity quality auditing protocols under strict ISO standards.",
      linkId: "inspection"
    }
  ];

  const TIMER_DURATION = 3000; // 3 seconds to fill the bar

  // Auto-slide effect that updates progress bar smoothly
  useEffect(() => {
    setProgress(0);
    const intervalTime = 30; // 30ms interval
    const totalSteps = TIMER_DURATION / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = (currentStep / totalSteps) * 100;
      if (currentProgress >= 100) {
        setProgress(100);
        clearInterval(timer);
        setActiveSlide((prev) => (prev + 1) % SLIDES.length);
      } else {
        setProgress(currentProgress);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [activeSlide]);

  // Sync left slide change to select the corresponding active right card orbit company
  useEffect(() => {
    setActiveRightCard(SLIDES[activeSlide].linkId);
  }, [activeSlide]);

  useEffect(() => {
    if (isHovered) return;
    let animationFrameId: number;
    let lastTime = performance.now();
    
    const updateRotation = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;
      // 0.008 degrees per millisecond provides a silky smooth, speed-independent rotation
      setRotationAngle((prev) => (prev + 0.008 * delta) % 360);
      animationFrameId = requestAnimationFrame(updateRotation);
    };
    animationFrameId = requestAnimationFrame(updateRotation);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isHovered]);

  const handleCompanyClick = (companyId: string) => {
  setActiveCompanyId(companyId);
  setCurrentPage("our-companies");
  navigate(`/our-companies/${companyId}`); // URL: /our-companies/logistics
  window.scrollTo({ top: 0, behavior: "smooth" });
};

  const orbitCompanies = [
    {
      id: "logistics",
      name: "IM Logistics",
      ring: "outer",
      x: "64.3%",
      y: "10.5%",
      glowColor: "shadow-[0_0_15px_rgba(16,184,129,0.6)] bg-emerald-400",
      desc: "Supply Chain & Cold Chain",
      sub: "Global Network",
      status: "IM Logistics",
      statusDetail: "24/7 Temperature Monitoring Live"
    },
    {
      id: "csc",
      name: "IM CSC Corporate",
      ring: "middle",
      x: "81.2%",
      y: "32%",
      glowColor: "shadow-[0_0_15px_rgba(245,158,11,0.6)] bg-amber-400",
      desc: "Legal & Consulting",
      sub: "India & UK",
      status: "Sovereign Consulting",
      statusDetail: "Corporate Compliance Secured"
    },
    {
      id: "uk",
      name: "IM Foods UK",
      ring: "outer",
      x: "93.3%",
      y: "57.6%",
      glowColor: "shadow-[0_0_15px_rgba(59,130,246,0.6)] bg-blue-400",
      desc: "Agricultural Imports & Trade",
      sub: "United Kingdom",
      status: "IM Foods UK",
      statusDetail: "Agri Imports & Distribution"
    },
    {
      id: "indonesia",
      name: "IM Foods Indonesia",
      ring: "middle",
      x: "74.4%",
      y: "79.1%",
      glowColor: "shadow-[0_0_15px_rgba(20,184,166,0.6)] bg-teal-400",
      desc: "Agricultural Sourcing & Exports",
      sub: "Southeast Asia",
      status: "IM Foods Indonesia",
      statusDetail: "Sourcing & Exports Active"
    },
    {
      id: "madagascar",
      name: "IM Foods Madagascar",
      ring: "outer",
      x: "35.6%",
      y: "89.4%",
      glowColor: "shadow-[0_0_15px_rgba(249,115,22,0.6)] bg-orange-400",
      desc: "Agricultural Sourcing & Exports",
      sub: "East Africa",
      status: "IM Foods Madagascar",
      statusDetail: "Spice Sourcing & Exports Active"
    },
    {
      id: "inspection",
      name: "IM Inspection",
      ring: "middle",
      x: "18.8%",
      y: "68%",
      glowColor: "shadow-[0_0_15px_rgba(168,85,247,0.6)] bg-purple-400",
      desc: "Quality & Compliance",
      sub: "UK & India",
      status: "IM Inspection Services",
      statusDetail: "Quality & Standards Certified"
    },
    {
      id: "foods",
      name: "IM Foods India",
      ring: "outer",
      x: "6.7%",
      y: "42.4%",
      glowColor: "shadow-[0_0_15px_rgba(234,179,8,0.6)] bg-yellow-400",
      desc: "Agricultural Food Processing",
      sub: "India",
      status: "IM Foods India",
      statusDetail: "Contract Farming & Sourcing Live"
    },
    {
      id: "destinations",
      name: "IM Destinations",
      ring: "middle",
      x: "25.6%",
      y: "20.9%",
      glowColor: "shadow-[0_0_15px_rgba(6,182,212,0.6)] bg-cyan-400",
      desc: "Travel & Tourism",
      sub: "UK & UAE",
      status: "IM Destinations",
      statusDetail: "Premium Travel Management Active"
    },
    {
      id: "dubai",
      name: "IM Foods Dubai",
      ring: "outer",
      x: "48.0%",
      y: "5.0%",
      glowColor: "shadow-[0_0_15px_rgba(217,119,6,0.6)] bg-amber-500",
      desc: "General Trading & Agri Imports",
      sub: "Dubai, UAE",
      status: "IM General Trading",
      statusDetail: "Agri Product Imports & Distribution"
    },
    {
      id: "mokshamrit",
      name: "Mokshamrit",
      ring: "middle",
      x: "58%",
      y: "12%",
      glowColor: "shadow-[0_0_15px_rgba(244,63,94,0.6)] bg-rose-500",
      desc: "Fresh Fruits, Veggies & Agro Trading",
      sub: "Maharashtra, India",
      status: "Mokshamrit Operations",
      statusDetail: "Maharashtra Cold Sourcing Active"
    }
  ];

  const currentActiveCompany = orbitCompanies.find(c => c.id === activeRightCard) || orbitCompanies[0];

  return (
    <section 
      id="home-hero"
      className="relative h-auto lg:h-[calc(100vh-120px)] min-h-[750px] lg:min-h-[660px] bg-brand-blue-950 overflow-hidden border-b border-brand-gold-500/10 flex items-center pt-12 pb-28 lg:py-0"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-1/4 top-0 w-[50%] h-[50%] rounded-full bg-brand-gold-500/5 blur-[120px]" />
        <div className="absolute -right-1/4 bottom-0 w-[55%] h-[55%] rounded-full bg-brand-blue-500/10 blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-950 via-transparent to-brand-blue-950/20" />
      </div>

      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center w-full">
          <div className="lg:col-span-7 text-white space-y-5 text-left flex flex-col justify-center min-h-[460px] relative z-20">
            {/* Tag indicator */}
            <div className="h-6 flex items-center">
              <span className="inline-block px-3 py-1 bg-[#FFBA00]/10 border border-[#FFBA00]/30 text-[#FFBA00] rounded font-mono text-[10px] uppercase tracking-[0.25em] font-bold">
                {SLIDES[activeSlide].tag}
              </span>
            </div>
            
            {/* Main Title Block with Orange Triangle Accent */}
            <div className="min-h-[80px] sm:min-h-[96px] md:min-h-[110px] lg:min-h-[120px] xl:min-h-[130px] flex items-start gap-4 sm:gap-5">
              {/* Dynamic Orange Solid Right-Facing Triangle */}
              <div className="shrink-0 pt-2">
                <svg 
                  className="w-7 h-7 sm:w-9 sm:h-9 text-[#FFBA00] fill-current drop-shadow-[0_0_10px_rgba(229,91,19,0.3)]" 
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              {/* Ultra-Bold Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[40px] xl:text-[44px] font-display font-black tracking-tight leading-tight uppercase text-white">
                {SLIDES[activeSlide].title}
              </h1>
            </div>

            {/* Shortened Description */}
            <div className="min-h-[56px] sm:min-h-[64px] md:min-h-[72px] lg:min-h-[80px]">
              <p className="text-xs sm:text-sm md:text-base text-gray-300 max-w-xl leading-relaxed font-sans font-normal">
                {SLIDES[activeSlide].shortDesc}
              </p>
            </div>

            {/* Custom Interactive Explore Button */}
            <div className="pt-1">
              <button 
                onClick={() => handleCompanyClick(SLIDES[activeSlide].linkId)}
                className="px-6 py-3 border border-[#FFBA00] bg-[#FFBA00]/10 hover:bg-[#FFBA00]/25 text-white font-mono font-bold text-xs uppercase tracking-[0.18em] rounded shadow-lg flex items-center gap-3 transition-all cursor-pointer hover:translate-x-1 duration-300"
              >
                Learn more <ArrowRight className="w-4 h-4 text-[#FFBA00]" />
              </button>
            </div>

            {/* Progress Segment Indicators (Timer filling over 3s) */}
            <div className="flex items-center gap-3 w-full max-w-md pt-6">
              {SLIDES.map((slide, index) => {
                const isActive = activeSlide === index;
                return (
                  <button
                    key={slide.id}
                    onClick={() => {
                      setActiveSlide(index);
                      setProgress(0);
                    }}
                    className="flex-1 group focus:outline-none cursor-pointer py-2"
                  >
                    <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden relative">
                      <div 
                        className={`h-full bg-[#FFBA00] transition-all duration-[30ms] ease-linear`}
                        style={{ 
                          width: `${isActive ? progress : 0}%`,
                          transitionProperty: isActive ? 'width' : 'none'
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 h-full flex items-center justify-center lg:justify-end relative min-h-[260px] lg:min-h-[500px] select-none">
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none rounded-2xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-gold-500/5 blur-[80px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-brand-blue-500/10 blur-[60px] pointer-events-none" />

            <div 
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative w-full max-w-[440px] xs:max-w-[480px] sm:max-w-[500px] aspect-square mx-auto lg:mr-0 flex items-center justify-center scale-[0.82] xs:scale-[0.90] sm:scale-100 transition-all duration-500"
            >
              <div className={`absolute w-[88%] h-[88%] rounded-full border border-white/[0.04] pointer-events-none ${isHovered ? "" : "animate-spin-slow-reverse"}`} />
              <div className="absolute w-[88%] h-[88%] rounded-full border border-dashed border-brand-gold-500/[0.02] pointer-events-none" />
              
              <div className={`absolute w-[66%] h-[66%] rounded-full border border-dashed border-white/[0.06] pointer-events-none ${isHovered ? "" : "animate-spin-slow"}`} />
              <div className="absolute w-[66%] h-[66%] rounded-full border border-dotted border-brand-blue-500/[0.1] pointer-events-none" />
              
              <div className={`absolute w-[46%] h-[46%] rounded-full border border-dotted border-white/[0.08] pointer-events-none ${isHovered ? "" : "animate-spin-slow-reverse"}`} />

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center z-10">
                <div className="absolute inset-0 rounded-full border border-brand-gold-500/10 animate-ping opacity-40 duration-3000" />
                <div className={`absolute inset-2 rounded-full border border-dashed border-brand-gold-500/30 pointer-events-none ${isHovered ? "" : "animate-spin-slow"}`} />
                
                <div className="absolute inset-4 rounded-full bg-brand-blue-950 border border-brand-blue-800 flex flex-col items-center justify-center shadow-[inset_0_0_20px_rgba(212,175,55,0.08)]">
                  <Shield className="w-7 h-7 text-brand-gold-400 animate-pulse duration-2000" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-brand-gold-300 mt-1">
                    IM GROUP
                  </span>
                </div>
              </div>

              {(() => {
                const activeIndex = orbitCompanies.findIndex(c => c.id === activeRightCard);
                const activeAngle = activeIndex !== -1 ? (activeIndex * (360 / orbitCompanies.length) + rotationAngle) % 360 : 0;
                const activeRadius = activeIndex !== -1 ? (orbitCompanies[activeIndex].ring === 'outer' ? 44 : 33) : 44;
                return (
                  <div 
                    className="absolute h-[1px] bg-gradient-to-r from-brand-gold-500/0 via-brand-gold-500/35 to-brand-gold-500/80 pointer-events-none z-0"
                    style={{ 
                      transformOrigin: "left center",
                      transform: `rotate(${activeAngle}deg)`,
                      width: `${activeRadius}%`,
                      top: "50%",
                      left: "50%"
                    }} 
                  />
                );
              })()}

              {orbitCompanies.map((comp, idx) => {
                const isSelected = activeRightCard === comp.id;
                const baseAngle = idx * (360 / orbitCompanies.length);
                const angle = (baseAngle + rotationAngle) % 360;
                const rad = (angle * Math.PI) / 180;
                const radius = comp.ring === 'outer' ? 44 : 33;
                const posX = `${50 + radius * Math.cos(rad)}%`;
                const posY = `${50 + radius * Math.sin(rad)}%`;

                return (
                  <a
                    key={comp.id}
                    href="#our-companies"
                    style={{ left: posX, top: posY }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20 transition-[transform] duration-300 block select-none cursor-pointer"
                    onMouseEnter={() => {
                      setIsHovered(true);
                      setActiveRightCard(comp.id);
                    }}
                    onMouseLeave={() => {
                      setIsHovered(false);
                    }}
                    onTouchStart={(e) => {
                      e.preventDefault();
                      setIsHovered(true);
                      setActiveRightCard(comp.id);
                      handleCompanyClick(comp.id);
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      handleCompanyClick(comp.id);
                    }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleCompanyClick(comp.id);
                    }}
                  >
                    <span
                      className={`flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full border text-[9px] sm:text-[11px] font-mono font-bold tracking-wide transition-all duration-300 shadow-xl ${
                        isSelected 
                          ? "bg-brand-blue-950 border-brand-gold-500 text-brand-gold-300 scale-105 shadow-[0_0_20px_rgba(212,175,55,0.25)] z-30" 
                          : "bg-brand-blue-950/90 border-brand-blue-800/80 text-gray-300 hover:border-brand-gold-500/50 hover:text-white hover:scale-102 z-20"
                      }`}
                    >
                      <span className="relative flex h-1.5 w-1.5 shrink-0">
                        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${comp.glowColor}`}></span>
                        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${comp.glowColor}`}></span>
                      </span>
                      <span className="whitespace-nowrap">{comp.name}</span>
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 bg-brand-blue-950/95 border border-brand-blue-800/80 px-4 py-3 sm:px-5 sm:py-3.5 rounded-xl shadow-2xl flex items-center gap-3.5 z-30 w-[calc(100%-32px)] max-w-sm sm:max-w-md justify-center glass-card-dark transition-all duration-300">
        <span className="flex h-2.5 w-2.5 relative shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
        </span>
        <div className="text-[11px] sm:text-xs font-mono text-left leading-tight">
          <div className="text-white font-bold flex items-center gap-1.5 flex-wrap">
            {currentActiveCompany.status}
            <span className="text-brand-gold-400 text-[9px] font-normal px-1.5 py-0.5 bg-brand-gold-500/10 rounded border border-brand-gold-500/20">{currentActiveCompany.sub}</span>
          </div>
          <div className="text-gray-400 mt-1">{currentActiveCompany.statusDetail}</div>
        </div>
      </div>
    </section>
  );
}
