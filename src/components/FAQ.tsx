import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, Plus, Minus } from "lucide-react";
import { FaqItem } from "../types";

export default function FAQ() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const faqs: FaqItem[] = [
    {
      id: "faq-1",
      question: "What should I expect during my first clinical diagnostic checkup?",
      answer: "Your initial diagnostic visit is designed to be completely stress-free. We use high-accuracy 3D intraoral scanners and low-radiation panoramic digital imaging. You'll sit in an ergonomic massage suite while our clinical specialists construct a comprehensive, digital preview of your teeth, bone levels, and bite alignments."
    },
    {
      id: "faq-2",
      question: "Is the teeth whitening procedure completely zero-sensitivity?",
      answer: "Yes. Unlike generic whitening kits that use raw peroxide, we use custom-formulated whitening gel blended with desensitizing minerals, activated by cold LED wavelengths. This provides beautiful results (up to 8 shades lighter) in 45 minutes with zero enamel damage or thermal nerve shock."
    },
    {
      id: "faq-3",
      question: "How do computer-guided implant procedures reduce healing times?",
      answer: "Traditional implants require physical cutting of gums to find bone density. Our advanced clinic uses 3D surgical guides designed on biological CAD software. This allows us to place the implant with micro-surgical accuracy through a pin-sized entry point, reducing postoperative swelling and speeding healing by up to 50%."
    },
    {
      id: "faq-4",
      question: "Do clear aligners work as fast as standard ceramic braces?",
      answer: "In most cases, yes! Because clear aligners are engineered using smart computerized software, they map precise, incremental pressure on specific teeth. This direct control frequently allows clear aligner therapies to finish 2 to 4 months faster than traditional wires, while being completely invisible."
    },
    {
      id: "faq-5",
      question: "How strict are the clinical sterilization and hygiene rules?",
      answer: "We exceed standard healthcare rules. Our clinic deploys Class-B autoclaves that sterilize instruments under high-pressure vacuum steam. Every single tool is vacuum-sealed in indicators that only break open in front of you. Our suites are continually sterilized with germicidal UV-C lamps between appointments."
    }
  ];

  const toggleFaq = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Visual embellishments */}
      <div className="absolute top-[30%] left-[-10%] w-80 h-80 bg-brand-blue/3 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-80 h-80 bg-brand-teal/3 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/5 border border-brand-teal/10">
            <HelpCircle size={14} className="text-brand-teal" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-brand-teal uppercase">
              Common Inquiries
            </span>
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight"
          >
            Frequently Asked <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">
              Clinical Questions
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-lg mx-auto">
            Review detailed medical answers explaining cosmetic veneer applications, 
            painless aligner frameworks, and high-standard autoclave processes.
          </p>
        </div>

        {/* Accordions List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeId === faq.id;
            return (
              <motion.div
                id={`faq-card-${faq.id}`}
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen 
                    ? "bg-slate-50/70 border-brand-blue/30 shadow-md shadow-brand-blue/5" 
                    : "bg-white border-slate-200/40 shadow-sm"
                }`}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
              >
                {/* Accordion Toggle Trigger Bar */}
                <button
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="text-xs md:text-sm font-display font-bold text-luxury-navy group-hover:text-brand-blue transition-colors">
                    {faq.question}
                  </span>
                  
                  {/* Indicator cross/minus */}
                  <div className={`p-1.5 rounded-full shrink-0 transition-colors ${
                    isOpen ? "bg-brand-blue text-white" : "bg-slate-50 text-slate-400"
                  }`}>
                    {isOpen ? <Minus size={13} /> : <Plus size={13} />}
                  </div>
                </button>

                {/* Collapsible Content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-slate-100/60 text-xs text-slate-500 leading-relaxed font-light">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
