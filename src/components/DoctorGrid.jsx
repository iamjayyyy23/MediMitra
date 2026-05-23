"use client";

import { motion } from "framer-motion";
import { FiStar, FiMapPin, FiClock, FiArrowRight, FiUser } from "react-icons/fi";
import Link from "next/link";
import { doctorsData } from "@/data/doctors";

export default function DoctorGrid() {
  // Display only first 6 doctors on the home page grid
  const previewDoctors = doctorsData.slice(0, 6);

  return (
    <section id="doctors" className="py-12 md:py-16 bg-slate-950/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Top <span className="text-primary">Specialists</span> Near You</h2>
            <p className="text-sm md:text-base text-slate-400 max-w-xl">
              Consult with our highly-rated medical professionals, or use the AI symptom checker for a personalized recommendation.
            </p>
          </div>
          <Link 
            href="/doctors"
            className="text-primary font-semibold flex items-center gap-2 hover:underline whitespace-nowrap"
          >
            View All Doctors
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {previewDoctors.map((doctor, index) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-20 h-20 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                  <FiUser className="w-10 h-10 text-slate-500" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{doctor.name}</h3>
                  <p className="text-primary text-sm mb-2">{doctor.specialty}</p>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded text-xs font-bold">
                      <FiStar className="w-3 h-3 fill-current" />
                      {doctor.rating}
                    </div>
                    <span className="text-slate-500 text-xs">{doctor.reviews} Reviews</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                <div className="flex items-center gap-2 text-slate-400">
                  <FiClock className="w-4 h-4" />
                  <span>{doctor.exp} Exp</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="font-bold text-slate-200">{doctor.fees}</span>
                  <span>Fees</span>
                </div>
                <div className="flex items-center gap-2 text-slate-400 col-span-2">
                  <FiMapPin className="w-4 h-4" />
                  <span>{doctor.location}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="border border-border py-2.5 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors">
                  Quick View
                </button>
                <button className="bg-primary/20 text-primary border border-primary/30 py-2.5 rounded-xl text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                  Book Now
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
