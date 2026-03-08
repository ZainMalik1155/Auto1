import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import ownerImg from "@/assets/gallery-7.jpg";

const OwnerSection = () => {
  return (
    <section className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left">
            <div className="relative max-w-md mx-auto lg:mx-0">
              <motion.div
                className="rounded-3xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <img src={ownerImg} alt="Sam H. - Owner" className="w-full h-[500px] object-cover object-top" />
              </motion.div>
              <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-2xl px-6 py-3 font-display font-bold shadow-lg">
                Sam H.
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right">
            <span className="text-accent font-semibold text-sm uppercase tracking-wider">Meet the Owner</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 mb-6">
              Sam H.
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Sam has years of industry experience and a strong passion for helping customers. Whether answering questions or ensuring vehicles are repaired correctly, Sam always goes the extra mile.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              His dedication to quality service and customer satisfaction has made Sam's N Son a trusted name in the Dearborn Heights community.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default OwnerSection;
