import Link from "next/link";
import { Activity, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border/50 pt-20 pb-10 relative">
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 rounded-[100%] blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="space-y-6">
            <Link href="#" className="flex items-center gap-2">
              <div className="bg-primary/10 text-primary p-2 rounded-xl border border-primary/20">
                <Activity className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">
                Medi<span className="text-primary drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]">Mitra</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Next-generation AI healthcare platform providing instant symptom analysis, emergency detection, and smart doctor bookings.
            </p>
            <div className="flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-medium text-emerald-500">AI Systems Operational</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">Platform</h3>
            <ul className="space-y-4">
              <li><Link href="#symptom-checker" className="text-sm text-muted-foreground hover:text-primary transition-colors">AI Symptom Checker</Link></li>
              <li><Link href="#doctors" className="text-sm text-muted-foreground hover:text-primary transition-colors">Find Specialists</Link></li>
              <li><Link href="#how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">How it Works</Link></li>
              <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary transition-colors">All Services</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">Legal</h3>
            <ul className="space-y-4">
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Medical Disclaimer</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-foreground mb-6 uppercase tracking-wider text-sm">Contact Support</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">Raiganj, North Dinjapur, 733134</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">+91 8768-MEDI-AI</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-sm text-muted-foreground">support@medimitra.ai</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border/50 flex items-center justify-center">
          <p className="text-xs text-muted-foreground text-center md:text-left">
            &copy; {new Date().getFullYear()} MediMitra Technologies. All rights reserved by Team Gamma.
          </p>
        </div>
      </div>
    </footer>
  );
}
