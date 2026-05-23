"use client";

import { useEffect, useState } from "react";

import Hero from "@/components/Hero";
import EmergencyBanner from "@/components/EmergencyBanner";
import HowItWorks from "@/components/HowItWorks";
import SymptomChecker from "@/components/SymptomChecker";
import Services from "@/components/Services";
import DoctorRecommendation from "@/components/DoctorRecommendation";
import Testimonials from "@/components/Testimonials";
import Preloader from "@/components/Preloader";

export default function Home() {

  const [loading, setLoading] = useState(true);

  const [recommendedSpecialist, setRecommendedSpecialist] =
    useState("General Physician");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Preloader />;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />

      <EmergencyBanner />

      <HowItWorks />

      <SymptomChecker
        onSpecialistDetected={setRecommendedSpecialist}
      />

      <DoctorRecommendation
        recommendedSpecialist={recommendedSpecialist}
      />

      <Services />

      <Testimonials />
    </div>
  );
}
