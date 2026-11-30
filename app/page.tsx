import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CoachListing from "@/components/sections/CoachListing";
import HowItWorks from "@/components/sections/HowItWorks";
import Verification from "@/components/sections/Verification";
import ChooseCoach from "@/components/sections/ChooseCoach";
import SessionSetups from "@/components/sections/SessionSetups";
import Faq from "@/components/sections/Faq";
import AppDownload from "@/components/sections/AppDownload";

export default function HomePage() {
  return (
    <>
      {/* Website navigation */}
      <Navbar />

      <main>
        {/* Find a Coach hero section */}
        <HeroSection />

        {/* Coach carousels by sport */}
        <CoachListing />

        {/* Scroll-driven "How it works" steps */}
        <HowItWorks />

        <Verification />
        <ChooseCoach />
        <SessionSetups />
        <Faq />
        <AppDownload />
      </main>

      <Footer />
    </>
  );
}
