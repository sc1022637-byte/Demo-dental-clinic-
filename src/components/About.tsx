import { motion } from "motion/react";
import { ShieldCheck, Heart, Sparkles, Award } from "lucide-react";

export default function About() {
  const highlights = [
    {
      icon: <Heart className="w-5 h-5 text-brand-teal" />,
      title: "Patient Comfort First",
      desc: "Anxiety-free clinical environment with spa-level amenities, ergonomic memory-foam suites, and ambient sensory music."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-brand-blue" />,
      title: "Gold-Standard Sterilization",
      desc: "Our clinic meets rigorous ISO-certified Class-5 hygiene protocols. Every instrument undergoes autoclave processing."
    },
    {
      icon: <Sparkles className="w-5 h-5 text-brand-gold" />,
      title: "Elite Digital Precision",
      desc: "Utilizing 3D cone-beam digital imaging, high-accuracy intraoral scanners, and computer-guided implant planning."
    },
    {
      icon: <Award className="w-5 h-5 text-brand-teal" />,
      title: "Patient-Centered Ethics",
      desc: "Transparent consultation procedures, custom treatment roadmaps, and conservative approach preserving natural smiles."
    }
  ];

  return (
    <section id="about" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-teal/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Bento Highlights Grid */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 order-2 lg:order-1">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                id={`about-highlight-card-${idx}`}
                className="group p-6 rounded-2xl bg-white border border-slate-200/40 shadow-sm hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                {/* Active glow hover effect */}
                <div className="absolute top-0 left-0 h-1.5 w-0 bg-gradient-to-r from-brand-blue to-brand-teal group-hover:w-full transition-all duration-500" />
                
                <div className="p-3 rounded-xl bg-slate-50 w-fit mb-4 group-hover:bg-slate-100 transition-colors">
                  {item.icon}
                </div>
                <h4 className="text-base font-display font-bold text-luxury-navy mb-2 group-hover:text-brand-blue transition-colors">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Narrative Text Block */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/5 border border-brand-teal/10">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-ping" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-brand-teal uppercase">
                Redefining Dentistry
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight leading-tight"
            >
              Where Luxurious Comfort <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">
                Meets Clinical Mastery
              </span>
            </h2>

            <div className="space-y-4 text-sm text-slate-500 leading-relaxed font-light">
              <p id="about-desc-1">
                We believe that oral healthcare should never trigger fear or stress. 
                Our premier demonstration facility presents a masterfully crafted space where patient 
                comfort is fused with premium medical infrastructure. 
                By replacing intimidating tools with cutting-edge, near-silent dental technology and 
                soft micro-procedures, we ensure a serene experience.
              </p>
              <p id="about-desc-2">
                Our approach addresses the full spectrum of dental health. From microscopic diagnosis 
                to artistic smile reconstruction, we treat dentistry not merely as a clinical service, 
                but as an elegant synthesis of medicine, art, and wellness.
              </p>
            </div>

            {/* Accent Gold Banner Quote */}
            <motion.div
              id="about-quote-box"
              className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50/30 border-l-4 border-brand-gold text-left mt-6 flex gap-3 shadow-inner"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <span className="text-3xl font-serif text-brand-gold font-bold leading-none select-none">“</span>
              <div>
                <p className="text-xs text-amber-900 font-medium italic leading-relaxed">
                  "Every smile we touch is customized with absolute mathematical and artistic harmony. 
                  Our goal is to restore strength, elevate brilliance, and establish lifetime health."
                </p>
                <div className="text-[10px] uppercase font-mono tracking-wider font-semibold text-brand-gold mt-2">
                  — CLINICAL PHILOSOPHY
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
