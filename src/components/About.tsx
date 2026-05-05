import { motion } from "motion/react";
import { Target, Eye, ShieldCheck, HeartPulse } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-sepia-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-heritage-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Our Deep Roots</span>
          <h2 className="text-5xl md:text-6xl font-serif font-black text-heritage-red">Mission & <span className="text-gray-900">Vision</span></h2>
          <div className="w-24 h-1 bg-heritage-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-14 rounded-[3rem] shadow-xl shadow-sepia-200/50 border border-sepia-200 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-heritage-red/5 -mr-16 -mt-16 rounded-full group-hover:scale-110 transition-transform"></div>
            <div className="w-16 h-16 bg-heritage-red rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-red-900/20">
              <Target className="text-white" size={32} />
            </div>
            <h3 className="text-3xl font-serif font-bold text-heritage-red mb-6">Our Mission</h3>
            <p className="text-lg text-gray-700 leading-relaxed font-medium">
              To redefine car rentals in Tamil Nadu by providing a safe, transparent, and comfortable travel experience. We aim to empower travelers with well-maintained vehicles and expert local guidance, making every mile a cherished memory.
            </p>
            <ul className="mt-8 space-y-4">
               <li className="flex items-center gap-3 text-gray-600">
                  <ShieldCheck size={20} className="text-heritage-gold" />
                  <span className="font-semibold">Unmatched Safety Standards</span>
               </li>
               <li className="flex items-center gap-3 text-gray-600">
                  <HeartPulse size={20} className="text-heritage-gold" />
                  <span className="font-semibold">Customer-Centric Travel</span>
               </li>
            </ul>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gray-900 p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-gray-900/20 border border-gray-800 relative group overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 -mr-16 -mt-16 rounded-full group-hover:scale-110 transition-transform"></div>
            <div className="w-16 h-16 bg-heritage-gold rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-gold-500/20">
              <Eye className="text-black" size={32} />
            </div>
            <h3 className="text-3xl font-serif font-bold text-heritage-gold mb-6">Our Vision</h3>
            <p className="text-lg text-gray-300 leading-relaxed font-medium italic">
              "To become the most trusted and traditional travel partner in South India, celebrated for our commitment to heritage, hospitality, and high-performance fleet."
            </p>
            <p className="mt-6 text-gray-400">
              We envision a world where every traveler feels at home on the roads of Tamil Nadu, connected to our culture through every turn.
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-20 opacity-5 pointer-events-none scale-150">
         <span className="font-traditional text-[12rem] font-bold text-heritage-red">TC</span>
      </div>
    </section>
  );
}
