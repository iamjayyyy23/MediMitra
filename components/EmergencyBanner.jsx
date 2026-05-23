"use client";

import { motion } from "framer-motion";
import { AlertOctagon, Phone } from "lucide-react";

export default function EmergencyBanner() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative overflow-hidden bg-red-950/40 border border-red-500/50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-[0_0_40px_rgba(239,68,68,0.15)]"
      >
        {/* Glowing background effect */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-red-500/20 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6">
          <div className="bg-red-500/20 p-4 rounded-full border border-red-500/30 shrink-0">
            <AlertOctagon className="h-10 w-10 text-red-500 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-red-50 mb-3">Emergency Medical Situation?</h2>
            <p className="text-red-200/80 text-base md:text-lg max-w-xl">
              If you are experiencing severe chest pain, difficulty breathing, or severe bleeding, do not wait for AI analysis. Seek immediate medical attention.
            </p>
          </div>
        </div>

        <div className="relative z-10 shrink-0 w-full md:w-auto">
          <a href="tel:108" className="w-full md:w-auto inline-flex items-center justify-center gap-3 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-bold transition-colors shadow-lg shadow-red-900/50">
            <Phone className="h-5 w-5" />
            Call Ambulance Now
          </a>
        </div>
      </motion.div>
    </div>
  );
}
