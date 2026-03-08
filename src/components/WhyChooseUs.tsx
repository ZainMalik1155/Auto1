import { Clock, Zap, Award, DollarSign, Heart } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import CounterAnimation from "./CounterAnimation";

const points = [
  { icon: Clock, title: "24 Hour Emergency Service", desc: "We're always available when you need us most." },
  { icon: Zap, title: "Fast Response Time", desc: "We reach most locations within 30-60 minutes." },
  { icon: Award, title: "Experienced Technicians", desc: "Certified professionals with years of expertise." },
  { icon: DollarSign, title: "Affordable Pricing", desc: "Competitive rates with no hidden fees." },
  { icon: Heart, title: "Trusted Since 2014", desc: "Relied upon by local drivers for over a decade." },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            The <span className="gradient-text">Trusted Choice</span> for Towing
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-20">
          {points.map((point, i) => (
            <AnimatedSection key={point.title} delay={i * 0.1}>
              <div className="text-center p-6 rounded-2xl hover:bg-muted/50 transition-colors duration-300">
                <div className="w-14 h-14 rounded-2xl bg-primary-light flex items-center justify-center mx-auto mb-4">
                  <point.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground mb-2 text-sm">{point.title}</h3>
                <p className="text-muted-foreground text-xs leading-relaxed">{point.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 bg-primary rounded-3xl p-10 sm:p-16">
          <CounterAnimation end={10} suffix="+" label="Years Experience" />
          <CounterAnimation end={1000} suffix="+" label="Vehicles Assisted" />
          <CounterAnimation end={24} suffix="/7" label="Service Availability" />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
