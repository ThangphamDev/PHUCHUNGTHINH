import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import EnhancedServiceCards from '../components/home/EnhancedServiceCards';
import TouristAttractionSection from '../components/home/TouristAttractionSection';
import FacilitiesSection from '../components/home/FacilitiesSection';
import GallerySection from '../components/home/GallerySection';
import TestimonialsSection from '../components/home/TestimonialsSection';
import LocationSection from '../components/home/LocationSection';
import Footer from '../components/layout/Footer';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <HeroSection />

      {/* About Restaurant */}
      <AboutSection />

      {/* Three Main Services with Image Carousel */}
      <EnhancedServiceCards />

      {/* Tourist Attraction - Đảo Chè Thanh Chương */}
      <TouristAttractionSection />

      {/* Facilities & Amenities */}
      <FacilitiesSection />

      {/* Photo Gallery */}
      <GallerySection />

      {/* Customer Reviews */}
      <TestimonialsSection />

      {/* Location & Contact */}
      <LocationSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default HomePage;
