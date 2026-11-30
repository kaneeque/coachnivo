
import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import CoachListing from "@/components/sections/CoachListing";

export default function HomePage() {
  return (
    <main>
      {/* Website navigation */}
      <Navbar />

      {/* Find a Coach hero section */}
      <HeroSection />

      {/* Coach listing will be implemented next */}
       <CoachListing />
    </main>
  );
}
