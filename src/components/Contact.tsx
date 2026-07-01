import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, CalendarRange, Navigation } from "lucide-react";

export default function Contact() {
  const contacts = [
    {
      icon: <Phone className="w-5 h-5 text-brand-blue" />,
      label: "Phone Enquiries",
      value: "+91 XXXXX XXXXX",
      sub: "Free consultation simulation"
    },
    {
      icon: <Mail className="w-5 h-5 text-brand-teal" />,
      label: "Email Communication",
      value: "your@email.com",
      sub: "Priority reply within 12 hours"
    },
    {
      icon: <MapPin className="w-5 h-5 text-brand-gold" />,
      label: "Clinic Location",
      value: "Your Clinic Address",
      sub: "Bespoke dental layout template"
    }
  ];

  const hours = [
    { day: "Monday - Friday", time: "9:00 AM - 8:00 PM" },
    { day: "Saturday", time: "10:00 AM - 6:00 PM" },
    { day: "Sunday", time: "Emergency Consultations Only" }
  ];

  return (
    <section id="contact" className="py-24 bg-slate-50/50 relative overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-brand-blue/3 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[40%] h-[40%] bg-brand-teal/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/5 border border-brand-blue/10">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-blue animate-ping" />
            <span className="text-[10px] font-mono font-bold tracking-widest text-brand-blue uppercase">
              Get in Touch
            </span>
          </div>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight"
          >
            Universal Location & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-teal to-brand-blue bg-[length:200%_auto] animate-gradient-scroll">
              Demo Contact Hub
            </span>
          </h2>
          <p className="text-xs md:text-sm text-slate-400 font-light max-w-lg mx-auto">
            These coordinates are placeholders representing your future physical address, 
            support email lines, and dental lounge hours.
          </p>
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates details & Operating Hours */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <h3 className="text-base font-display font-bold text-luxury-navy tracking-wide border-b border-slate-200/50 pb-2">
                Simulated Clinic Coordinates
              </h3>
              
              <div className="space-y-4">
                {contacts.map((contact, idx) => (
                  <motion.div
                    id={`contact-block-${idx}`}
                    key={idx}
                    className="flex gap-4 items-start p-4 rounded-2xl bg-white border border-slate-200/40 shadow-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                  >
                    <div className="p-2.5 rounded-xl bg-slate-50 text-luxury-navy shadow-sm shrink-0">
                      {contact.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-luxury-navy mb-0.5">
                        {contact.label}
                      </h4>
                      <p className="text-xs text-brand-blue font-mono font-medium">
                        {contact.value}
                      </p>
                      <span className="text-[9px] text-slate-400 font-light font-sans block mt-0.5">
                        {contact.sub}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Operating Hours Card */}
            <div className="bg-gradient-to-tr from-brand-blue to-luxury-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
              <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-white/5 rounded-full pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-6">
                <Clock size={16} className="text-brand-gold animate-pulse" />
                <h4 className="text-sm font-display font-bold uppercase tracking-wider text-brand-gold">
                  Operating Suite Hours
                </h4>
              </div>

              <div className="space-y-4">
                {hours.map((h, i) => (
                  <div key={i} className="flex justify-between items-center text-xs border-b border-white/5 pb-2 last:border-0 last:pb-0 font-light">
                    <span className="text-slate-300">{h.day}</span>
                    <strong className="font-semibold text-white font-mono">{h.time}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/5 flex gap-2 items-center text-[10px] text-slate-300">
                <CalendarRange size={13} className="text-brand-teal" />
                <span>Custom appointment queue slots are reservable daily.</span>
              </div>
            </div>
          </div>

          {/* Right Column: Stylized Vector Vector Map Representation */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[350px] md:min-h-[450px] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200/40 shadow-inner flex flex-col justify-between">
              
              {/* Custom High-Fidelity SVG Interactive Map */}
              <div className="absolute inset-0 z-0">
                <svg className="w-full h-full bg-[#E5E9F0]" viewBox="0 0 600 450" fill="none">
                  {/* Styled Grid Topography routes */}
                  <rect width="600" height="450" fill="#E5E9F0" />
                  
                  {/* Street roads segments */}
                  <path d="M-50 150 H650" stroke="#FFFFFF" strokeWidth="24" />
                  <path d="M-50 150 H650" stroke="#D3DAE6" strokeWidth="2" />
                  
                  <path d="M-50 320 H650" stroke="#FFFFFF" strokeWidth="18" />
                  <path d="M-50 320 H650" stroke="#D3DAE6" strokeWidth="2" />

                  <path d="M150 -50 V500" stroke="#FFFFFF" strokeWidth="20" />
                  <path d="M150 -50 V500" stroke="#D3DAE6" strokeWidth="2" />

                  <path d="M420 -50 V500" stroke="#FFFFFF" strokeWidth="22" />
                  <path d="M420 -50 V500" stroke="#D3DAE6" strokeWidth="2" />

                  <path d="M-50 50 Q200 120 300 250 T650 400" stroke="#FFFFFF" strokeWidth="14" fill="none" />
                  <path d="M-50 50 Q200 120 300 250 T650 400" stroke="#D3DAE6" strokeWidth="2" fill="none" />

                  {/* Water Body/Park */}
                  <path d="M480 0 C520 60, 580 80, 600 140 V0 Z" fill="#A3E2D4" opacity="0.4" />
                  <circle cx="80" cy="380" r="60" fill="#88D3C4" opacity="0.3" />

                  {/* Topography text */}
                  <text x="30" y="40" fill="#A0AEC0" fontFamily="sans-serif" fontSize="10" fontWeight="bold" letterSpacing="1">DENTAL DISTRICT</text>
                  <text x="450" y="400" fill="#A0AEC0" fontFamily="sans-serif" fontSize="10" fontWeight="bold" letterSpacing="1">GREEN BAY PARK</text>

                  {/* Location Coordinate Pin with glowing pulses */}
                  <g transform="translate(300, 210)">
                    {/* Ring Pulse 1 */}
                    <circle cx="0" cy="0" r="28" fill="#0F52BA" fillOpacity="0.08">
                      <animate attributeName="r" values="10;35;10" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="fill-opacity" values="0.15;0;0.15" dur="3s" repeatCount="indefinite" />
                    </circle>
                    {/* Ring Pulse 2 */}
                    <circle cx="0" cy="0" r="18" fill="#00A896" fillOpacity="0.15">
                      <animate attributeName="r" values="5;22;5" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="fill-opacity" values="0.25;0;0.25" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    {/* Central Core Pin */}
                    <circle cx="0" cy="0" r="8" fill="#0F52BA" />
                    <circle cx="0" cy="0" r="4" fill="#D4AF37" />
                  </g>
                </svg>
              </div>

              {/* Floating Metadata Card Over Map */}
              <div className="relative z-10 m-4 sm:m-6 self-start glass-panel p-4 rounded-2xl border border-white/60 shadow-xl max-w-[220px]">
                <div className="flex gap-2 items-center mb-1">
                  <div className="p-1 rounded-lg bg-brand-blue text-white shadow">
                    <Navigation size={12} className="rotate-45" />
                  </div>
                  <strong className="text-[11px] font-display font-extrabold text-luxury-navy">
                    LUXURY CLINIC
                  </strong>
                </div>
                <p className="text-[10px] text-slate-500 font-light leading-tight">
                  Your Clinic Address, Centered dynamically for universal presentations.
                </p>
                <div className="mt-2 text-[9px] font-mono text-brand-blue font-bold">
                  SIMULATED MAP ROUTING
                </div>
              </div>

              {/* Bottom bar overlay */}
              <div className="relative z-10 bg-luxury-navy/95 text-white py-3 px-6 text-center text-[10px] font-mono tracking-wider font-semibold shadow flex items-center justify-center gap-1.5 uppercase">
                <span>Google Maps API simulation layer active</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
