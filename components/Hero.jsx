"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Bot, Search } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Background Wrapper */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Glowing Background Elements */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen opacity-50 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-accent/20 rounded-full blur-[150px] mix-blend-screen opacity-40"></div>
        
        {/* Grid Pattern overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="max-w-2xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase mb-8 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              System Online
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground mb-6 leading-tight">
              AI-Powered Personalized <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-blue-400 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
                Healthcare Assistant
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-lg">
              Experience the future of medicine. Advanced bilingual AI (Bengali & English) that analyzes symptoms instantly, detects emergencies, and connects you with top specialists.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <Link
                href="#symptom-checker"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold bg-primary text-primary-foreground rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] hover:-translate-y-1 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-0 group-hover:transition-transform duration-300 ease-out"></div>
                <Bot className="h-5 w-5 relative z-10" />
                <span className="relative z-10">Start Diagnosis</span>
                <ArrowRight className="h-4 w-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#doctors"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-bold bg-secondary/80 border border-border text-foreground rounded-xl hover:bg-secondary hover:border-primary/50 transition-all hover:shadow-[0_0_15px_rgba(6,182,212,0.2)]"
              >
                <Search className="h-5 w-5 text-primary" />
                Find Doctors
                </Link>
              </div>
            </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative lg:h-[550px] hidden lg:flex items-center justify-center"
          >
            {/* Holographic glowing borders */}
            <div className="absolute inset-4 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-3xl blur-xl animate-pulse"></div>
            
            <div className="relative w-full max-w-lg aspect-square md:aspect-auto md:h-full rounded-3xl overflow-hidden border border-primary/20 shadow-2xl bg-card/80 backdrop-blur-xl p-6 flex flex-col justify-between">
              
              {/* Mock AI Chat UI inside the Hero */}
              <div className="flex justify-between items-center border-b border-border/50 pb-4 mb-4">
                <div className="flex items-center gap-2 text-primary">
                  <Bot className="h-5 w-5" />
                  <span className="font-semibold text-sm tracking-wider uppercase">MediMitra AI</span>
                </div>
                <div className="text-xs text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md border border-emerald-400/20 flex items-center gap-1.5">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400"></span>
                  </span>
                  Online
                </div>
              </div>

              <div className="flex-1 flex flex-col gap-4 overflow-hidden mb-4 p-2 justify-end">
                {/* AI Message */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                  className="bg-secondary/70 p-3.5 rounded-2xl rounded-tl-sm border border-primary/10 w-[85%] self-start relative shadow-sm"
                >
                  <p className="text-sm text-foreground leading-relaxed">Hi! I'm MediMitra AI. How are you feeling today? You can describe your symptoms in English or Bengali.</p>
                </motion.div>
                
                {/* User Message */}
                <motion.div 
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.8, duration: 0.4 }}
                  className="bg-primary/20 p-3.5 rounded-2xl rounded-tr-sm border border-primary/30 w-[80%] self-end shadow-sm"
                >
                  <p className="text-sm text-foreground leading-relaxed">I've been having a severe headache and mild fever since morning.</p>
                </motion.div>
                
                {/* AI Processing */}
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.8, duration: 0.4 }}
                  className="bg-secondary/70 p-3.5 rounded-2xl rounded-tl-sm border border-primary/10 w-[75%] self-start relative shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                      <span className="h-1.5 w-1.5 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                    </div>
                    <span className="text-xs text-muted-foreground font-medium">Analyzing symptoms...</span>
                  </div>
                </motion.div>
              </div>

              <Link href="#symptom-checker" className="relative mt-auto group block">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Bot className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
                <div className="block w-full pl-10 pr-12 py-3.5 border border-border/50 rounded-xl leading-5 bg-secondary/30 hover:bg-secondary/50 hover:border-primary/50 transition-all cursor-pointer">
                  <span className="text-muted-foreground/70 sm:text-sm group-hover:text-foreground transition-colors">
                    Click here to describe your symptoms...
                  </span>
                </div>
                <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
                  <div className="h-8 w-8 bg-primary/90 group-hover:bg-primary rounded-lg flex items-center justify-center shadow-md transition-all group-hover:scale-105">
                    <ArrowRight className="h-4 w-4 text-primary-foreground" />
                  </div>
                </div>
              </Link>

            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
