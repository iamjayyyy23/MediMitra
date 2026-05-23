"use client";

import { motion } from "framer-motion";
import { FiUserPlus, FiSearch, FiCalendar } from "react-icons/fi";
import { MdOutlineEventAvailable } from "react-icons/md";
import { HiSparkles } from "react-icons/hi2";



const steps = [
  {
    icon: FiSearch,
    title: "1. Enter Symptoms",
    description: "Tell MediMitra AI how you are feeling in English or Bengali. Our AI analyzes your inputs instantly."
  },
  {
    icon: HiSparkles,
    title: "2. AI Recommends",
    description: "Receive personalized diagnostic recommendations and a list of the best specialists for your needs."
  },
  {
    icon:MdOutlineEventAvailable,
    title: "3. Book Appointment",
    description: "Choose from verified doctors nearby, view their availability, and book your visit seamlessly."
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-12 md:py-16 bg-slate-950/50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">How MediMitra <span className="text-primary">Works</span></h2>
        <p className="text-sm md:text-base text-slate-400 mb-12 md:text-base md:mb-16 max-w-2xl mx-auto">
          Three simple steps to get the right medical care. Fast, accurate, and completely transparent.
        </p>

        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-border flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                <step.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
