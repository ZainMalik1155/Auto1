import AnimatedSection from "./AnimatedSection";
import gallery3 from "@/assets/gallery-3.jpg";
import { motion } from "framer-motion";

const HistorySection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Our Story</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              A Legacy of Reliable Service
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sam's N Son was established in 2014 with the goal of providing dependable towing and auto repair services to the Dearborn Heights community.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Since then, the company has built a reputation for reliability, professionalism, and customer satisfaction. We continue to serve Wayne County drivers with the same dedication and care that started it all.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <motion.div
              className="rounded-3xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.5 }}
            >
              <img src={gallery3} alt="Sam's N Son Auto Repair Shop" className="w-full h-[400px] object-cover" />
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
