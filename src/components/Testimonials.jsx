"use client";

import { motion } from "framer-motion";
import { FiStar, FiChevronLeft, FiChevronRight, FiUser } from "react-icons/fi";
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    content: "MediMitra's AI-powered health assessment was incredibly accurate. It recommended the right specialist for my back pain, and I was able to book an appointment within minutes.",
    author: "Amit Dey",
    role: "Patient",
    rating: 5,
  },
  {
    id: 2,
    content: "The bilingual support is a game changer. Being able to explain symptoms in Bengali and get immediate AI analysis made the process so much more comfortable for my family.",
    author: "Sneha Roy",
    role: "Patient",
    rating: 5,
  },
  {
    id: 3,
    content: "The emergency detection feature provides real peace of mind. Knowing that the AI is constantly monitoring for life-threatening signs is invaluable.",
    author: "Priya Das",
    role: "Patient",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section className="py-12 md:py-16 bg-slate-950/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 md:mb-16 gap-6 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Trusted by <span className="text-primary">Patients</span></h2>
            <p className="text-sm md:text-base text-slate-400 max-w-xl">
              Don&apos;t just take our word for it. Here&apos;s what our users have to say about their experience with MediMitra&apos;s AI.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-border flex items-center justify-center hover:bg-white/5 transition-colors">
              <FiChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
            <button className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-border flex items-center justify-center hover:bg-white/5 transition-colors">
              <FiChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-8 relative"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FiStar key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                ))}
              </div>
              <FaQuoteRight className="w-12 h-12 text-primary/10 absolute top-8 right-8" />
              <p className="text-slate-300 leading-relaxed mb-8 italic">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center border-2 border-primary/20 shrink-0">
                  <FiUser className="w-6 h-6 text-slate-500" />
                </div>
                <div>
                  <h4 className="font-bold">{testimonial.author}</h4>
                  <p className="text-primary text-xs font-medium uppercase tracking-wider">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
