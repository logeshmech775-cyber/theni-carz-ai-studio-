import { motion } from "motion/react";
import { Users, Fuel, Gauge, Check, ShieldCheck } from "lucide-react";

export default function CarList() {
  const cars = [
    {
      id: "xuv",
      name: "Mahindra XUV 300",
      color: "Red",
      type: "Compact SUV",
      image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=800&auto=format&fit=crop",
      features: ["5 Seater", "Safe & Sturdy", "Perfect for City"],
      seats: 5,
      priceLabel: "Heritage Class",
    },
    {
      id: "innova",
      name: "Innova Crysta 2.5G",
      color: "White",
      type: "Premium MPV",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=800&auto=format&fit=crop",
      features: ["7-8 Seater", "Ultimate Comfort", "Long Distance King"],
      seats: "7-8",
      priceLabel: "Elite Class",
    },
    {
      id: "ertiga",
      name: "Ertiga Mid Variant",
      color: "White",
      type: "Family MPV",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
      features: ["7 Seater", "Fuel Efficient", "Modern Family Favorite"],
      seats: 7,
      priceLabel: "Classic Class",
    },
    {
      id: "dzire",
      name: "Swift Dzire",
      color: "White",
      type: "Economy Sedan",
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop",
      features: ["5 Seater", "Smooth Ride", "Everyday Legend"],
      seats: 5,
      priceLabel: "Comfort Class",
    },
  ];

  return (
    <section id="cars" className="py-24 bg-sepia-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-heritage-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Our Collection</span>
          <h2 className="text-5xl md:text-6xl font-serif font-black text-heritage-red">Classic Rental <span className="text-gray-900">Selection</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed mt-6 font-medium">
            Handpicked and impeccably maintained. Each vehicle in our collection represents our commitment to your comfort and safety.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {cars.map((car, index) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-[3rem] overflow-hidden shadow-xl shadow-sepia-200/40 border border-sepia-200 group relative"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img
                  src={car.image}
                  alt={car.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 right-6 bg-heritage-red px-4 py-1.5 rounded-full text-[10px] font-bold text-white uppercase tracking-widest shadow-lg">
                  {car.type}
                </div>
              </div>

              <div className="p-8">
                <div className="mb-6">
                  <h3 className="text-2xl font-serif font-bold text-gray-900 leading-tight mb-1">{car.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${car.color === 'White' ? 'bg-gray-100 border border-gray-300' : 'bg-red-600'}`}></div>
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{car.color}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">Capacity</span>
                    <div className="flex items-center gap-2 mt-1">
                       <Users size={16} className="text-heritage-gold" />
                       <span className="font-bold text-gray-900">{car.seats} Seats</span>
                    </div>
                  </div>
                   <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-gray-400 tracking-tighter">Class</span>
                    <div className="flex items-center gap-2 mt-1">
                       <ShieldCheck size={16} className="text-heritage-gold" />
                       <span className="font-bold text-gray-900">{car.priceLabel}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-4 bg-heritage-red text-white font-bold rounded-2xl hover:bg-gray-900 transition-all shadow-xl shadow-red-900/20 active:scale-[0.98] uppercase tracking-widest text-xs"
                >
                  Book Selection
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
