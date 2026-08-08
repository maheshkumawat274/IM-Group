import React from "react";
import { Linkedin, Mail, ShieldCheck } from "lucide-react";

export default function BoardSection() {
  const leaders = [
    {
      name: "Inderjeet Singh",
      role: "Chairman & Chief Architect, IM Group",
      bio: "Visionary industrial leader with over 25 years of cross-border trade, logistics engineering, and asset development expertise across India, East Africa, and Europe.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
      linkedin: "#"
    },
    {
      name: "Harpreet Singh",
      role: "Managing Director & Global Sourcing Head",
      bio: "Expert in supply chain design, orchestrating multi-million dollar direct-sourcing agritech corridors and multiworks integration systems worldwide.",
      image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
      linkedin: "#"
    },
    {
      name: "Dr. Elena Rostova",
      role: "Chief Science Officer & AI Research Lead",
      bio: "Pioneering researcher specializing in computer vision, optical sorting models, and Generative AI frameworks applied to automated quality auditing.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
      linkedin: "#"
    },
    {
      name: "Marcus Vance",
      role: "Chief Operating Officer",
      bio: "Oversees transcontinental freight routing, international customs compliance protocols, and strategic ESG nearshoring developments.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
      linkedin: "#"
    }
  ];

  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24 border-t border-gray-100 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold-50 border border-brand-gold-200/50 text-[#e55b13] text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#e55b13]" />
            <span>EXECUTIVE BOARD</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-blue-950 font-sans leading-none">
            Corporate Leadership & Management
          </h2>
          
          <p className="text-sm sm:text-base text-gray-500 leading-relaxed max-w-2xl mx-auto font-sans">
            Steered by global experts committed to technological agility, asset-backed durability, and ethical corporate governance.
          </p>
        </div>

        {/* Leaders Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, i) => (
            <div 
              key={i} 
              className="group bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-xl hover:border-gray-200/80 transition-all duration-300 flex flex-col text-left relative overflow-hidden"
            >
              {/* Photo */}
              <div className="w-full aspect-[4/5] rounded-lg overflow-hidden bg-gray-100 relative mb-5 shrink-0">
                <img 
                  src={leader.image} 
                  alt={leader.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top filter grayscale group-hover:grayscale-0 group-hover:scale-102 transition-all duration-500"
                />
              </div>

              {/* Text info */}
              <div className="flex flex-col flex-grow space-y-2">
                <h3 className="text-lg font-bold text-[#1c0c3a] font-sans tracking-tight leading-none">
                  {leader.name}
                </h3>
                
                <p className="text-xs font-semibold text-[#e55b13] uppercase tracking-wide font-mono">
                  {leader.role}
                </p>
                
                <p className="text-xs text-gray-500 leading-relaxed font-sans mt-2">
                  {leader.bio}
                </p>
              </div>

              {/* Social Overlay Info */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="flex gap-2.5">
                  <a 
                    href={leader.linkedin} 
                    className="p-1.5 rounded-full bg-gray-50 hover:bg-[#e55b13]/10 text-gray-400 hover:text-[#e55b13] transition-colors"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="mailto:info@imworks.com" 
                    className="p-1.5 rounded-full bg-gray-50 hover:bg-[#e55b13]/10 text-gray-400 hover:text-[#e55b13] transition-colors"
                    title="Email Contact"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
