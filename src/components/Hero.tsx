import { motion, AnimatePresence } from "motion/react";
import { Car, ChevronRight, MessageCircle, MapPin } from "lucide-react";
import { useState, useEffect } from "react";

const touristSpots = [
  {
    name: "Suruli Falls",
    image: "https://images.unsplash.com/photo-1589136777351-fdc9c9c85215?q=80&w=1200&auto=format&fit=crop",
    desc: "Nature's cascading beauty"
  },
  {
    name: "Vaigai Dam",
    image: "https://images.unsplash.com/photo-1623910306371-2ed41f486ccf?q=80&w=1200&auto=format&fit=crop",
    desc: "Scenic views & serenity"
  },
  {
    name: "Meghamalai",
    image: "https://images.unsplash.com/photo-1623492701902-47dc207df5dc?q=80&w=1200&auto=format&fit=crop",
    desc: "The high wavys of West"
  },
  {
    name: "Theni Grapes Garden",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200&auto=format&fit=crop",
    desc: "Sweet harvesting memories"
  }
];

export default function Hero() {
  const [currentSpot, setCurrentSpot] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSpot((prev) => (prev + 1) % touristSpots.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden bg-sepia-100">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSpot}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={touristSpots[currentSpot].image}
              alt={touristSpots[currentSpot].name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-sepia-50 via-sepia-50/80 to-transparent"></div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 mb-6">
               <div className="h-[1px] w-12 bg-heritage-gold"></div>
               <span className="text-heritage-gold font-bold text-xs uppercase tracking-[0.3em]">Based in Theni, Serving Tamil Nadu</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-serif font-black text-heritage-red leading-[0.95] mb-8">
              Experience <br />
              <span className="text-gray-900 traditional-underline">Pure Travel.</span>
            </h1>

            <p className="text-xl text-gray-700 mb-12 font-medium max-w-lg leading-relaxed font-serif italic">
              "Whether it's a self-drive adventure or a guided tour, we bring you the comfort and reliability you deserve in the heart of Tamil Nadu."
            </p>

            <div className="flex flex-col sm:flex-row gap-5 mb-16">
              <a
                href="#booking"
                className="group flex items-center justify-center gap-3 bg-heritage-red text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-red-900 transition-all shadow-2xl shadow-red-900/40"
              >
                Plan Your Journey
                <ChevronRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://wa.me/919514707734"
                className="flex items-center justify-center gap-3 bg-white text-gray-900 border-2 border-sepia-200 px-10 py-5 rounded-full font-bold text-lg hover:border-heritage-gold transition-all"
              >
                <MessageCircle size={20} className="text-green-600" fill="currentColor" />
                WhatsApp Booking
              </a>
            </div>

            <div className="flex items-center gap-10">
              <div className="flex flex-col">
                <span className="text-3xl font-serif font-bold text-heritage-red">100%</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Trusted Service</span>
              </div>
              <div className="h-10 w-[1px] bg-sepia-200"></div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif font-bold text-heritage-red">24/7</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Road Support</span>
              </div>
              <div className="h-10 w-[1px] bg-sepia-200"></div>
              <div className="flex flex-col">
                 <div className="flex items-center gap-2 text-heritage-red">
                   <MapPin size={18} />
                   <span className="text-lg font-serif font-bold">{touristSpots[currentSpot].name}</span>
                 </div>
                 <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">{touristSpots[currentSpot].desc}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Traditional Pattern overlay element */}
      <div className="absolute bottom-0 right-0 w-64 h-64 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" className="w-full h-full fill-heritage-red">
          <pattern id="traditional" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
             <path d="M10 0 L20 10 L10 20 L0 10 Z" />
          </pattern>
          <rect width="100" height="100" fill="url(#traditional)" />
        </svg>
      </div>
    </section>
  );
}
