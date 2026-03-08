import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ServiceCards from "@/components/ServiceCards";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutPreview from "@/components/AboutPreview";
import ReviewsSection from "@/components/ReviewsSection";
import GallerySection from "@/components/GallerySection";
import FAQSection from "@/components/FAQSection";
import BlogSection from "@/components/BlogSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <ServiceCards />
      <WhyChooseUs />
      <AboutPreview />
      <ReviewsSection />
      <GallerySection />
      <FAQSection />
      <BlogSection />
      <Footer />
    </div>
  );
};

export default Index;
