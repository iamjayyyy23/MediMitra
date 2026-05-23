"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMail, FiLock, FiArrowRight, FiGithub } from "react-icons/fi";

export default function AuthModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("signin");
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  // Close on ESC key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    console.log(`${activeTab === "signin" ? "Signing In" : "Signing Up"} with:`, formData);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    onClose();
    alert(`${activeTab === "signin" ? "Signed in" : "Signed up"} successfully!`);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />

      {/* Modal Content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="p-6 sm:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-white">
                {activeTab === "signin" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                {activeTab === "signin" ? "Enter your details to sign in" : "Join MediMitra for personalized care"}
              </p>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-400 hover:text-white"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* Auth Tabs */}
          <div className="flex border-b border-slate-800 mb-6">
            <button
              onClick={() => setActiveTab("signin")}
              className={`flex-1 pb-3 text-sm font-semibold transition-all relative ${
                activeTab === "signin" ? "text-primary" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Sign In
              {activeTab === "signin" && (
                <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 pb-3 text-sm font-semibold transition-all relative ${
                activeTab === "signup" ? "text-primary" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Sign Up
              {activeTab === "signup" && (
                <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400 ml-1">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-400 ml-1">Password</label>
              <div className="relative">
                <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  required
                  type="password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors text-white"
                />
              </div>
            </div>

            {activeTab === "signin" && (
              <div className="flex justify-end">
                <button type="button" className="text-xs text-primary hover:underline">Forgot password?</button>
              </div>
            )}

            <button 
              disabled={isLoading}
              className="w-full bg-primary text-primary-foreground py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  {activeTab === "signin" ? "Sign In" : "Create Account"}
                  <FiArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-slate-800" />
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">or</span>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          {/* Social Auth */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.48 10.92v3.28h7.84c-.24 1.84-.92 3.36-2.04 4.48-1.2 1.2-3.08 2.48-5.8 2.48-4.68 0-8.52-3.8-8.52-8.48s3.84-8.48 8.52-8.48c2.52 0 4.44.96 5.8 2.32l2.32-2.32C18.44 2.24 15.68 1 12.48 1 6.24 1 1.2 6.04 1.2 12.28s5.04 11.28 11.28 11.28c3.36 0 5.88-1.08 7.88-3.16 2.08-2.08 2.72-5 2.72-7.36 0-.72-.04-1.4-.16-2.12h-10.44z" />
              </svg>
              Google
            </button>
            <button className="flex items-center justify-center gap-2 bg-slate-950 border border-slate-800 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors">
              <FiGithub className="w-4 h-4" />
              GitHub
            </button>
          </div>

          <p className="text-center text-xs text-slate-500 mt-8">
            By continuing, you agree to our <button className="underline hover:text-slate-400">Terms</button> and <button className="underline hover:text-slate-400">Privacy Policy</button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
