import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles } from "lucide-react";

interface LoaderProps {
  onComplete: () => void;
}

export default function AnimatedLoader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsExiting(true);
            setTimeout(onComplete, 800); // Wait for exit animation
          }, 400);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
        >
          {/* Animated Background Glow */}
          <div className="absolute inset-0 bg-radial-gradient from-brand-blue/5 via-transparent to-transparent pointer-events-none" />
          
          {/* Dynamic glowing floating orbs */}
          <motion.div
            className="absolute w-72 h-72 rounded-full bg-brand-blue/5 blur-3xl"
            animate={{
              x: [0, 40, -40, 0],
              y: [0, -40, 40, 0],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute w-60 h-60 rounded-full bg-brand-teal/5 blur-3xl"
            animate={{
              x: [0, -30, 30, 0],
              y: [0, 30, -30, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
          />

          {/* Center Logo & Icon Container */}
          <div className="relative flex flex-col items-center text-center z-10 px-6">
            <motion.div
              className="relative p-6 rounded-full bg-slate-50 border border-slate-100/80 shadow-sm flex items-center justify-center mb-6"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
            >
              {/* Outer Glow */}
              <div className="absolute inset-0 rounded-full bg-brand-blue/10 animate-ping opacity-75" style={{ animationDuration: "3s" }} />
              
              {/* Dental SVG Luxury Icon */}
              <svg
                id="loader-dental-icon"
                className="w-12 h-12 text-brand-blue"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2C8 2 5 5 5 9c0 3.5 1.5 6.5 4 8.5V21c0 .6.4 1 1 1h4c.6 0 1-.4 1-1v-3.5c2.5-2 4-5 4-8.5 0-4-3-7-7-7Z" />
                <path d="M9 9c0-1.7 1.3-3 3-3" />
                <path d="M11 15.5h2" />
              </svg>
              
              {/* Sparkle badge */}
              <motion.div
                className="absolute -top-1 -right-1 bg-brand-gold text-white p-1 rounded-full shadow-md"
                animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              >
                <Sparkles size={12} />
              </motion.div>
            </motion.div>

            {/* Elegant Text Reveal */}
            <div className="overflow-hidden mb-2 h-9">
              <motion.h2
                id="loader-title"
                className="text-2xl md:text-3xl font-display font-semibold tracking-wider text-luxury-navy"
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                DENTAL CLINIC
              </motion.h2>
            </div>

            <motion.p
              id="loader-subtitle"
              className="text-xs tracking-[0.3em] text-slate-400 font-sans font-medium uppercase mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Excellence In Oral Care
            </motion.p>

            {/* Loading Progress Bar */}
            <div className="w-48 h-[3px] bg-slate-100 rounded-full overflow-hidden relative mb-2">
              <motion.div
                id="loader-progress-bar"
                className="h-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-gold"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>
            
            <motion.span
              id="loader-percentage"
              className="text-[10px] font-mono font-semibold tracking-widest text-brand-blue/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {progress}%
            </motion.span>
          </div>

          {/* Aesthetic Floating Background Embellishments */}
          <div className="absolute bottom-10 left-10 text-slate-200/50 flex gap-2 items-center pointer-events-none font-mono text-[9px] tracking-widest">
            <span>PRE_LAUNCH_DEMO</span>
            <span className="w-1 h-1 bg-brand-teal rounded-full animate-pulse" />
            <span>v1.0.0</span>
          </div>

          <div className="absolute top-10 right-10 text-slate-200/50 pointer-events-none font-mono text-[9px] tracking-widest">
            EXPERIENCE_LUXURY
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
