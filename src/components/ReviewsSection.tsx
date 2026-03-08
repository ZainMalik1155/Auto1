import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const reviews = [
  { name: "Slim B.", location: "Inkster, MI", text: "I broke down in the middle of the road and called Sam's & Son. They arrived quickly and got my car to the shop fast." },
  { name: "Katie L.", location: "Richmond Hill, Canada", text: "Our car stalled late at night and Sam helped us safely get our vehicle repaired." },
  { name: "Rusty M.", location: "Grand Rapids, MI", text: "Sam unlocked our car and jump-started the battery quickly. Excellent service." },
  { name: "Avani N.", location: "Dearborn, MI", text: "Great service, fast response, and reasonable price." },
];

const ReviewsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((p) => (p + 1) % reviews.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-padding bg-primary">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-12">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mt-3">
            What Our Customers Say
          </h2>
        </AnimatedSection>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <Quote className="w-12 h-12 text-accent mx-auto mb-6 opacity-50" />
              <p className="text-xl sm:text-2xl text-primary-foreground/90 leading-relaxed mb-8 italic">
                "{reviews[current].text}"
              </p>
              <div className="flex items-center justify-center gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="font-display font-bold text-primary-foreground text-lg">{reviews[current].name}</p>
              <p className="text-primary-foreground/60 text-sm">{reviews[current].location}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3 mt-10">
            <button onClick={() => setCurrent((p) => (p - 1 + reviews.length) % reviews.length)} className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            {reviews.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-colors ${i === current ? "bg-accent" : "bg-primary-foreground/20"}`} />
            ))}
            <button onClick={() => setCurrent((p) => (p + 1) % reviews.length)} className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
