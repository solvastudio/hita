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
import LocationSection from "../components/home/LocationSection";
import FooterSection from "../components/home/FooterSection";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#0a0908] text-[#f5f5f5] font-sans selection:bg-[#4fb8b2]/20">
      {/* Navigation Header */}
      <div className="relative ">
        <HomeHeader />
      </div>

      {/* Hero Section */}
      <div>
        <HeroSection />
      </div>

      {/* About Us Section */}
      <div className="">
        <AboutUsSection />
      </div>

      {/* Amenities Section */}
      <div className="">
        <AmenitiesSection />
      </div>

      {/* Collection Section */}
      <div className="">
        <CollectionSection />
      </div>

      {/* Book Now Section */}
      <div className="">
        <BookNowSection />
      </div>

      {/* Guest Reflections Section */}
      <div className="">
        <GuestReflectionsSection />
      </div>

      {/* Gallery Section */}
      <div className="">
        <GallerySection />
      </div>

      {/* FAQ Section */}
      <div className="">
        <FaqSection />
      </div>

      {/* CTA Section */}
      <div className="">
        <CtaSection />
      </div>

      {/* Location Section */}
      <div className="">
        <LocationSection />
      </div>

      {/* Footer Section */}
      <div className="">
        <FooterSection />
      </div>
    </main>
  );
}
