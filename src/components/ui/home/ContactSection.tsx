import React from "react";
import { motion } from "motion/react";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { useNavigate } from "react-router-dom";



const REGISTRY_POINTS = [
  { label: "Response Window", value: "12 Hrs" },
  { label: "Verticals Covered", value: "06" },
  { label: "Global Desks", value: "Multi-Region" },
];

export default function ContactSection() {
  const navigate = useNavigate();
  return (
    <section className="py-24 bg-brand-blue-900 relative overflow-hidden">
      {/* subtle background texture: registry grid lines */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative bg-brand-blue-800/40 border border-brand-blue-700 rounded-2xl px-8 py-14 sm:px-14 text-center backdrop-blur-sm"
        >
          {/* registry seal badge */}
          <div className="w-14 h-14 mx-auto rounded-full border border-dashed border-brand-gold-400 flex items-center justify-center mb-6">
            <FileCheck2 className="w-6 h-6 text-brand-gold-400" />
          </div>

          <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold-400 font-semibold">
            Inquiry Registry
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mt-3 max-w-xl mx-auto leading-tight">
            Begin the Corporate Inquiry Protocol
          </h2>
          <p className="text-sm text-gray-100 font-light mt-4 max-w-md mx-auto leading-relaxed">
            Every request is logged, routed, and answered by a dedicated relations officer - no queues, no generic replies.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-brand-gold-500 hover:bg-brand-gold-400
                       text-brand-blue-900 font-semibold text-xs uppercase tracking-widest rounded
                       shadow-lg shadow-brand-gold-500/20 transition-all duration-300 hover:gap-3 cursor-pointer"
          >
            File a Corporate Inquiry
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* registry stat strip */}
          <div className="mt-12 pt-8 border-t border-brand-blue-700 grid grid-cols-3 gap-4 max-w-md mx-auto">
            {REGISTRY_POINTS.map((point) => (
              <div key={point.label}>
                <div className="text-lg font-display font-bold text-white">{point.value}</div>
                <div className="text-[10px] font-mono uppercase tracking-wide text-gray-100 mt-1">
                  {point.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}