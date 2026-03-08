import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import heroImg from "@/assets/hero-towing.jpg";

const AboutPreview = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden">
                <motion.img
                  src={heroImg}
                  alt="Sam's N Son Towing assisting a vehicle"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground rounded-2xl px-6 py-4 font-display font-bold text-lg shadow-lg">
                Est. 2014
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">About Us</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              Wayne County's Trusted Towing Company
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sam's N Son 24 Hour Towing and Auto Repair is Wayne County's trusted towing and roadside assistance company.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Established in 2014, our team provides fast, professional, and reliable automotive services to drivers in need.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Our technicians are certified professionals who care about both cars and customers.
            </p>
            <Link to="/about" className="btn-accent gap-2 text-sm">
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;
