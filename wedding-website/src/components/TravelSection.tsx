import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Car, Train, Hotel, Phone } from "lucide-react";

const travelInfo = [
  {
    icon: Car,
    title: "Parkeren",
    description: "Er is ruime parkeergelegenheid beschikbaar op het landgoed. Volg de borden vanaf de hoofdingang.",
  },
  {
    icon: Train,
    title: "Openbaar Vervoer",
    description: "Station Amsterdam Centraal is op 15 minuten rijden. Neem bus 42 richting Rozenlaan.",
  },
  {
    icon: Hotel,
    title: "Overnachten",
    description: "Hotel De Gouden Leeuw en B&B Rozentuin bevinden zich op loopafstand van de locatie.",
  },
  {
    icon: Phone,
    title: "Taxi & Shuttle",
    description: "Er rijdt een shuttle tussen het station en de locatie. Taxi's kunnen ter plekke besteld worden.",
  },
];

const TravelSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="travel" ref={ref} className="section-padding bg-cream-dark">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold text-2xl mb-4">✦</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-4">Reisinformatie</h2>
          <div className="w-16 h-px bg-gold mx-auto opacity-50" />
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-8">
          {travelInfo.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="bg-background rounded-lg p-8 border border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-12 h-12 rounded-full bg-blush flex items-center justify-center mb-5">
                  <Icon size={20} className="text-gold" />
                </div>
                <h3 className="font-display text-xl text-foreground mb-3">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TravelSection;
