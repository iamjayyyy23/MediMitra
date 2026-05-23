"use client";

import Link from "next/link";
import { FiMail, FiPhone, FiMapPin, FiGlobe, FiMessageCircle, FiShare2 } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-slate-950 pt-12 md:pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold tracking-tight">MediMitra</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Next-generation AI healthcare platform providing instant symptom analysis, emergency detection, and doctor connectivity.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center hover:bg-primary/20 transition-colors group">
                <FiGlobe className="w-5 h-5 group-hover:text-primary" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center hover:bg-primary/20 transition-colors group">
                <FiMessageCircle className="w-5 h-5 group-hover:text-primary" />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-lg bg-slate-900 flex items-center justify-center hover:bg-primary/20 transition-colors group">
                <FiShare2 className="w-5 h-5 group-hover:text-primary" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Platform</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link href="#symptom-check" className="hover:text-primary transition-colors">AI Symptom Checker</Link></li>
              <li><Link href="#doctors" className="hover:text-primary transition-colors">Find Specialists</Link></li>
              <li><Link href="#how-it-works" className="hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="#pricing" className="hover:text-primary transition-colors">AI Vitals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Legal</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Technical Information</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">Contact Support</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-5 h-5 text-primary shrink-0" />
                <span>Haldia, West Bengal, 721606</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="w-5 h-5 text-primary shrink-0" />
                <span>support@medimitra.ai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 MediMitra. Full AI-integrated healthcare system.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="#" className="hover:text-slate-300">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
