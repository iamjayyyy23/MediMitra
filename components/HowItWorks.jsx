"use client";

import { motion } from "framer-motion";
import { Stethoscope, Sparkles, CalendarHeart } from "lucide-react";

const steps = [
  {
    icon: Sparkles,
    title: "1. Enter Symptoms",
    description: "Use voice or text to describe how you're feeling in Bengali or English. Our AI analyzes your input instantly.",
  },
  {
    icon: Stethoscope,
    title: "2. AI Recommends",
    description: "Receive a potential diagnosis and a smart recommendation for the exact specialist you need to see.",
  },
  {
    icon: CalendarHeart,
    title: "3. Book Appointment",
    description: "Choose from verified doctors nearby, check their wait times, and book your slot seamlessly.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 relative bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            How MediMitra <span className="text-primary">Works</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Three simple steps to get the right medical care. Fast, accurate, and completely transparent.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-10"></div>
          
          <div className="grid md:grid-cols-3 gap-12 md:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Number Badge */}
                <div className="w-24 h-24 bg-card border border-primary/30 rounded-full flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(6,182,212,0.15)] relative">
                  <div className="absolute inset-2 bg-secondary rounded-full flex items-center justify-center">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
