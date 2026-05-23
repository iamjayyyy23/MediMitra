"use client";

import { motion } from "framer-motion";
import { FiStar, FiMapPin, FiClock, FiUser, FiSearch, FiFilter, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";
import { doctorsData } from "@/data/doctors";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function DoctorsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-12">
            <Link 
              href="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-primary transition-colors mb-6"
            >
              <FiArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your <span className="text-primary">Specialist</span></h1>
            <p className="text-slate-400 max-w-2xl">
              Browse through our network of verified medical professionals. Filter by specialty, location, or rating to find the perfect match for your needs.
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="flex-1 relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search doctors by name or specialty..."
                className="w-full bg-slate-900 border border-slate-800 rounded-xl py-4 pl-12 pr-4 focus:outline-none focus:border-primary/50 transition-colors"
              />
            </div>
            <button className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 px-6 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-colors">
              <FiFilter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Doctor Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {doctorsData.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/50 transition-all group flex flex-col"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                    <FiUser className="w-8 h-8 text-slate-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-1 leading-tight">{doctor.name}</h3>
                    <p className="text-primary text-sm mb-2">{doctor.specialty}</p>
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center gap-1 bg-yellow-500/10 text-yellow-500 px-1.5 py-0.5 rounded text-[10px] font-bold">
                        <FiStar className="w-2.5 h-2.5 fill-current" />
                        {doctor.rating}
                      </div>
                      <span className="text-slate-500 text-[10px]">{doctor.reviews} Reviews</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 mb-8 text-sm flex-1">
                  <div className="flex items-center gap-2 text-slate-400">
                    <FiClock className="w-4 h-4" />
                    <span>{doctor.exp} Experience</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <span className="font-bold text-slate-200">{doctor.fees}</span>
                    <span>Consultation Fee</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <FiMapPin className="w-4 h-4" />
                    <span className="truncate">{doctor.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  <button className="w-full bg-primary/20 text-primary border border-primary/30 py-3 rounded-xl text-sm font-bold hover:bg-primary hover:text-primary-foreground transition-all">
                    Book Appointment
                  </button>
                  <button className="w-full border border-border py-3 rounded-xl text-sm font-semibold hover:bg-white/5 transition-colors text-slate-400">
                    View Profile
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
