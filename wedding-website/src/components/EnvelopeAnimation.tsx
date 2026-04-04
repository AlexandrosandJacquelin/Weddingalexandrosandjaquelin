import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EnvelopeAnimationProps {
  onComplete: () => void;
}

const EnvelopeAnimation = ({ onComplete }: EnvelopeAnimationProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleClick = () => {
    if (!isOpen) {
      setIsOpen(true);
      setTimeout(() => setShowLetter(true), 600);
    }
  };

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(onComplete, 800);
  };

  return (
    <AnimatePresence>
      {!isExiting ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative background */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-blush opacity-20 blur-3xl" />
            <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-champagne opacity-20 blur-3xl" />
          </div>

          <div className="relative flex flex-col items-center">
            {/* Envelope */}
            <motion.div
              className="relative cursor-pointer select-none"
              onClick={handleClick}
              whileHover={!isOpen ? { scale: 1.03 } : {}}
              whileTap={!isOpen ? { scale: 0.98 } : {}}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Envelope body */}
              <div className="relative w-72 h-48 sm:w-96 sm:h-64">
                {/* Back of envelope */}
                <div className="absolute inset-0 rounded-lg bg-cream-dark border border-gold-light shadow-xl" />

                {/* Envelope flap */}
                <motion.div
                  className="absolute top-0 left-0 right-0 origin-top"
                  animate={isOpen ? { rotateX: 180 } : { rotateX: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  style={{ perspective: 800, transformStyle: "preserve-3d", zIndex: isOpen ? 0 : 10 }}
                >
                  <svg viewBox="0 0 384 140" className="w-full drop-shadow-md">
                    <path
                      d="M0,0 L192,120 L384,0 L384,0 L0,0 Z"
                      fill="hsl(38, 25%, 88%)"
                      stroke="hsl(40, 50%, 75%)"
                      strokeWidth="1"
                    />
                    {/* Gold seal */}
                    <circle cx="192" cy="45" r="22" fill="hsl(38, 60%, 50%)" opacity="0.9" />
                    <text x="192" y="50" textAnchor="middle" fill="hsl(40, 33%, 98%)" fontSize="14" fontFamily="serif">♥</text>
                  </svg>
                </motion.div>

                {/* Front of envelope */}
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                  <svg viewBox="0 0 384 256" className="w-full h-full">
                    <rect width="384" height="256" fill="hsl(40, 30%, 94%)" rx="8" />
                    {/* Bottom triangle */}
                    <path
                      d="M0,256 L192,140 L384,256 Z"
                      fill="hsl(38, 25%, 90%)"
                      stroke="hsl(40, 50%, 75%)"
                      strokeWidth="0.5"
                    />
                    {/* Left triangle */}
                    <path
                      d="M0,0 L192,140 L0,256 Z"
                      fill="hsl(38, 28%, 91%)"
                      stroke="hsl(40, 50%, 75%)"
                      strokeWidth="0.5"
                    />
                    {/* Right triangle */}
                    <path
                      d="M384,0 L192,140 L384,256 Z"
                      fill="hsl(38, 28%, 92%)"
                      stroke="hsl(40, 50%, 75%)"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>

                {/* Letter coming out */}
                <AnimatePresence>
                  {showLetter && (
                    <motion.div
                      className="absolute left-4 right-4 sm:left-6 sm:right-6"
                      initial={{ y: 0, opacity: 0 }}
                      animate={{ y: -220, opacity: 1 }}
                      transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
                      style={{ bottom: "50%" }}
                    >
                      <div className="bg-card rounded-lg p-6 sm:p-8 shadow-2xl border border-gold-light text-center">
                        <div className="text-gold mb-3 text-2xl">✦</div>
                        <p className="font-accent text-lg sm:text-xl leading-relaxed text-foreground italic mb-6">
                          "Met liefde nodigen wij jullie uit om onze bijzondere dag met ons te vieren."
                        </p>
                        <div className="w-16 h-px bg-gold mx-auto mb-6 opacity-50" />
                        <motion.button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEnter();
                          }}
                          className="font-body text-sm tracking-[0.2em] uppercase px-8 py-3 border border-gold text-gold hover:bg-primary hover:text-primary-foreground transition-all duration-500 rounded-sm"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Ga naar onze website
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Hint text */}
            {!isOpen && (
              <motion.p
                className="mt-8 font-accent text-muted-foreground text-lg tracking-wide italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
              >
                Klik om te openen
              </motion.p>
            )}
          </div>
        </motion.div>
      ) : (
        <motion.div
          className="fixed inset-0 z-50 bg-background"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          onAnimationComplete={onComplete}
        />
      )}
    </AnimatePresence>
  );
};

export default EnvelopeAnimation;
