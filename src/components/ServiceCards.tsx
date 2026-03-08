import { motion } from "framer-motion";
import { Truck, Battery, KeyRound, CircleDot, Wrench, AlertTriangle } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import heroImg from "@/assets/hero-towing.jpg";
import jumpStart from "@/assets/jump-start.jpg";
import lockout from "@/assets/lockout.jpg";
import tireChange from "@/assets/tire-change.jpg";
import roadsideAssist from "@/assets/roadside-assist.jpg";
import autoRepair from "@/assets/auto-repair.jpg";

const services = [
  { icon: Truck, title: "24 Hour Emergency Towing", desc: "Fast and reliable towing services anytime, day or night.", img: heroImg },
  { icon: Battery, title: "Jump Start Service", desc: "Dead battery? We'll get your car started again quickly.", img: jumpStart },
  { icon: KeyRound, title: "Vehicle Lockout Service", desc: "Locked out? We safely unlock vehicles without damage.", img: lockout },
  { icon: CircleDot, title: "Flat Tire Change", desc: "Flat tire on the road? Our team replaces it quickly.", img: tireChange },
  { icon: AlertTriangle, title: "Roadside Assistance", desc: "Car broke down? Our roadside team is ready to help.", img: roadsideAssist },
  { icon: Wrench, title: "Auto Repair Services", desc: "Professional auto repair to keep your vehicle running.", img: autoRepair },
];

const ServiceCards = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">What We Do</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Our Services
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Comprehensive towing and automotive services for every situation.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <AnimatedSection key={service.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                className="glass-card overflow-hidden group cursor-pointer h-full"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                      <service.icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-bold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;
