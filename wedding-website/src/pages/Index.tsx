import { useState } from "react";
import EnvelopeAnimation from "@/components/EnvelopeAnimation";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import WelcomeSection from "@/components/WelcomeSection";
import TimelineSection from "@/components/TimelineSection";
import VenueSection from "@/components/VenueSection";
import TravelSection from "@/components/TravelSection";
import GallerySection from "@/components/GallerySection";
import Footer from "@/components/Footer";

const Index = () => {
  const [showSite, setShowSite] = useState(false);

  if (!showSite) {
    return <EnvelopeAnimation onComplete={() => setShowSite(true)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <WelcomeSection />
      <TimelineSection />
      <VenueSection />
      <TravelSection />
      <GallerySection />
      <Footer />
    </div>
  );
};

export default Index;
