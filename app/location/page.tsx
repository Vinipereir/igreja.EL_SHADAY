import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import LocationSection from "@/sections/LocationSection";
import ContactCTA from "@/sections/ContactCTA";

export default function LocationPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Location"
        subtitle="Join us in person at Av. Avelino Capellato, 301 - Jardim Tres Irmaos - Vinhedo - SP - 13284-480 - Brazil."
      />
      <main>
        <LocationSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
