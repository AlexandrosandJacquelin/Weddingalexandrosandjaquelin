import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, ExternalLink } from "lucide-react";
import venueImage from "@/assets/venue.jpg";

const VenueSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="venue" ref={ref} className="section-padding bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold text-2xl mb-4">✦</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-4">Locatie</h2>
          <div className="w-16 h-px bg-gold mx-auto opacity-50" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={venueImage}
              alt="Trouwlocatie - Chateau de la Rose"
              className="w-full rounded-lg shadow-xl"
              loading="lazy"
              width={1280}
              height={854}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-4">
              Château de la Rose
            </h3>
            <div className="flex items-start gap-2 mb-4">
              <MapPin size={18} className="text-gold mt-1 flex-shrink-0" />
              <p className="font-body text-sm text-muted-foreground">
                Rozenlaan 42<br />
                1234 AB Amsterdam
              </p>
            </div>
            <p className="font-accent text-lg text-muted-foreground italic mb-8 leading-relaxed">
              Een prachtig landgoed omgeven door romantische tuinen en eeuwenoude bomen. 
              De perfecte plek om onze liefde te vieren met de mensen die ons het dierbaarst zijn.
            </p>

            {/* Map placeholder */}
            <div className="w-full h-48 rounded-lg bg-cream-dark border border-border mb-6 flex items-center justify-center overflow-hidden">
              <iframe
                title="Locatie"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2436.0!2d4.9!3d52.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTLCsDIyJzEyLjAiTiA0wrA1NCcwMC4wIkU!5e0!3m2!1snl!2snl!4v1"
                className="w-full h-full rounded-lg border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-body text-xs tracking-[0.2em] uppercase text-gold hover:text-gold-dark transition-colors duration-300"
            >
              Routebeschrijving <ExternalLink size={14} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VenueSection;
