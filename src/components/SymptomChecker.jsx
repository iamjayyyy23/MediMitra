"use client";

import { motion } from "framer-motion";
import { FiMessageSquare, FiActivity, FiAlertTriangle, FiSend } from "react-icons/fi";

export default function SymptomChecker() {
  return (
    <section id="symptom-check" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <FiActivity className="w-4 h-4" />
            DIAGNOSTIC ENGINE
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">AI Symptom Checker</h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto">
            Describe how you are feeling. Our advanced AI will analyze your symptoms and provide immediate guidance in your preferred language.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="p-5 md:p-6 border-b border-border flex items-center gap-3">
              <FiMessageSquare className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">Describe Symptoms</h3>
            </div>
            <div className="p-6 md:p-8 flex-1">
              <textarea 
                className="w-full h-32 md:h-40 bg-slate-900/50 border border-border rounded-xl p-4 text-sm focus:outline-none focus:border-primary transition-colors resize-none mb-6"
                placeholder="E.g., I have been experiencing a mild headache and fever for the past two days..."
              ></textarea>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex gap-2 w-full sm:w-auto">
                  <button className="flex-1 sm:flex-none px-4 py-2 rounded-lg bg-slate-800 text-xs font-medium hover:bg-slate-700 transition-colors">
                    MIC
                  </button>
                </div>
                <button className="w-full sm:w-auto bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                  Analyze
                  <FiSend className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="p-5 md:p-6 border-b border-border flex items-center gap-3">
              <FiActivity className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">AI Analysis</h3>
            </div>
            <div className="p-6 md:p-8 flex-1 flex flex-col">
              <div className="flex-1 text-slate-400 text-sm italic mb-8 min-h-[100px]">
                Your AI-generated health analysis will appear here...
              </div>
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-4">
                <FiAlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-red-500 font-semibold text-sm mb-1">Emergency Detection Active</h4>
                  <p className="text-red-200/50 text-[10px] sm:text-xs leading-relaxed">
                    Our AI model is trained to detect life-threatening symptoms and will provide immediate emergency alerts if detected.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        <p className="text-center text-slate-500 text-xs mt-8">
          This assessment is for informational purposes only and is not a substitute for professional medical advice.
        </p>
      </div>
    </section>
  );
}
