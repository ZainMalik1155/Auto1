import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ServiceCards from "@/components/ServiceCards";
import FAQSection from "@/components/FAQSection";
import AnimatedSection from "@/components/AnimatedSection";
import { motion } from "framer-motion";
import { Truck, Battery, KeyRound, CircleDot, AlertTriangle, Wrench } from "lucide-react";
import heroImg from "@/assets/hero-towing.jpg";
import roadsideAssist from "@/assets/roadside-assist.jpg";
import jumpStart from "@/assets/jump-start.jpg";
import lockout from "@/assets/lockout.jpg";
import tireChange from "@/assets/tire-change.jpg";
import autoRepair from "@/assets/auto-repair.jpg";

const detailedServices = [
  { icon: Truck, title: "24 Hour Towing", desc: "Provide fast and reliable towing services anytime you need assistance. Our fleet is ready to handle any vehicle.", img: heroImg },
  { icon: AlertTriangle, title: "Roadside Assistance", desc: "If your car breaks down, our roadside team is ready to help quickly. We cover all of Wayne County.", img: roadsideAssist },
  { icon: Battery, title: "Jump Start Service", desc: "Dead battery? Our technicians will get your car started again quickly with professional equipment.", img: jumpStart },
  { icon: KeyRound, title: "Lockout Service", desc: "Locked your keys inside the car? We safely unlock vehicles without damage using specialized tools.", img: lockout },
  { icon: CircleDot, title: "Tire Change", desc: "Flat tire on the road? Our team can replace it quickly so you can get back to your destination.", img: tireChange },
  { icon: Wrench, title: "Auto Repair", desc: "Professional auto repair services to keep your vehicle running smoothly. From diagnostics to full repairs.", img: autoRepair },
];

const Services = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img src={autoRepair} alt="Our Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/50" />
        </div>
        <div className="container-custom relative z-10 px-4 sm:px-6 lg:px-8 pt-20">
          <AnimatedSection>
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Do</span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mt-3">
              Our Services
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="space-y-20">
            {detailedServices.map((service, i) => (
              <AnimatedSection key={service.title}>
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}>
                  <div className={i % 2 !== 0 ? "lg:order-2" : ""}>
                    <motion.div
                      className="rounded-3xl overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.5 }}
                    >
                      <img src={service.img} alt={service.title} className="w-full h-[350px] object-cover" />
                    </motion.div>
                  </div>
                  <div className={i % 2 !== 0 ? "lg:order-1" : ""}>
                    <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
                      <service.icon className="w-7 h-7 text-accent" />
                    </div>
                    <h2 className="font-display text-3xl font-bold text-foreground mb-4">{service.title}</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">{service.desc}</p>
                    <a href="tel:3139996070" className="btn-accent mt-6 inline-flex text-sm gap-2">
                      Call For This Service
                    </a>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
};

export default Services;
