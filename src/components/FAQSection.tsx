import AnimatedSection from "./AnimatedSection";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "Do you offer 24 hour towing?", a: "Yes, our towing service is available 24 hours a day, 7 days a week, including holidays." },
  { q: "How quickly can you arrive?", a: "We typically reach most locations within 30-60 minutes depending on traffic and distance." },
  { q: "What areas do you serve?", a: "We serve Dearborn Heights and surrounding Wayne County areas, including Detroit, Inkster, Garden City, and more." },
  { q: "Do you provide auto repair services?", a: "Yes, we offer comprehensive auto repair services including engine diagnostics, brake repair, and general maintenance." },
  { q: "What should I do if I'm locked out of my car?", a: "Call us at (313) 999-6070 and our lockout specialists will safely unlock your vehicle without causing any damage." },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-custom max-w-3xl">
        <AnimatedSection className="text-center mb-12">
          <span className="text-accent font-semibold text-sm uppercase tracking-wider">FAQ</span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mt-3">
            Frequently Asked Questions
          </h2>
        </AnimatedSection>

        <AnimatedSection>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-card rounded-2xl border border-border px-6 overflow-hidden">
                <AccordionTrigger className="text-left font-display font-semibold text-foreground hover:text-accent py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default FAQSection;
