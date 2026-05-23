"use client";

import { motion } from "framer-motion";
import { FiActivity, FiUsers, FiSearch, FiCalendar, FiShield, FiGlobe } from "react-icons/fi";

const features = [
  {
    icon: FiActivity,
    title: "AI Symptom Analysis",
    description: "Describe your symptoms and our advanced AI will provide insights into potential health issues instantly."
  },
  {
    icon: FiUsers,
    title: "Specialist Recommendation",
    description: "Based on your symptom analysis, we automatically recommend the right specialist for your specific needs."
  },
  {
    icon: FiSearch,
    title: "Smart Doctor Search",
    description: "Easily find verified doctors nearby, and filter them by specialty, experience, and price."
  },
  {
    icon: FiCalendar,
    title: "Appointment Booking",
    description: "Book online or in-person consultations with your preferred doctors seamlessly."
  },
  {
    icon: FiShield,
    title: "Emergency Detection",
    description: "Our AI model is trained to detect life-threatening symptoms and provide immediate emergency guidance."
  },
  {
    icon: FiGlobe,
    title: "Bengali & English Support",
    description: "Fully supported bilingual platform for users to communicate symptoms and receive guidance in their preferred language."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Platform <span className="text-primary">Capabilities</span></h2>
          <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto">
            A comprehensive suite of AI-driven tools designed to streamline your healthcare journey from symptom to specialist.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 hover:bg-slate-900/50 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
