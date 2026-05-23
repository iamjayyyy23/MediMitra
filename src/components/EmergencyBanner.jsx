"use client";

import { FiAlertCircle, FiPhoneCall } from "react-icons/fi";

export default function EmergencyBanner() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-red-950 to-red-900 border border-red-500/30 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start lg:items-center justify-between gap-6">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6 text-center sm:text-left">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
            <FiAlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold mb-2">Emergency Medical Situation?</h2>
            <p className="text-red-200/70 max-w-xl text-sm sm:text-base leading-relaxed">
              If you are experiencing severe chest pain, difficulty breathing, or 
              severe bleeding, do not wait for AI analysis. Seek immediate medical 
              attention.
            </p>
          </div>
        </div>
        <button className="w-full md:w-auto bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all shadow-lg shadow-red-950/50">
          <FiPhoneCall className="w-5 h-5" />
          Call Ambulance Now
        </button>
      </div>
    </div>
  );
}
