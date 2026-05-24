import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ProblemSection from "@/components/landing/ProblemSection";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Benefits from "@/components/landing/Benefits";
import AppShowcase from "@/components/landing/AppShowcase";
import Testimonials from "@/components/landing/Testimonials";
import CTFooter from "@/components/landing/CTFooter";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <Features />
        <HowItWorks />
        <Benefits />
        <AppShowcase />
        <Testimonials />
      </main>
      <CTFooter />
    </>
  );
}
