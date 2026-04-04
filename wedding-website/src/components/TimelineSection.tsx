import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Clock, Wine, Heart, UtensilsCrossed, Music } from "lucide-react";

const timelineEvents = [
  { time: "14:00", title: "Ontvangst", description: "Welkom met een glas champagne in de tuinen", icon: Wine },
  { time: "15:00", title: "Ceremonie", description: "Het moment waar we ja zeggen tegen elkaar", icon: Heart },
  { time: "16:00", title: "Toast", description: "Heffen we het glas op de liefde", icon: Wine },
  { time: "18:00", title: "Diner", description: "Een heerlijk diner in romantische sfeer", icon: UtensilsCrossed },
  { time: "21:00", title: "Feest", description: "Dansen tot in de late uurtjes", icon: Music },
];

const TimelineSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="timeline" ref={ref} className="section-padding bg-cream-dark">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="text-gold text-2xl mb-4">✦</p>
          <h2 className="font-display text-3xl sm:text-4xl text-foreground mb-4">Programma</h2>
          <div className="w-16 h-px bg-gold mx-auto opacity-50" />
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gold/30 -translate-x-1/2 hidden sm:block" />

          {timelineEvents.map((event, index) => {
            const Icon = event.icon;
            return (
              <motion.div
                key={event.title}
                className="relative mb-12 last:mb-0"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className={`flex flex-col sm:flex-row items-center gap-4 sm:gap-8 ${index % 2 === 0 ? "" : "sm:flex-row-reverse"}`}>
                  <div className={`flex-1 text-center ${index % 2 === 0 ? "sm:text-right" : "sm:text-left"}`}>
                    <p className="font-body text-xs tracking-[0.2em] uppercase text-gold mb-1">{event.time}</p>
                    <h3 className="font-display text-xl text-foreground mb-1">{event.title}</h3>
                    <p className="font-accent text-muted-foreground italic">{event.description}</p>
                  </div>

                  {/* Center icon */}
                  <div className="relative z-10 w-12 h-12 rounded-full bg-background border border-gold/50 flex items-center justify-center shadow-sm flex-shrink-0">
                    <Icon size={18} className="text-gold" />
                  </div>

                  <div className="flex-1 hidden sm:block" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
