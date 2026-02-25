import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import ContactSection from "@/sections/ContactSection";
import LocationSection from "@/sections/LocationSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Contact"
        subtitle="We are here to pray with you, answer questions, and help you plan a visit."
      />
      <main>
        <ContactSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
