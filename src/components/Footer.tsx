import { motion } from "motion/react";
import { ArrowUp, Sparkles } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      name: "Facebook",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
        </svg>
      )
    },
    {
      name: "Instagram",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    },
    {
      name: "LinkedIn",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      )
    },
    {
      name: "Twitter",
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
        </svg>
      )
    }
  ];

  const quickLinks = [
    { id: "home", label: "Home Base" },
    { id: "about", label: "About Clinic" },
    { id: "services", label: "Specialty Services" },
    { id: "gallery", label: "Smile Gallery" },
    { id: "reviews", label: "Patient Reviews" },
    { id: "appointment", label: "Appointment Desk" },
    { id: "contact", label: "Get in Touch" }
  ];

  return (
    <footer id="main-footer" className="bg-luxury-navy text-white pt-16 pb-8 relative overflow-hidden border-t border-white/5">
      
      {/* Background accent orbs */}
      <div className="absolute bottom-[-100px] left-[-100px] w-80 h-80 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[-100px] right-[-100px] w-80 h-80 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Core footer columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-white/5">
          
          {/* Column 1: App Brief & Branding */}
          <div className="lg:col-span-5 space-y-6">
            <button
              onClick={() => onNavigate("home")}
              className="flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
            >
              <div className="p-2 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-teal text-white shadow-md">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M12 2C8 2 5 5 5 9c0 3.5 1.5 6.5 4 8.5V21c0 .6.4 1 1 1h4c.6 0 1-.4 1-1v-3.5c2.5-2 4-5 4-8.5 0-4-3-7-7-7Z" />
                </svg>
              </div>
              <div>
                <div className="font-display font-bold text-base leading-none tracking-tight flex items-center gap-1.5 text-white">
                  DENTAL CLINIC
                </div>
                <div className="text-[8px] font-medium text-slate-400 tracking-widest uppercase mt-0.5">
                  Premium Oral Care Template
                </div>
              </div>
            </button>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light max-w-sm">
              This digital template is a premium pre-launch visualization of a modern, 
              luxurious oral healthcare platform. Shown strictly as a sample before clinical text, 
              images, and hours are customized.
            </p>

            {/* Social channels */}
            <div className="flex items-center gap-3">
              {socialLinks.map((soc, i) => (
                <button
                  key={i}
                  id={`social-link-${soc.name.toLowerCase()}`}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-gradient-to-r hover:from-brand-blue hover:to-brand-teal text-slate-400 hover:text-white transition-all shadow-sm cursor-pointer"
                  title={soc.name}
                >
                  {soc.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation map links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
              Site Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-400 hover:text-white transition-colors cursor-pointer text-left font-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Demo status */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-mono uppercase tracking-widest text-brand-gold font-bold">
                Placeholder Support
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-light">
                <li className="flex gap-2">
                  <span className="font-semibold text-slate-300">Address:</span>
                  <span>Your Clinic Address</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-slate-300">Email:</span>
                  <span>your@email.com</span>
                </li>
                <li className="flex gap-2">
                  <span className="font-semibold text-slate-300">Phone:</span>
                  <span>+91 XXXXX XXXXX</span>
                </li>
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-2 items-center text-[10px] text-slate-400 leading-tight">
              <Sparkles className="text-brand-gold w-4 h-4 shrink-0 animate-bounce" />
              <span>To customize this template with your real credentials, proceed with the settings panel.</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright & scroll elements */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-8 text-xs text-slate-500">
          <div className="text-center sm:text-left">
            <span>&copy; {currentYear} Dental Clinic. All rights reserved. </span>
            <span className="block sm:inline sm:ml-1 text-[10px] font-mono text-slate-600">
              UNIVERSAL PREMIUM PORTFOLIO DEMO v1.0.0
            </span>
          </div>

          {/* Scroll-to-top custom trigger with hover animation */}
          <button
            id="footer-back-to-top"
            onClick={handleBackToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-brand-blue/30 text-slate-400 hover:text-white transition-all cursor-pointer text-xs font-semibold"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
}
