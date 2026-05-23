"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Activity, UserCircle, Home, Users, Grid } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Symptom Check", href: "#symptom-checker" },
    { name: "Services", href: "#services" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Doctors", href: "#doctors" },
  ];

  return (
    <>
      <header
        className={cn(
          "fixed top-0 w-full z-50 transition-all duration-300 border-b",
          isScrolled
            ? "bg-background/60 backdrop-blur-xl border-border/50 shadow-lg shadow-black/20 py-3"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            
            <Link href="#" className="flex items-center gap-2 group">
              <div className="bg-primary/10 text-primary p-2 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-colors shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <Activity className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Medi<span className="text-primary drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Mitra</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full rounded-full shadow-[0_0_8px_rgba(6,182,212,0.8)]"></span>
                </Link>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="#login"
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                <UserCircle className="h-5 w-5" />
                Login
              </Link>
              <Link
                href="#symptom-checker"
                className="px-5 py-2.5 text-sm font-medium bg-primary/10 text-primary border border-primary/30 rounded-full hover:bg-primary hover:text-primary-foreground transition-all shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]"
              >
                Start Diagnosis
              </Link>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/85 backdrop-blur-xl border-t border-border/50 pb-2 sm:pb-4 pt-2 px-4 shadow-[0_-10px_40px_rgba(0,0,0,0.2)]">
        <div className="flex justify-between items-center max-w-md mx-auto relative">
          
          <Link href="#" className="flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground hover:text-primary transition-colors w-16">
            <Home className="h-5 w-5" />
            <span className="text-[10px] font-medium tracking-wide">Home</span>
          </Link>

          <Link href="#doctors" className="flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground hover:text-primary transition-colors w-16">
            <Users className="h-5 w-5" />
            <span className="text-[10px] font-medium tracking-wide">Doctors</span>
          </Link>

          {/* Floating Action Button (Symptom Analyzer) */}
          <div className="w-16 flex justify-center -mt-10 relative z-10">
            <Link 
              href="#symptom-checker" 
              className="flex items-center justify-center h-14 w-14 bg-primary text-primary-foreground rounded-full shadow-[0_0_25px_rgba(6,182,212,0.6)] border-4 border-background hover:scale-105 hover:-translate-y-1 transition-all duration-300"
            >
              <Activity className="h-6 w-6" />
            </Link>
            {/* Pulsing ring behind the button */}
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-primary/40 animate-ping -z-10"></span>
          </div>

          <Link href="#services" className="flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground hover:text-primary transition-colors w-16">
            <Grid className="h-5 w-5" />
            <span className="text-[10px] font-medium tracking-wide">Services</span>
          </Link>

          <Link href="#login" className="flex flex-col items-center justify-center gap-1 p-2 text-muted-foreground hover:text-primary transition-colors w-16">
            <UserCircle className="h-5 w-5" />
            <span className="text-[10px] font-medium tracking-wide">Profile</span>
          </Link>

        </div>
      </div>
    </>
  );
}
