import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const WelcomeSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold text-2xl mb-4">✦</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-6">
            Welkom
          </h2>
          <div className="w-16 h-px bg-gold mx-auto mb-8 opacity-50" />
          <p className="font-accent text-lg sm:text-xl leading-relaxed text-muted-foreground italic">
            Met grote vreugde en liefde nodigen wij jullie uit om samen met ons 
            deze bijzondere dag te vieren. Het zou ons ontzettend veel betekenen 
            als jullie erbij zijn wanneer wij elkaar het jawoord geven.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeSection;
