import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sparkles, PhoneCall } from "lucide-react";

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "gallery", label: "Gallery" },
    { id: "reviews", label: "Reviews" },
    { id: "appointment", label: "Appointment" },
    { id: "contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Toggle sticky state
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check which section is in view
      const scrollPosition = window.scrollY + 150;
      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    onNavigate(id);
  };

  return (
    <>
      <header
        id="main-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-white/70 backdrop-blur-md border-b border-slate-200/50 shadow-sm"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo Brand Title (Generic) */}
          <button
            id="nav-logo"
            onClick={() => handleLinkClick("home")}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <div className="relative p-2 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-teal text-white shadow-md transition-transform group-hover:scale-105 duration-300">
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2C8 2 5 5 5 9c0 3.5 1.5 6.5 4 8.5V21c0 .6.4 1 1 1h4c.6 0 1-.4 1-1v-3.5c2.5-2 4-5 4-8.5 0-4-3-7-7-7Z" />
                <path d="M9 9c0-1.7 1.3-3 3-3" />
              </svg>
              {/* Gold dot sparkling */}
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-brand-gold border border-white animate-pulse" />
            </div>
            <div>
              <div className="font-display font-bold text-lg leading-none text-luxury-navy tracking-tight flex items-center gap-1.5">
                DENTAL CLINIC
                <span className="text-[10px] font-mono font-medium text-brand-gold bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded uppercase tracking-wider">
                  DEMO
                </span>
              </div>
              <div className="text-[9px] font-medium text-slate-400 tracking-widest uppercase mt-0.5">
                Premium Oral Care
              </div>
            </div>
          </button>

          {/* Desktop Navigation Menu Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-1.5">
            <div className="flex bg-slate-100/50 p-1 rounded-full border border-slate-200/40">
              {menuItems.map((item) => (
                <button
                  id={`nav-link-${item.id}`}
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 focus:outline-none cursor-pointer ${
                    activeSection === item.id
                      ? "text-brand-blue"
                      : "text-slate-500 hover:text-luxury-navy"
                  }`}
                >
                  {/* Sliding active background indicator */}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-white rounded-full shadow-sm border border-slate-200/50"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      style={{ zIndex: -1 }}
                    />
                  )}
                  {item.label}
                </button>
              ))}
            </div>

            {/* Quick Contact Accent CTA */}
            <button
              id="nav-cta"
              onClick={() => handleLinkClick("appointment")}
              className="ml-4 flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-blue to-brand-teal text-white text-xs font-semibold hover:shadow-lg hover:shadow-brand-blue/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <PhoneCall size={13} className="animate-pulse" />
              Book Consultation
            </button>
          </nav>

          {/* Mobile Hamburguer Toggle Button */}
          <div className="flex items-center lg:hidden gap-3">
            <button
              id="mobile-phone-quick"
              onClick={() => handleLinkClick("appointment")}
              className="p-2.5 rounded-full bg-slate-50 border border-slate-100 text-brand-blue hover:bg-brand-blue hover:text-white transition-colors cursor-pointer"
            >
              <PhoneCall size={16} />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-full bg-slate-100/75 border border-slate-200/40 text-luxury-navy hover:bg-slate-200/60 transition-colors cursor-pointer focus:outline-none"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Glass Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            className="fixed inset-0 z-30 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
            
            {/* Menu Panel */}
            <motion.div
              className="absolute top-[72px] left-4 right-4 bg-white/95 backdrop-blur-lg rounded-2xl border border-slate-100 shadow-2xl p-6 flex flex-col gap-4 overflow-hidden"
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div className="space-y-1">
                <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase font-bold mb-2">
                  Navigate Sections
                </div>
                {menuItems.map((item) => (
                  <button
                    id={`mobile-nav-link-${item.id}`}
                    key={item.id}
                    onClick={() => handleLinkClick(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-all ${
                      activeSection === item.id
                        ? "bg-brand-blue/5 text-brand-blue font-bold border-l-4 border-brand-blue pl-3"
                        : "text-slate-600 hover:bg-slate-50 hover:text-luxury-navy pl-4"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-100 pt-4 mt-2">
                <button
                  id="mobile-drawer-cta"
                  onClick={() => handleLinkClick("appointment")}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-teal text-white font-semibold text-sm hover:opacity-90 shadow-md shadow-brand-blue/10"
                >
                  <Sparkles size={16} />
                  Book Free Consultation
                </button>
                <div className="text-center text-[10px] text-slate-400 mt-3 font-mono">
                  Universal Dentist Demonstration Template
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
