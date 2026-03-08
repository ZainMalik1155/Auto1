import { motion } from "framer-motion";
import { Phone, MapPin, ChevronDown } from "lucide-react";
import heroImg from "@/assets/hero-towing.jpg";
import towIcon from "@/assets/tow-icon.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Professional towing service"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Floating shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 rounded-full bg-accent/10 blur-3xl floating-animation" />
      <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-primary/10 blur-3xl floating-animation-delayed" />

      {/* Floating tow truck icon */}
      <motion.img
        src={towIcon}
        alt=""
        className="absolute top-32 right-12 w-24 h-24 opacity-20 hidden lg:block"
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="inline-flex items-center gap-2 bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              Available 24/7 — Wayne County, MI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-6"
          >
            24 Hour Towing &{" "}
            <span className="text-accent">Roadside Assistance</span>{" "}
            in Wayne County
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg sm:text-xl text-primary-foreground/70 max-w-xl mb-10 leading-relaxed"
          >
            Fast, professional towing and auto repair services available 24/7 in Dearborn Heights and surrounding areas.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="tel:3139996070" className="btn-accent text-lg gap-3">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a
              href="https://maps.google.com/?q=4970+S+Beech+Daly+St+Dearborn+Heights+MI+48125"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-outline border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-foreground text-lg gap-3"
            >
              <MapPin className="w-5 h-5" />
              Get Directions
            </a>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <ChevronDown className="w-8 h-8 text-primary-foreground/50" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
