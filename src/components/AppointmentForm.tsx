import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Phone, Mail, User, ShieldCheck, Sparkles, AlertCircle, RefreshCw } from "lucide-react";

export default function AppointmentForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    treatment: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");

  const treatments = [
    "General Dentistry Checkup",
    "Deep Teeth Cleaning & Polish",
    "Laser Teeth Whitening Session",
    "Advanced Dental Implant Consultation",
    "Microscope Root Canal Treatment",
    "Invisible Aligner / Braces Consult",
    "Artistic Smile Makeover Planning",
    "Handcrafted Porcelain Veneers",
    "Pediatric Gentle Dentistry",
    "Emergency Critical Dental Care"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.date || !formData.treatment) {
      return;
    }

    setLoading(true);
    // Simulate premium API roundtrip
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Generate a luxury-style demo confirmation number
      const code = `CLINIC-${Math.floor(Math.random() * 9000 + 1000)}-${formData.treatment.slice(0,3).toUpperCase()}`;
      setTicketId(code);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      treatment: "",
      message: "",
    });
    setSubmitted(false);
    setTicketId("");
  };

  return (
    <section id="appointment" className="py-24 bg-white relative overflow-hidden">
      {/* Absolute background patterns */}
      <div className="absolute inset-0 bg-[radial-gradient(#0F52BA_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-[0.015] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-72 h-72 bg-brand-gold/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-stretch">
          
          {/* Left Column: Hospitality Guarantee Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-4 text-center lg:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20">
                <Sparkles size={12} className="text-brand-gold" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-brand-gold uppercase">
                  Instant Simulation
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy leading-tight tracking-tight">
                Schedule Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue via-brand-teal to-brand-blue">
                  Bespoke Consultation
                </span>
              </h2>
              <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed">
                Fill out our universal appointment form to test the dynamic client flow. 
                Before customizing, see how easily your future patients can coordinate bookings, 
                receive receipt codes, and log specific medical categories.
              </p>
            </div>

            {/* Steps & Trust elements */}
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/40 shadow-inner flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-xs shrink-0">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-luxury-navy">Choose Your Scope</h4>
                  <p className="text-[10px] text-slate-400 font-light mt-0.5">Identify target procedures across ten specialist dental sectors.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/40 shadow-inner flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-xs shrink-0">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-luxury-navy">Lock Calendar Spot</h4>
                  <p className="text-[10px] text-slate-400 font-light mt-0.5">Our custom algorithm blocks real-time diagnostics queue gaps.</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/40 shadow-inner flex gap-3">
                <div className="w-8 h-8 rounded-full bg-brand-blue/10 text-brand-blue flex items-center justify-center font-bold text-xs shrink-0">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-luxury-navy">Interactive Confirmation</h4>
                  <p className="text-[10px] text-slate-400 font-light mt-0.5">Receive immediate digital token IDs simulating patient reception.</p>
                </div>
              </div>
            </div>

            {/* Bottom Safe Shield badge */}
            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <ShieldCheck className="text-brand-teal w-5 h-5" />
              <span>HIPAA Compliant & ISO Secure Server Architecture.</span>
            </div>
          </div>

          {/* Right Column: Interactive Scheduling Form Frame */}
          <div className="lg:col-span-7 relative">
            <div className="relative min-h-[500px] bg-slate-50/40 border border-slate-200/40 rounded-3xl p-6 sm:p-10 shadow-lg overflow-hidden flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {!submitted ? (
                  /* THE FORM */
                  <motion.form
                    id="appt-form"
                    key="booking-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      
                      {/* Name field */}
                      <div className="relative">
                        <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                          Your Full Name *
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-4 text-slate-400">
                            <User size={15} />
                          </span>
                          <input
                            id="form-name-input"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            placeholder="Dr. Your Name"
                            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light"
                          />
                        </div>
                      </div>

                      {/* Phone field */}
                      <div className="relative">
                        <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                          Contact Number *
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-4 text-slate-400">
                            <Phone size={15} />
                          </span>
                          <input
                            id="form-phone-input"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            placeholder="+91 XXXXX XXXXX"
                            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light"
                          />
                        </div>
                      </div>

                      {/* Email field */}
                      <div className="relative">
                        <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                          Email Address *
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-4 text-slate-400">
                            <Mail size={15} />
                          </span>
                          <input
                            id="form-email-input"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            placeholder="your@email.com"
                            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light"
                          />
                        </div>
                      </div>

                      {/* Date field */}
                      <div className="relative">
                        <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                          Preferred Date *
                        </label>
                        <div className="relative flex items-center">
                          <span className="absolute left-4 text-slate-400">
                            <Calendar size={15} />
                          </span>
                          <input
                            id="form-date-input"
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleInputChange}
                            required
                            className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light cursor-pointer"
                          />
                        </div>
                      </div>

                    </div>

                    {/* Treatment Selection Dropdown */}
                    <div className="relative">
                      <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                        Select Specialized Dental Treatment *
                      </label>
                      <select
                        id="form-treatment-select"
                        name="treatment"
                        value={formData.treatment}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light cursor-pointer appearance-none"
                        style={{
                          backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='%2364748B' height='24' viewBox='0 0 24 24' width='24' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/><path d='M0 0h24v24H0z' fill='none'/></svg>")`,
                          backgroundRepeat: 'no-repeat',
                          backgroundPosition: 'right 16px center'
                        }}
                      >
                        <option value="" disabled>-- Select a specialty treatment category --</option>
                        {treatments.map((tr, i) => (
                          <option key={i} value={tr}>{tr}</option>
                        ))}
                      </select>
                    </div>

                    {/* Message Box */}
                    <div className="relative">
                      <label className="block text-[10px] font-bold text-luxury-navy uppercase tracking-wider mb-2">
                        Message / Clinical Notes (Optional)
                      </label>
                      <textarea
                        id="form-message-input"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        placeholder="Please describe any clinical concerns or specific scheduling demands..."
                        className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-xs text-luxury-navy focus:outline-none focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/5 transition-all shadow-sm font-light resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      id="form-submit-btn"
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-teal text-white font-semibold text-xs tracking-wider uppercase shadow-xl shadow-brand-blue/15 hover:shadow-brand-blue/25 hover:scale-[1.01] active:scale-100 disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Encrypting & Registering Slot...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Simulation Booking Request</span>
                        </>
                      )}
                    </button>

                  </motion.form>
                ) : (
                  /* GORGEOUS SUCCESS CARD STATE */
                  <motion.div
                    id="appt-success-card"
                    key="booking-success"
                    className="flex flex-col items-center justify-center text-center py-6 px-4 space-y-6"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    {/* Glowing circular animated success check badge */}
                    <div className="relative p-5 rounded-full bg-emerald-50 text-emerald-500 border border-emerald-100 shadow-md flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full bg-emerald-400/20 animate-ping" style={{ animationDuration: "3s" }} />
                      <svg className="w-10 h-10 stroke-[2.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-xl md:text-2xl font-display font-extrabold text-luxury-navy">
                        Simulation Booking Complete!
                      </h3>
                      <p className="text-xs text-slate-400 font-light max-w-sm mx-auto leading-relaxed">
                        Excellent. The dental scheduling system successfully verified your input values 
                        and produced a custom placeholder consultation queue token.
                      </p>
                    </div>

                    {/* Summarized receipt of booking */}
                    <div className="w-full max-w-sm bg-white rounded-2xl p-5 border border-slate-200/50 shadow-inner space-y-3.5 text-left">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-100 text-[10px] font-mono uppercase tracking-wider font-bold text-slate-400">
                        <span>Receipt Summary</span>
                        <span className="text-brand-teal font-semibold">Active Token</span>
                      </div>

                      <div className="space-y-2 text-xs text-slate-600 font-light">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Patient:</span>
                          <strong className="text-luxury-navy font-semibold">{formData.name}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Contact:</span>
                          <strong className="text-luxury-navy font-mono font-medium">{formData.phone}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Preferred Date:</span>
                          <strong className="text-luxury-navy font-mono font-medium">{formData.date}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Treatment:</span>
                          <strong className="text-brand-blue font-semibold">{formData.treatment}</strong>
                        </div>
                      </div>

                      <div className="pt-3.5 border-t border-slate-100/80 flex flex-col items-center justify-center gap-1">
                        <div className="text-[9px] font-mono uppercase text-slate-400 font-bold tracking-widest">
                          Consultation Token ID
                        </div>
                        <div className="text-sm font-mono font-extrabold text-brand-gold bg-amber-50 border border-amber-200/60 px-3 py-1 rounded-lg shadow-sm">
                          {ticketId}
                        </div>
                      </div>
                    </div>

                    <button
                      id="reset-form-btn"
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-500 hover:text-brand-blue hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <RefreshCw size={13} />
                      <span>Book Another Simulation Slot</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
