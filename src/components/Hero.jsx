"use client";

import { motion } from "framer-motion";
import { FiActivity, FiArrowRight, FiMessageSquare } from "react-icons/fi";
import { FaStethoscope } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="relative pt-24 pb-12 md:pt-28 md:pb-16 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI SYSTEM ONLINE
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6"
            >
              AI-Powered <br />
              <span className="text-primary">Personalized</span> <br />
              Healthcare Assistant
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-400 max-w-2xl mb-10 leading-relaxed"
            >
              Experience the future of medicine. Advanced bilingual AI (Bengali & English) 
              that analyzes symptoms instantly, detects emergencies, and connects you with top specialists.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button className="w-full sm:w-auto bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-all transform hover:scale-105">
                Check Diagnosis
                <FaStethoscope className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto border border-border px-8 py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-white/5 transition-all">
                Find Doctors
                <FiArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex-1 relative"
          >
            <div className="relative z-10 bg-card border border-border rounded-2xl p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-6 border-b border-border pb-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                  <FiMessageSquare className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold">MediMitra AI</h3>
                  <p className="text-xs text-green-500">Active now</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-slate-800/50 rounded-lg p-4 max-w-[80%]">
                  <p className="text-sm">Hello! I&apos;m MediMitra AI. How are you feeling today? You can describe your symptoms in English or Bengali.</p>
                </div>
                <div className="bg-primary/20 rounded-lg p-4 max-w-[80%] ml-auto">
                  <p className="text-sm">I&apos;ve been having severe headaches and low fever since morning.</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 max-w-[80%]">
                  <p className="text-sm italic">Analyzing symptoms...</p>
                </div>
              </div>

              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type your symptoms here..."
                  className="w-full bg-slate-900 border border-border rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground p-1.5 rounded-md">
                  <FiArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 blur-[120px] rounded-full -z-10"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
