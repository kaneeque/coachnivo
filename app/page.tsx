import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";
import HeroSection, { HeroSectionView } from "@/components/sections/HeroSection";
import CoachListing, { CoachListingView } from "@/components/sections/CoachListing";
import HowItWorks from "@/components/sections/HowItWorks";
import Verification from "@/components/sections/Verification";
import ChooseCoach from "@/components/sections/ChooseCoach";
import SessionSetups from "@/components/sections/SessionSetups";
import Faq from "@/components/sections/Faq";
import AppDownload from "@/components/sections/AppDownload";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Suspense fallback={<HeroSectionView />}>
          <HeroSection />
        </Suspense>

        <Suspense fallback={<CoachListingView />}>
          <CoachListing />
        </Suspense>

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
