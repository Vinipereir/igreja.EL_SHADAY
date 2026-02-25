import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import AboutSection from "@/sections/AboutSection";
import ContactCTA from "@/sections/ContactCTA";
import ContactSection from "@/sections/ContactSection";
import DonationsSection from "@/sections/DonationsSection";
import EventsSection from "@/sections/EventsSection";
import GallerySection from "@/sections/GallerySection";
import Hero from "@/sections/Hero";
import LocationSection from "@/sections/LocationSection";
import ScheduleSection from "@/sections/ScheduleSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <Hero />
      <main>
        <AboutSection />
        <ScheduleSection />
        <EventsSection />
        <GallerySection />
        <ContactSection />
        <LocationSection />
        <DonationsSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
