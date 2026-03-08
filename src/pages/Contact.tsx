import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import AnimatedSection from "@/components/AnimatedSection";
import heroImg from "@/assets/hero-towing.jpg";

const Contact = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Contact Us" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/50" />
        </div>
        <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 pt-20">
          <AnimatedSection>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Contact</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mt-3">
              Get in Touch
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <ContactForm />
      <Footer />
    </div>
  );
};

export default Contact;
