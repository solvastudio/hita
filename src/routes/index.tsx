import { createFileRoute } from "@tanstack/react-router";
import HomeHeader from "../components/HomeHeader";
import HeroSection from "../components/home/HeroSection";
import AboutUsSection from "../components/home/AboutUsSection";
import AmenitiesSection from "../components/home/AmenitiesSection";
import CollectionSection from "../components/home/CollectionSection";
import BookNowSection from "../components/home/BookNowSection";
import GuestReflectionsSection from "../components/home/GuestReflectionsSection";
import GallerySection from "../components/home/GallerySection";
import FaqSection from "../components/home/FaqSection";
import CtaSection from "../components/home/CtaSection";
import ContactSection from "../components/home/ContactSection";
import LocationSection from "../components/home/LocationSection";
import FooterSection from "../components/home/FooterSection";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0908] text-[#f5f5f5] font-sans selection:bg-[#4fb8b2]/20">
      {/* Navigation Header */}
      <HomeHeader />

      {/* Hero Section */}
      <HeroSection />

      {/* About Us Section */}
      <AboutUsSection />

      {/* Amenities Section */}
      <AmenitiesSection />

      {/* Collection Section */}
      <CollectionSection />

      {/* Book Now Section */}
      <BookNowSection />

      {/* Guest Reflections Section */}
      <GuestReflectionsSection />

      {/* Gallery Section */}
      <GallerySection />

      {/* FAQ Section */}
      <FaqSection />

      {/* CTA Section */}
      <CtaSection />

      {/* Location Section */}
      <LocationSection />

      {/* Footer Section */}
      <FooterSection />
    </main>
  );
}
