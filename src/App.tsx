import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronUp, Phone } from "lucide-react";

// Component Imports
import AnimatedLoader from "./components/AnimatedLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import AppointmentForm from "./components/AppointmentForm";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor viewport scrolling mechanics
  useEffect(() => {
    const handleScroll = () => {
      // 1. Progress Bar calculation
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      // 2. Floating action triggers
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll helper matching navigation triggers
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 72; // Adjust based on navbar padding
      const offset = element.offsetTop - navbarHeight;
      window.scrollTo({
        top: offset,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="relative min-h-screen text-slate-800 bg-white font-sans antialiased overflow-x-hidden selection:bg-brand-blue/10 selection:text-brand-blue">
      
      {/* 1. Animated Loader screen layer */}
      <AnimatedLoader onComplete={() => setIsLoading(false)} />

      {/* 2. Primary Page Presentation once loading finishes */}
      <AnimatePresence>
        {!isLoading && (
          <motion.div
            id="app-content-root"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            {/* Top viewport scroll progress indicator */}
            <div className="fixed top-0 left-0 right-0 h-[4px] bg-slate-100 z-50">
              <div
                id="viewport-scroll-progress-bar"
                className="h-full bg-gradient-to-r from-brand-blue via-brand-teal to-brand-gold transition-all duration-75"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>

            {/* Navigation Glass Bar */}
            <Navbar onNavigate={handleScrollToSection} />

            {/* Structured Page Sections */}
            <main>
              {/* Home / Hero Section */}
              <Hero onNavigate={handleScrollToSection} />

              {/* About Clinic Section */}
              <About />

              {/* Specialty Services Section */}
              <Services />

              {/* Metrics & Features Section */}
              <WhyChooseUs />

              {/* Before & After Interactive Gallery */}
              <Gallery />

              {/* Testimonials Review Slider */}
              <Testimonials />

              {/* Custom Appointment Reservation Form */}
              <AppointmentForm />

              {/* Collapsible FAQ Accordion */}
              <FAQ />

              {/* Contact Information & Vector Map */}
              <Contact />
            </main>

            {/* Footer and Quick Links */}
            <Footer onNavigate={handleScrollToSection} />

            {/* Floating back to top & speed appointment dial actions */}
            <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
              <AnimatePresence>
                {showBackToTop && (
                  <>
                    {/* Secondary Speed Consult trigger */}
                    <motion.button
                      id="floating-call-dial"
                      onClick={() => handleScrollToSection("appointment")}
                      className="p-4 rounded-full bg-brand-teal text-white shadow-xl hover:shadow-brand-teal/30 hover:-translate-y-1 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center border border-white/10"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <Phone size={18} className="animate-pulse" />
                    </motion.button>

                    {/* Back to top scroll anchor */}
                    <motion.button
                      id="floating-back-to-top"
                      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                      className="p-4 rounded-full bg-luxury-navy text-white shadow-xl hover:shadow-luxury-navy/30 hover:-translate-y-1 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center border border-white/5"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <ChevronUp size={18} />
                    </motion.button>
                  </>
                )}
              </AnimatePresence>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
