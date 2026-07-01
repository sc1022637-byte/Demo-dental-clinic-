import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TestimonialItem } from "../types";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const list: TestimonialItem[] = [
    {
      id: "review-1",
      name: "Sarah K.",
      role: "Implant Patient",
      rating: 5,
      comment: "An absolute masterpiece of dental care. I was terrified of dental implants, but their computerized mapping was completely painless! The spa-like clinic felt like a premium lounge rather than a medical workspace. The attention to detail is remarkable.",
      image: "/src/assets/images/patient_female_1782914391575.jpg"
    },
    {
      id: "review-2",
      name: "David M.",
      role: "Cosmetic Patient",
      rating: 5,
      comment: "The laser teeth whitening process took less than an hour, with zero sensitivity. Truly a professional result. The attention to custom color matching and physical comfort is unprecedented. I highly recommend their cosmetic services.",
      image: "/src/assets/images/patient_male_1782914405023.jpg"
    },
    {
      id: "review-3",
      name: "Elena R.",
      role: "Orthodontic Patient",
      rating: 5,
      comment: "Their clean, sterile environment put all my hygiene anxieties to rest. The clear aligner progress was completely virtualized, requiring minimal clinical visits. The entire staff is incredibly friendly and professional.",
      image: "https://picsum.photos/seed/patient3/120/120"
    }
  ];

  const startAutoPlay = () => {
    stopAutoPlay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % list.length);
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    if (isPlaying) {
      startAutoPlay();
    } else {
      stopAutoPlay();
    }
    return () => stopAutoPlay();
  }, [isPlaying, activeIndex]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % list.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
  };

  const activeReview = list[activeIndex];

  return (
    <section id="reviews" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Visual background vector bubbles */}
      <div className="absolute top-[10%] left-[20%] w-60 h-60 bg-brand-blue/3 rounded-full blur-[100px]" />
      <div className="absolute bottom-[10%] right-[20%] w-72 h-72 bg-brand-teal/3 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/5 border border-brand-blue/10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-pulse" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-brand-blue uppercase">
              Patient Voices
            </span>
          </div>
          <h2
            id="reviews-heading"
            className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight"
          >
            Sincere Testimonials <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-teal to-brand-blue bg-[length:200%_auto] animate-gradient-scroll">
              From Our Satisfied Clients
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-lg mx-auto">
            Read actual reflections from patients who experienced our sterile comfort 
            suites and witnessed their customized orthodontic smile transitions.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          id="reviews-carousel"
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {/* Main Card Frame with Glassmorphism */}
          <div className="relative min-h-[350px] sm:min-h-[300px] glass-panel rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200/50 flex flex-col justify-between overflow-hidden">
            {/* Top quote accent */}
            <div className="absolute top-6 right-8 text-brand-blue/10 select-none pointer-events-none">
              <Quote size={80} className="stroke-[1.5]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="space-y-6 flex-1 flex flex-col justify-between"
              >
                {/* 5-Star Row */}
                <div className="flex items-center gap-1">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                  ))}
                </div>

                {/* Patient Comment Text */}
                <p id="review-comment" className="text-sm md:text-base text-slate-600 leading-relaxed font-light italic">
                  "{activeReview.comment}"
                </p>

                {/* Patient Author Metadata Block */}
                <div className="flex items-center gap-4 mt-4 pt-6 border-t border-slate-100">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-brand-teal shrink-0 shadow-sm bg-slate-100">
                    <img
                      src={activeReview.image}
                      alt={activeReview.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 id="review-author-name" className="text-sm font-display font-bold text-luxury-navy">
                      {activeReview.name}
                    </h4>
                    <span id="review-author-role" className="text-[10px] font-mono uppercase tracking-wider text-brand-teal font-semibold">
                      {activeReview.role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Left/Right Directional Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 sm:-left-12 z-10">
            <button
              id="review-prev-btn"
              onClick={handlePrev}
              className="p-3 rounded-full bg-white border border-slate-200/60 shadow-lg text-slate-500 hover:text-brand-blue hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 sm:-right-12 z-10">
            <button
              id="review-next-btn"
              onClick={handleNext}
              className="p-3 rounded-full bg-white border border-slate-200/60 shadow-lg text-slate-500 hover:text-brand-blue hover:bg-slate-50 active:scale-95 transition-all cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Pagination Dot Indicators */}
          <div className="flex justify-center items-center gap-2.5 mt-8">
            {list.map((_, idx) => (
              <button
                id={`review-indicator-${idx}`}
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`transition-all duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? "w-8 h-2 bg-brand-blue rounded-full"
                    : "w-2 h-2 bg-slate-300 rounded-full hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
