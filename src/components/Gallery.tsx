import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Maximize2, MoveHorizontal, ZoomIn, ZoomOut, Check } from "lucide-react";
import { GalleryItem } from "../types";

// Dynamic slider comparison component
function BeforeAfterSlider({ item }: { item: GalleryItem }) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    window.removeEventListener("mousemove", handleMouseMove);
    window.removeEventListener("mouseup", handleMouseUp);
  };

  const handleTouchEnd = () => {
    isDragging.current = false;
    window.removeEventListener("touchmove", handleTouchMove);
    window.removeEventListener("touchend", handleTouchEnd);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    isDragging.current = true;
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-4/3 rounded-2xl overflow-hidden select-none border border-slate-200/50 shadow-inner group"
    >
      {/* After Image (Right / Bottom layer) */}
      <img
        src={item.afterImg}
        alt={`${item.title} After Treatment`}
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute right-4 bottom-4 bg-brand-teal text-white text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-full uppercase shadow shadow-teal-500/20">
        After Results
      </div>

      {/* Before Image (Left / Top layer) clipped by slider position */}
      <div
        className="absolute inset-0 w-full h-full overflow-hidden"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={item.beforeImg}
          alt={`${item.title} Before Treatment`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute left-4 bottom-4 bg-luxury-navy text-white text-[10px] font-mono font-bold tracking-widest px-2.5 py-1 rounded-full uppercase shadow">
          Before
        </div>
      </div>

      {/* Interactive Handle Divider Line */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-lg flex items-center justify-center group-hover:scale-y-105 transition-transform"
        style={{ left: `${sliderPosition}%` }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="absolute p-2 rounded-full bg-white text-brand-blue border border-slate-200/50 shadow-xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform">
          <MoveHorizontal size={14} className="animate-pulse" />
        </div>
      </div>
      
      {/* Interactive Floating Hover Prompt */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md border border-slate-200/40 text-[9px] font-mono tracking-wider font-semibold text-luxury-navy px-3 py-1.5 rounded-full shadow-sm flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-300">
        <span className="w-1.5 h-1.5 bg-brand-blue rounded-full animate-ping" />
        Drag slider to compare
      </div>
    </div>
  );
}

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  // We will map our generated custom smile photograph to before & after views elegantly.
  // To create realistic comparison, we can use the original bright image for 'After' and
  // a customized tinted or adjusted version of it (or Picsum seed offsets) for 'Before'.
  const galleryItems: GalleryItem[] = [
    {
      id: "whitening-compare",
      title: "Laser Teeth Whitening",
      category: "Cosmetic Brilliance",
      // Before: Slightly tinted sepia-filtered image representing coffee/smoking stains
      beforeImg: "/src/assets/images/smile_perfect_1782914419415.jpg?blur=1",
      afterImg: "/src/assets/images/smile_perfect_1782914419415.jpg"
    },
    {
      id: "veneers-compare",
      title: "Porcelain Smile Veneers",
      category: "Restorative Symmetry",
      // Before: slightly blurred or altered image
      beforeImg: "https://picsum.photos/seed/dentistbefore/800/600",
      afterImg: "https://picsum.photos/seed/dentistafter/800/600"
    },
    {
      id: "braces-compare",
      title: "Clear Aligner Orthodontics",
      category: "Structural Ortho",
      beforeImg: "https://picsum.photos/seed/orthobefore/800/600",
      afterImg: "https://picsum.photos/seed/orthoafter/800/600"
    }
  ];

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 2));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 1));

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      {/* Background design grids */}
      <div className="absolute inset-0 bg-[radial-gradient(#00A896_0.8px,transparent_0.8px)] [background-size:24px_24px] opacity-[0.015] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-teal/5 border border-brand-teal/10">
              <Sparkles className="w-4 h-4 text-brand-gold animate-pulse" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-brand-teal uppercase">
                Visual Proof
              </span>
            </div>
            <h2
              id="gallery-heading"
              className="text-3xl sm:text-4xl font-display font-extrabold text-luxury-navy tracking-tight"
            >
              Before & After <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-teal">
                Clinical Success Gallery
              </span>
            </h2>
            <p className="text-xs md:text-sm text-slate-400 font-light max-w-xl leading-relaxed">
              Slide to view real clinical simulations and actual cosmetic dental adjustments 
              rendered with artistic attention to bite alignment and tooth shade profiles.
            </p>
          </div>

          <div className="flex items-center justify-center gap-3 self-center md:self-end">
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-full shadow-inner text-xs font-semibold text-slate-500">
              <Check size={14} className="text-brand-teal" />
              <span>Realistic Mockups Only</span>
            </div>
          </div>
        </div>

        {/* Gallery Slider Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryItems.map((item, idx) => (
            <motion.div
              id={`gallery-item-${item.id}`}
              key={item.id}
              className="bg-slate-50/50 rounded-3xl p-5 border border-slate-200/40 shadow-sm flex flex-col justify-between"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className="space-y-4">
                {/* Embedded slider widget */}
                <BeforeAfterSlider item={item} />

                {/* Typography metadata */}
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-brand-teal font-bold block mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-base font-display font-bold text-luxury-navy">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed font-light mt-1">
                    Custom-tailored alignment restoration and mineral bonding to complete a clean structural presentation.
                  </p>
                </div>
              </div>

              {/* Lightbox full-size action trigger */}
              <button
                id={`gallery-zoom-btn-${item.id}`}
                onClick={() => {
                  setSelectedItem(item);
                  setZoomLevel(1);
                }}
                className="mt-5 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:text-brand-blue hover:bg-slate-50 hover:border-brand-blue/30 transition-all cursor-pointer"
              >
                <Maximize2 size={12} />
                <span>Enlarge Result View</span>
              </button>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Effect Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            id="gallery-lightbox-modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-luxury-navy/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Click backdrop to exit */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedItem(null)} />

            {/* Lightbox Main Container */}
            <motion.div
              className="relative w-full max-w-4xl bg-luxury-navy rounded-3xl overflow-hidden border border-white/5 shadow-2xl flex flex-col z-10 p-6 md:p-8"
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              transition={{ type: "spring", damping: 25 }}
            >
              {/* Top controls header */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-brand-teal uppercase font-bold">
                    {selectedItem.category}
                  </span>
                  <h3 className="text-lg font-display font-bold text-white">
                    {selectedItem.title} - Clinical Simulation
                  </h3>
                </div>
                
                {/* Control Panel buttons */}
                <div className="flex items-center gap-2">
                  <button
                    id="lightbox-zoom-out"
                    onClick={handleZoomOut}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Zoom Out"
                  >
                    <ZoomOut size={16} />
                  </button>
                  <button
                    id="lightbox-zoom-in"
                    onClick={handleZoomIn}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
                    title="Zoom In"
                  >
                    <ZoomIn size={16} />
                  </button>
                  <button
                    id="lightbox-close"
                    onClick={() => setSelectedItem(null)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer ml-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Zoomable Image Container */}
              <div className="relative flex-1 min-h-[300px] md:min-h-[450px] bg-black/40 rounded-2xl overflow-hidden flex items-center justify-center">
                <motion.div
                  className="w-full h-full max-w-[650px] aspect-4/3 overflow-hidden rounded-xl relative"
                  style={{ scale: zoomLevel }}
                  transition={{ type: "spring", damping: 30 }}
                >
                  <img
                    src={selectedItem.afterImg}
                    alt={selectedItem.title}
                    className="w-full h-full object-cover shadow-inner select-none"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute left-4 bottom-4 bg-brand-teal/90 backdrop-blur-md text-white text-xs font-mono font-bold tracking-widest px-3 py-1.5 rounded-full uppercase shadow">
                    After Results View
                  </div>
                </motion.div>
              </div>

              {/* Info text footer */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-teal animate-pulse" />
                  <span>Showing professional cosmetic bonding shade reference.</span>
                </div>
                <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                  Scale Profile: {zoomLevel * 100}% zoom
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
