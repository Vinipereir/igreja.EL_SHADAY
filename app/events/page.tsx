import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import EventsSection from "@/sections/EventsSection";
import ContactCTA from "@/sections/ContactCTA";

export default function EventsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Events"
        subtitle="Worship nights, prayer gatherings, and community experiences throughout the week."
      />
      <main>
        <EventsSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
