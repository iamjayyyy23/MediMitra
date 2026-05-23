"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const features = [
    "AI-driven diagnostic accuracy",
    "Verified network of medical professionals",
    "Secure & confidential patient data",
    "Seamless multilingual support",
  ];

  return (
    <section id="about" className="py-20 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-primary/10 rounded-[3rem] transform -rotate-3 -z-10"></div>
            <div className="bg-card rounded-[2.5rem] p-8 border border-border shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -mr-10 -mt-10"></div>
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl -ml-10 -mb-10"></div>
              
              <div className="relative z-10 space-y-6">
                <div className="flex items-center gap-4 border-b border-border pb-6">
                  <div className="text-4xl font-bold text-primary">50k+</div>
                  <div className="text-sm text-muted-foreground leading-tight">
                    Patients <br /> Assisted
                  </div>
                </div>
                <div className="flex items-center gap-4 border-b border-border pb-6">
                  <div className="text-4xl font-bold text-primary">10k+</div>
                  <div className="text-sm text-muted-foreground leading-tight">
                    Verified <br /> Doctors
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-4xl font-bold text-primary">99%</div>
                  <div className="text-sm text-muted-foreground leading-tight">
                    Positive <br /> Feedback
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Revolutionizing Healthcare Access in India
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              MediMitra was built with a simple vision: to make quality healthcare accessible to everyone. By combining advanced AI symptom analysis with a vast network of verified healthcare professionals, we eliminate the guesswork and delays in finding the right medical care.
            </p>
            
            <ul className="space-y-4 mb-10">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary shrink-0" />
                  <span className="text-foreground font-medium">{feature}</span>
                </li>
              ))}
            </ul>
            
            <div className="bg-secondary/50 p-6 rounded-2xl border border-secondary">
              <p className="italic text-foreground font-medium mb-4">
                &quot;Our mission is to empower patients with knowledge and connect them with the right specialists instantly.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary">
                  MM
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Dr. Anjali Sharma</p>
                  <p className="text-xs text-muted-foreground">Chief Medical Officer</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
