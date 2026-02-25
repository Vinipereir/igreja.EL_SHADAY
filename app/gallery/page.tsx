import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PageHero from "@/components/PageHero";
import GallerySection from "@/sections/GallerySection";

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <Navbar />
      <PageHero
        title="Gallery"
        subtitle="Moments of worship, prayer, and community captured through light and sound."
      />
      <main>
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
