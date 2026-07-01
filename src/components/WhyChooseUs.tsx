import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "motion/react";
import { 
  Award, 
  Cpu, 
  Heart, 
  DollarSign, 
  Settings, 
  Users, 
  ShieldAlert, 
  UserCheck 
} from "lucide-react";
import { FeatureItem, StatItem } from "../types";

// Inner count-up hook or inline animation component
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    if (start === end) return;

    const totalDuration = 1500; // 1.5 seconds
    const incrementTime = Math.max(Math.floor(totalDuration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 40); // larger step for speed
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
}

export default function WhyChooseUs() {
  const features: FeatureItem[] = [
    {
      id: "exp-prof",
      title: "Experienced Professionals",
      description: "Our board-certified dentists actively participate in international clinical panels and dental masterclasses.",
      iconName: "award"
    },
    {
      id: "adv-tech",
      title: "Advanced Technology",
      description: "Equipped with AI diagnostic engines, low-radiation dental x-rays, and computer-guided placement frameworks.",
      iconName: "cpu"
    },
    {
      id: "pain-free",
      title: "Pain-Free Treatment",
      description: "We employ computer-assisted anesthesia delivery systems, soft sedation models, and state-of-the-art healing lasers.",
      iconName: "heart"
    },
    {
      id: "pricing",
      title: "Affordable Pricing",
      description: "Luxury oral care accessible to all with premium transparent treatment packages and interest-free installment options.",
      iconName: "dollar"
    },
    {
      id: "equipment",
      title: "Modern Equipment",
      description: "Our suites house high-speed dental drills with ultra-quiet whisper tech and ultra-high-definition intraoral camera systems.",
      iconName: "settings"
    },
    {
      id: "staff",
      title: "Friendly Staff",
      description: "A highly trained, compassionate dental hospitality squad offering warm welcomes and personalized patient lounge services.",
      iconName: "users"
    },
    {
      id: "hygiene",
      title: "Safe & Hygienic Clinic",
      description: "Operating with advanced HEPA-filtered clean air systems and multi-barrier sterilization protocols protecting your health.",
      iconName: "hygiene"
    },
    {
      id: "personal",
      title: "Personalized Care",
      description: "Custom aesthetic profile planning and health tracking files that ensure our procedures align with your biological profile.",
      iconName: "personal"
    }
  ];

  const stats = [
    { value: 5000, suffix: "+", label: "Happy Patients", sub: "Uncompromised smile results" },
    { value: 10, suffix: "+", label: "Elite Services", sub: "Comprehensive specialty coverage" },
    { value: 15, suffix: "+", label: "Years Excellence", sub: "A legacy of trustworthy care" },
    { value: 100, suffix: "%", label: "Satisfaction", sub: "Based on real patient reviews" }
  ];

  const getFeatureIcon = (name: string) => {
    const props = { className: "w-5 h-5 text-brand-blue group-hover:text-white transition-colors duration-300" };
    switch (name) {
      case "award": return <Award {...props} />;
      case "cpu": return <Cpu {...props} />;
      case "heart": return <Heart {...props} />;
      case "dollar": return <DollarSign {...props} />;
      case "settings": return <Settings {...props} />;
      case "users": return <Users {...props} />;
      case "hygiene": return (
        <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      );
      case "personal": return <UserCheck {...props} />;
      default: return <Award {...props} />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-slate-50/30 relative overflow-hidden">
      {/* Decorative vectors */}
      <div className="absolute top-[30%] left-[-15%] w-96 h-96 bg-brand-teal/5 rounded-full blur-[110px]" />
      <div className="absolute bottom-[20%] right-[-15%] w-96 h-96 bg-brand-blue/5 rounded-full blur-[110px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Statistics Block Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {stats.map((st, idx) => (
            <motion.div
              id={`stat-counter-box-${idx}`}
              key={idx}
              className="p-6 md:p-8 rounded-3xl bg-white border border-slate-200/40 shadow-sm text-center flex flex-col justify-center relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-display font-extrabold text-brand-blue mb-1">
                <Counter value={st.value} suffix={st.suffix} />
              </div>
              <div className="text-xs md:text-sm font-semibold text-luxury-navy mb-1 tracking-wide">
                {st.label}
              </div>
              <div className="text-[10px] text-slate-400 font-light font-sans tracking-wide">
                {st.sub}
              </div>
              {/* Soft visual accent corner */}
              <div className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-tr from-brand-blue/5 to-transparent rounded-tl-full pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* Narrative & Feature Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Sticky Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-brand-gold uppercase">
                A Legacy of Safety
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy leading-tight tracking-tight">
              Why Elite Clinics <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">
                Choose Our Practice
              </span>
            </h2>

            <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
              We operate above average therapeutic standards. 
              By focusing on microscopic diagnostic detail, painless tooth restorations, 
              and customized hospitality services, we turn dentist appointments into delightful, 
              relaxing wellness rituals.
            </p>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/50 shadow-sm flex items-center gap-4 text-left">
              <div className="p-3 bg-brand-blue/5 text-brand-blue rounded-xl">
                <Award size={24} className="animate-spin-slow" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-luxury-navy uppercase tracking-wider mb-1">
                  100% Sterile Shield Guarantee
                </h5>
                <p className="text-[11px] text-slate-400 font-light">
                  We exceed hospital-grade sanitation regulations, employing continuous germicidal UV rays and autoclave seals.
                </p>
              </div>
            </div>
          </div>

          {/* Feature Grid Column */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feat, idx) => (
              <motion.div
                id={`feature-card-${feat.id}`}
                key={feat.id}
                className="group p-6 rounded-2xl bg-white border border-slate-200/40 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <div className="flex gap-4 items-start">
                  {/* Floating active icon */}
                  <div className="p-2.5 rounded-xl bg-brand-blue/5 group-hover:bg-brand-blue text-brand-blue group-hover:text-white transition-all duration-300 shadow-sm shrink-0">
                    {getFeatureIcon(feat.iconName)}
                  </div>
                  <div>
                    <h4 className="text-sm font-display font-bold text-luxury-navy mb-1.5 group-hover:text-brand-blue transition-colors">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-light">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
