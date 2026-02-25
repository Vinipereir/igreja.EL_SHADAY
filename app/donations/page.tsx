import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import DonationsSection from "@/sections/DonationsSection";
import ContactCTA from "@/sections/ContactCTA";

export default function DonationsPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Donations"
        subtitle="Your generosity makes worship, prayer, and outreach possible every week."
      />
      <main>
        <DonationsSection />
        <ContactCTA />
      </main>
      <Footer />
    </div>
  );
}
