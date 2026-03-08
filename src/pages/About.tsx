import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OwnerSection from "@/components/OwnerSection";
import HistorySection from "@/components/HistorySection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ReviewsSection from "@/components/ReviewsSection";
import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-towing.jpg";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImg} alt="About Sam's N Son" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/50" />
        </div>
        <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 pt-20">
          <AnimatedSection>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mt-3">
              Our Story
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* About Content */}
      <section className="section-padding">
        <div className="container-custom max-w-3xl">
          <AnimatedSection>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Sam's N Son 24 Hour Towing and Auto Repair is Wayne County's trusted towing and roadside assistance company. Established in 2014, our team provides fast, professional, and reliable automotive services to drivers in need.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our technicians are certified professionals who care about both cars and customers. We're committed to getting you back on the road safely and efficiently.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <OwnerSection />
      <HistorySection />
      <WhyChooseUs />
      <ReviewsSection />
      <Footer />
    </div>
  );
};

export default About;
