"use client";

import { useState } from "react";
import Link from "next/link";
import { FiSearch, FiUser, FiMenu, FiActivity } from "react-icons/fi";
import AuthModal from "./AuthModal";
import { AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FiActivity className="w-4 h-4" />
              </div>
              <div>
              <span className="text-xl font-bold tracking-tight">Medi</span><span className="text-xl font-bold tracking-tight text-primary">Mitra</span>
              </div>
            </Link>

            
          </div>

          <div>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
              <Link href="/#symptom-check" className="hover:text-primary transition-colors">Symptom Check</Link>
              <Link href="/#services" className="hover:text-primary transition-colors">Services</Link>
              <Link href="/#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
              <Link href="/doctors" className="hover:text-primary transition-colors">Doctors</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2"
              >
                <FiUser className="w-5 h-5" />
                Login
              </button>
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Start Diagnosis
              </button>
            </div>
            <button className="md:hidden p-2 hover:bg-white/10 rounded-full transition-colors">
              <FiMenu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isAuthModalOpen && (
          <AuthModal 
            isOpen={isAuthModalOpen} 
            onClose={() => setIsAuthModalOpen(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
}
