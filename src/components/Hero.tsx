import { useEffect, useState, useRef } from "react";
import { motion } from "motion/react";
import { Sparkles, Calendar, ArrowRight, ShieldCheck, Star } from "lucide-react";

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute parallax translations
  const bgParallax = scrollY * 0.3;
  const contentParallax = scrollY * 0.08;
  const imageParallax = scrollY * -0.12;

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-16 md:py-32 flex items-center justify-center bg-white overflow-hidden"
    >
      {/* Animated Glowing Ambient Background Orbs */}
      <div
        className="absolute inset-0 pointer-events-none overflow-hidden"
        style={{ transform: `translateY(${bgParallax}px)` }}
      >
        {/* Soft Royal Blue Orb */}
        <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-blue/5 blur-[120px] mix-blend-multiply animate-pulse-slow" />
        {/* Soft Teal Orb */}
        <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-brand-teal/5 blur-[120px] mix-blend-screen animate-pulse-slow" style={{ animationDelay: "2s" }} />
        {/* Accent Gold Dust */}
        <div className="absolute top-[40%] right-[20%] w-[30%] h-[30%] rounded-full bg-brand-gold/3 blur-[140px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Premium Typography & Reveal Action */}
          <motion.div
            className="lg:col-span-7 space-y-8 text-center lg:text-left"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ transform: `translateY(${contentParallax}px)` }}
          >
            {/* Top Badge: Sparkles & Highlight */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-blue/5 border border-brand-blue/10 shadow-sm">
              <Sparkles className="w-4 h-4 text-brand-gold animate-bounce" />
              <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-brand-blue uppercase">
                World-Class Dental Excellence
              </span>
            </div>

            {/* Staggered Heading Text Reveal */}
            <div className="space-y-4">
              <h1
                id="hero-main-heading"
                className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-luxury-navy leading-[1.1]"
              >
                Experience the Art of a <br />
                <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-teal to-brand-blue bg-[length:200%_auto] animate-gradient-scroll">
                  Beautiful, Radiant
                </span>{" "}
                <br />
                <span className="relative">
                  Confident Smile
                  <span className="absolute -bottom-2 left-0 right-0 h-1.5 bg-brand-gold/30 rounded-full blur-[1px]" />
                </span>
              </h1>
              <p
                id="hero-subtext"
                className="max-w-xl mx-auto lg:mx-0 text-sm md:text-base text-slate-500 leading-relaxed font-light"
              >
                Welcome to a luxury dental experience designed around your utmost comfort, 
                blending pain-free clinical precision, gold-standard hygiene protocols, and 
                cutting-edge oral technology.
              </p>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              {/* Primary Book Appt Button */}
              <button
                id="hero-cta-book"
                onClick={() => onNavigate("appointment")}
                className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-brand-blue via-brand-blue to-brand-teal text-white font-semibold text-sm shadow-xl shadow-brand-blue/20 hover:shadow-brand-blue/30 hover:scale-[1.02] active:scale-100 transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Calendar size={16} />
                <span>Book Appointment</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>

              {/* Secondary Contact Button */}
              <button
                id="hero-cta-contact"
                onClick={() => onNavigate("contact")}
                className="w-full sm:w-auto px-8 py-4 rounded-xl border border-slate-200 hover:border-brand-blue/40 text-slate-700 hover:text-brand-blue hover:bg-slate-50 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-sm cursor-pointer"
              >
                <span>Contact Clinic</span>
              </button>
            </div>

            {/* 5-Star Social Proof Indicators */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 border-t border-slate-100 max-w-lg mx-auto lg:mx-0">
              {/* Yellow glowing stars */}
              <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-100 shadow-sm">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-gold text-brand-gold animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
              <div className="text-xs text-slate-500 font-medium tracking-wide">
                Loved by <span className="font-bold text-luxury-navy">5,000+ Happy Patients</span>. 
                Certified <span className="font-bold text-brand-blue">5-Star Dental Care</span>.
              </div>
            </div>

          </motion.div>

          {/* Right Column: Premium Smiling Patient Illustration with Float effects */}
          <motion.div
            className="lg:col-span-5 relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            {/* Background geometric decorative ring */}
            <div className="absolute w-[110%] h-[110%] border-2 border-dashed border-brand-blue/10 rounded-full animate-spin-slow pointer-events-none" />

            {/* Glowing background behind image */}
            <div className="absolute w-80 h-80 rounded-full bg-brand-blue/10 blur-2xl pointer-events-none" />

            {/* Image Wrapper Frame with Parallax and Float Animation */}
            <div
              className="relative w-full max-w-[400px] aspect-square rounded-[2rem] p-3 bg-white/70 backdrop-blur-sm border border-slate-200/60 shadow-2xl overflow-visible animate-float"
              style={{ transform: `translateY(${imageParallax}px)` }}
            >
              <img
                src="/src/assets/images/hero_patient_smile_1782914375190.jpg"
                alt="Radiant, healthy confident smile"
                className="w-full h-full object-cover rounded-[1.6rem] shadow-inner"
                referrerPolicy="no-referrer"
              />

              {/* Float Widget 1: Gold Badge "Pain-Free Orthodontics" */}
              <motion.div
                className="absolute -top-4 -right-4 glass-panel px-4 py-2.5 rounded-xl border border-white/50 shadow-lg flex items-center gap-2 max-w-[180px] pointer-events-none"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <div className="p-1 rounded-lg bg-brand-gold/10 text-brand-gold">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <div className="text-[10px] font-bold text-luxury-navy leading-tight">Advanced Tech</div>
                  <div className="text-[8px] font-mono text-slate-400">100% Pain-Free</div>
                </div>
              </motion.div>

              {/* Float Widget 2: Luxury Certification "100% Sterile" */}
              <motion.div
                className="absolute -bottom-4 -left-4 glass-panel px-4 py-2.5 rounded-xl border border-white/50 shadow-lg flex items-center gap-2 pointer-events-none"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <svg
                  className="w-5 h-5 text-brand-teal"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <div>
                  <div className="text-[10px] font-bold text-luxury-navy leading-tight">Strict Hygiene</div>
                  <div className="text-[8px] font-mono text-brand-teal font-semibold uppercase">ISO Sterile Certified</div>
                </div>
              </motion.div>
            </div>

            {/* Absolute background accent star */}
            <div className="absolute -top-10 left-10 text-brand-gold/30 animate-pulse" style={{ animationDuration: "4s" }}>
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0l3.05 8.95 8.95 3.05-8.95 3.05-3.05 8.95-3.05-8.95-8.95-3.05 8.95-3.05z" />
              </svg>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Luxury Section Bottom Elegant Wave/Curve Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-16 overflow-hidden z-10 pointer-events-none">
        <svg
          className="absolute bottom-0 w-full h-16 text-slate-50/70"
          preserveAspectRatio="none"
          viewBox="0 0 1440 74"
          fill="currentColor"
        >
          <path d="M0,32L80,37.3C160,43,320,53,480,48C640,43,800,21,960,16C1120,11,1280,21,1360,26.7L1440,32L1440,74L1360,74C1280,74,1120,74,960,74C800,74,640,74,480,74C320,74,160,74,80,74L0,74Z"></path>
        </svg>
      </div>
    </section>
  );
}
