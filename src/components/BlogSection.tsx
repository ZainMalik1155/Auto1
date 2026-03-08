import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import heroImg from "@/assets/hero-towing.jpg";
import roadsideAssist from "@/assets/roadside-assist.jpg";
import autoRepair from "@/assets/auto-repair.jpg";

const posts = [
  {
    title: "What To Do When Your Car Breaks Down",
    excerpt: "Stay calm and follow these essential steps to ensure your safety when your vehicle breaks down on the road.",
    img: roadsideAssist,
    date: "Mar 1, 2026",
  },
  {
    title: "How To Avoid Roadside Emergencies",
    excerpt: "Regular maintenance and preparation can help prevent unexpected breakdowns. Here are our top tips.",
    img: autoRepair,
    date: "Feb 15, 2026",
  },
  {
    title: "When Should You Call a Tow Truck",
    excerpt: "Not every breakdown requires a tow. Learn when it's best to call for professional towing assistance.",
    img: heroImg,
    date: "Feb 1, 2026",
  },
];

const BlogSection = () => {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <AnimatedSection className="text-center mb-16">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">Blog</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Latest Articles
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <AnimatedSection key={post.title} delay={i * 0.15}>
              <motion.article
                whileHover={{ y: -8 }}
                className="glass-card overflow-hidden group cursor-pointer h-full flex flex-col"
              >
                <div className="relative h-52 overflow-hidden">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-3">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </div>
                  <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">{post.excerpt}</p>
                  <span className="inline-flex items-center gap-1 text-accent text-sm font-semibold mt-4 group-hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
