"use client";

import { motion } from "framer-motion";
import { Activity } from "lucide-react";

export default function Preloader() {
  return (
    <div className="fixed inset-0 z-[999] bg-slate-950 flex flex-col items-center justify-center">

      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
        }}
        className="bg-cyan-500/10 p-6 rounded-full border border-cyan-400/20 shadow-[0_0_40px_rgba(6,182,212,0.3)]"
      >
        <Activity className="h-12 w-12 text-cyan-400" />
      </motion.div>

      <h1 className="mt-6 text-3xl font-bold text-white">
        MediMitra
      </h1>

      <p className="text-slate-400 mt-2">
        Initializing AI Healthcare Assistant...
      </p>

      <div className="mt-8 w-52 h-1 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-cyan-400"
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </div>
  );
}