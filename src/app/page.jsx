import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EmergencyBanner from "@/components/EmergencyBanner";
import HowItWorks from "@/components/HowItWorks";
import SymptomChecker from "@/components/SymptomChecker";
import DoctorGrid from "@/components/DoctorGrid";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main>
        <Hero />
        <EmergencyBanner />
        <HowItWorks />
        <SymptomChecker />
        <DoctorGrid />
        <Services />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
