import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import AboutSection from "@/sections/AboutSection";
import ContactCTA from "@/sections/ContactCTA";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Our story"
        subtitle="Coluna El Shaday is a worship church shaped by prayer, creative expression, and a deep commitment to the city of Vinhedo."
      />
      <main>
        <AboutSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
