import React from "react";
import { ShieldAlert } from "lucide-react";
import WhoWeAreHero from "../../components/ui/about-us/WhoWeAreHero";
import VisionMission from "../../components/ui/about-us/VisionMission";
import ValuesGrid from "../../components/ui/about-us/ValuesGrid";
import LeadershipBoard from "../../components/ui/about-us/LeadershipBoard";
import OurStory from "@/src/components/ui/about-us/Ourstory";
import LeadershipTimeline from "@/src/components/ui/leadership/LeadershipTimeline";

export default function WhoWeAre() {
  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      <WhoWeAreHero />
      <OurStory />
      <VisionMission />
      <ValuesGrid />
      {/* <LeadershipBoard /> */}
      <LeadershipTimeline/>

      {/* Corporate Governance */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 bg-brand-blue-900 text-white rounded-2xl border border-brand-gold-500/10 flex flex-col md:flex-row gap-8 items-center">
            <div className="p-4 bg-white/5 rounded-2xl shrink-0">
              <ShieldAlert className="w-12 h-12 text-brand-gold-300" />
            </div>
            <div className="space-y-4">
              <span className="text-[10px] uppercase font-mono tracking-widest text-brand-gold-300 font-bold block">Regulatory Frameworks</span>
              <h3 className="text-xl font-display font-medium text-white">Governance & Ethical Framework compliance</h3>
              <p className="text-xs text-gray-300 leading-relaxed font-light">
                IM Integrated MultiWorks holds all subsidiary boards strictly accountable to our Global Ethical Charter. This includes regular external financial accounting audits, fair compensation across logistics hubs, and maintaining active ISO and quarantine accreditations for our agricultural divisions. We represent absolute safety in international commerce.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
