"use client";

import { motion } from "framer-motion";
import { 
  BrainCircuit, 
  UserPlus, 
  Search, 
  CalendarCheck, 
  AlertTriangle, 
  Languages 
} from "lucide-react";

const services = [
  {
    icon: BrainCircuit,
    title: "AI Symptom Analysis",
    description: "Describe your symptoms and our advanced AI will provide instant, accurate initial assessments and potential causes.",
  },
  {
    icon: UserPlus,
    title: "Specialist Recommendation",
    description: "Based on your symptom analysis, we automatically recommend the right type of doctor for your specific needs.",
  },
  {
    icon: Search,
    title: "Smart Doctor Search",
    description: "Easily find verified doctors, clinics, and hospitals near you with detailed profiles, ratings, and facilities.",
  },
  {
    icon: CalendarCheck,
    title: "Appointment Booking",
    description: "Book online or in-person consultations instantly with real-time availability and reminders.",
  },
  {
    icon: AlertTriangle,
    title: "Emergency Detection",
    description: "Our AI prioritizes critical symptoms and instantly alerts you to seek immediate emergency medical care.",
  },
  {
    icon: Languages,
    title: "Bengali & English Support",
    description: "Fully accessible platform allowing users to communicate symptoms and receive guidance in their preferred language.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Platform <span className="text-primary">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A comprehensive suite of AI-driven tools designed to streamline your healthcare journey from symptom to specialist.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-card/40 backdrop-blur-md border border-border/50 rounded-3xl p-8 hover:bg-card/60 transition-all duration-300 overflow-hidden"
            >
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-14 h-14 bg-secondary border border-border rounded-2xl flex items-center justify-center mb-6 group-hover:border-primary/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300">
                  <service.icon className="h-7 w-7 text-primary group-hover:text-accent transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
