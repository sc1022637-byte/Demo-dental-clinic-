import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Baby, 
  ShieldCheck, 
  HeartPulse, 
  Smile, 
  Layers, 
  Flame, 
  Zap, 
  Grid,
  Activity,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { ServiceItem } from "../types";

export default function Services() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const services: ServiceItem[] = [
    {
      id: "general-dentistry",
      title: "General Dentistry",
      description: "Comprehensive oral health checkups, micro-cavity detection, digital fillings, and preventative care mapping tailored to your biological profile.",
      iconName: "activity",
      accentColor: "from-blue-500 to-indigo-600"
    },
    {
      id: "teeth-cleaning",
      title: "Teeth Cleaning",
      description: "Advanced ultrasonic scaling and air-polishing therapies to dissolve tartar, eradicate stains, and restore deep periodontal hygiene safely.",
      iconName: "sparkles",
      accentColor: "from-teal-400 to-emerald-600"
    },
    {
      id: "teeth-whitening",
      title: "Teeth Whitening",
      description: "Bespoke laser whitening systems achieving up to 8 shades lighter in one relaxed session, with premium zero-sensitivity mineral treatments.",
      iconName: "zap",
      accentColor: "from-amber-400 to-amber-600"
    },
    {
      id: "dental-implants",
      title: "Dental Implants",
      description: "Computer-guided titanium implants capped with artistic zirconia prosthetics, delivering lifelong durability, natural bite, and bone stability.",
      iconName: "layers",
      accentColor: "from-brand-blue to-brand-teal"
    },
    {
      id: "root-canal",
      title: "Root Canal Treatment",
      description: "Microscope-enhanced root canal therapy. 100% sterile, virtually pain-free treatment designed to preserve your natural tooth root.",
      iconName: "heartpulse",
      accentColor: "from-rose-500 to-red-600"
    },
    {
      id: "braces",
      title: "Braces & Aligners",
      description: "State-of-the-art invisible clear aligners and modern ceramic braces to orchestrate beautiful tooth movement with absolute discretion.",
      iconName: "grid",
      accentColor: "from-violet-500 to-purple-600"
    },
    {
      id: "smile-makeover",
      title: "Smile Makeover",
      description: "A comprehensive cosmetic synthesis blending gum contouring, premium veneers, and tooth shaping to build your absolute dream smile.",
      iconName: "smile",
      accentColor: "from-brand-teal to-brand-blue"
    },
    {
      id: "cosmetic-dentistry",
      title: "Cosmetic Veneers",
      description: "Ultra-thin, handcrafted porcelain or composite shells that bond flawlessly to correct structural flaws, discoloration, or gaps.",
      iconName: "shieldcheck",
      accentColor: "from-cyan-500 to-blue-600"
    },
    {
      id: "kids-dentistry",
      title: "Kids Dentistry",
      description: "Gentle, pediatric-friendly preventive treatment, fluoride seals, and playful education to instill happy lifelong oral care habits in children.",
      iconName: "baby",
      accentColor: "from-pink-400 to-rose-500"
    },
    {
      id: "emergency-care",
      title: "Emergency Dental Care",
      description: "Priority 24/7 triage for acute toothaches, crown fractures, bleeding gums, or structural dental trauma, with guaranteed immediate relief.",
      iconName: "flame",
      accentColor: "from-orange-500 to-red-500"
    }
  ];

  const getIcon = (name: string) => {
    const props = { className: "w-6 h-6 transition-all duration-300" };
    switch (name) {
      case "activity": return <Activity {...props} />;
      case "sparkles": return <Sparkles {...props} />;
      case "zap": return <Zap {...props} />;
      case "layers": return <Layers {...props} />;
      case "heartpulse": return <HeartPulse {...props} />;
      case "grid": return <Grid {...props} />;
      case "smile": return <Smile {...props} />;
      case "shieldcheck": return <ShieldCheck {...props} />;
      case "baby": return <Baby {...props} />;
      case "flame": return <Flame {...props} />;
      default: return <Smile {...props} />;
    }
  };

  return (
    <section id="services" className="py-24 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-[20%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-blue/3 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-teal/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/5 border border-brand-blue/10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-brand-blue uppercase">
              Elite Specialities
            </span>
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight"
          >
            Comprehensive Treatment <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-teal to-brand-blue bg-[length:200%_auto] animate-gradient-scroll">
              Tailored for Lifelong Brilliance
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-xl mx-auto leading-relaxed">
            Every clinical procedure is executed with high-grade equipment, 
            an artistic eye for facial symmetry, and absolute sterile precision.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc, idx) => (
            <motion.div
              id={`service-card-${svc.id}`}
              key={svc.id}
              className="group relative rounded-2xl p-6 md:p-8 bg-white border border-slate-200/40 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              whileHover={{ scale: 1.01 }}
            >
              {/* Dynamic Glow Border Effect */}
              <div className="absolute inset-0 border border-brand-blue/0 group-hover:border-brand-teal/30 rounded-2xl transition-colors duration-500 pointer-events-none" />
              
              {/* Glowing decorative background orb */}
              <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-slate-50 group-hover:bg-brand-blue/5 blur-xl transition-colors duration-500 pointer-events-none" />

              <div>
                {/* SVG Icon Container with custom accent gradient */}
                <div className={`p-4 rounded-xl w-fit bg-gradient-to-tr ${svc.accentColor} text-white shadow-md transition-all duration-500 group-hover:scale-110 mb-6`}>
                  {getIcon(svc.iconName)}
                </div>

                <h3 className="text-lg font-display font-bold text-luxury-navy mb-3 group-hover:text-brand-blue transition-colors">
                  {svc.title}
                </h3>
                
                <p className="text-xs text-slate-500 leading-relaxed font-light mb-6">
                  {svc.description}
                </p>
              </div>

              {/* Action trigger button inside card */}
              <button
                id={`service-more-btn-${svc.id}`}
                onClick={() => setSelectedService(svc)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:text-brand-teal transition-colors focus:outline-none cursor-pointer self-start group/btn"
              >
                <span>Read Clinical Scope</span>
                <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Detail Modal Layer (Glassmorphism) */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            id="service-detail-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Dark blur background */}
            <div
              className="absolute inset-0 bg-luxury-navy/60 backdrop-blur-sm"
              onClick={() => setSelectedService(null)}
            />

            {/* Modal Body */}
            <motion.div
              className="relative w-full max-w-lg bg-white rounded-3xl p-8 md:p-10 shadow-2xl border border-slate-100 overflow-hidden z-10"
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25 }}
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-blue via-brand-teal to-brand-gold" />
              
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl bg-gradient-to-tr ${selectedService.accentColor} text-white shadow`}>
                    {getIcon(selectedService.iconName)}
                  </div>
                  <div>
                    <h4 className="text-xl font-display font-bold text-luxury-navy">
                      {selectedService.title}
                    </h4>
                    <span className="text-[10px] uppercase font-mono tracking-wider font-semibold text-brand-teal">
                      Treatment Specification
                    </span>
                  </div>
                </div>
                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedService(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-luxury-navy transition-colors cursor-pointer"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Description & Mock Treatment details */}
              <div className="space-y-6">
                <div>
                  <h5 className="text-xs font-mono tracking-wider text-slate-400 font-bold uppercase mb-2 flex items-center gap-1">
                    <BookOpen size={12} />
                    Overview
                  </h5>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    {selectedService.description}
                  </p>
                </div>

                <div className="bg-slate-50/50 rounded-2xl p-4 border border-slate-200/30">
                  <h5 className="text-xs font-bold text-luxury-navy mb-3">Key Treatment Parameters</h5>
                  <ul className="space-y-2 text-xs text-slate-500 font-light">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      <span><strong>Duration:</strong> Single session checkups to modular plans</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      <span><strong>Sedation:</strong> Topical anesthetic / Conscious sedation available</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      <span><strong>Material Standards:</strong> Bio-compatible custom implants and restorations</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal" />
                      <span><strong>Aesthetic Rule:</strong> Custom matched chroma scale and face profiling</span>
                    </li>
                  </ul>
                </div>

                <div className="flex gap-4 pt-2">
                  <button
                    id="modal-action-book"
                    onClick={() => {
                      setSelectedService(null);
                      const el = document.getElementById("appointment");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex-1 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-teal text-white font-semibold text-xs text-center shadow-lg hover:shadow-brand-blue/20 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                  >
                    Request Consultation
                  </button>
                  <button
                    id="modal-action-close"
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-xs hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
