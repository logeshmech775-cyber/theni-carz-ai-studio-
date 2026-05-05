import { MapPin, Phone, MessageCircle, Clock, ShieldCheck, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-950 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Text */}
      <div className="absolute top-24 -right-12 font-serif font-black text-[12rem] text-white/5 pointer-events-none select-none">
        THENI
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border-2 border-heritage-gold rounded-full flex items-center justify-center">
                <span className="text-heritage-gold font-bold text-xl font-traditional">TC</span>
              </div>
              <span className="font-serif font-bold text-2xl tracking-tight">Theni <span className="text-heritage-red">Carz</span></span>
            </div>
            <p className="text-gray-400 leading-relaxed font-medium">
              Your gateway to the heart of Tamil Nadu. We provide premium car rental services with a touch of traditional hospitality.
            </p>
            <div className="flex gap-4">
               <a href="https://wa.me/919514707734" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:bg-green-600 hover:border-green-600 transition-all group">
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
               </a>
               <a href="tel:+919514707734" className="w-12 h-12 rounded-full border border-gray-800 flex items-center justify-center hover:bg-heritage-red hover:border-heritage-red transition-all group">
                <Phone size={20} className="group-hover:scale-110 transition-transform" />
               </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-heritage-gold">Find Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-4 text-gray-400">
                <MapPin className="text-heritage-red shrink-0" size={24} />
                <span className="font-medium">
                   Manthaiamman Kovil Street, <br />
                   Ammapuram Road, <br />
                   <span className="text-white font-bold">Vadapudupatti,</span> <br />
                   Theni, Tamil Nadu
                </span>
              </li>
              <li className="flex gap-4 text-gray-400 items-center">
                <Phone className="text-heritage-red shrink-0" size={20} />
                <span className="text-xl font-serif font-bold text-white tracking-widest">+91 9514707734</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-heritage-gold">Experiences</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><a href="#home" className="hover:text-heritage-red transition-colors">Traditional Tours</a></li>
              <li><a href="#cars" className="hover:text-heritage-red transition-colors">Vehicle Collection</a></li>
              <li><a href="#about" className="hover:text-heritage-red transition-colors">Our Vision</a></li>
              <li><a href="#booking" className="hover:text-heritage-red transition-colors">WhatsApp Reservation</a></li>
            </ul>
          </div>

          {/* Map Location */}
          <div className="space-y-8">
            <h4 className="text-sm font-black uppercase tracking-[0.3em] text-heritage-gold">Location</h4>
            <div className="relative w-full aspect-square rounded-[2rem] bg-gray-900 border border-gray-800 flex items-center justify-center overflow-hidden hover:border-heritage-gold/50 transition-all group cursor-pointer shadow-2xl">
               <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black to-transparent z-10">
                  <p className="text-[10px] font-bold text-heritage-gold uppercase tracking-widest text-center">Vadapudupatti, Theni</p>
               </div>
               <div className="bg-heritage-red/20 w-16 h-16 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin size={32} className="text-heritage-red animate-bounce" />
               </div>
               <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-20" alt="Map background" />
            </div>
          </div>
        </div>

        {/* Feature Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10 border-y border-gray-900 mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center">
              <Clock className="text-red-600" size={24} />
            </div>
            <div>
              <p className="font-bold">Flexible Timing</p>
              <p className="text-sm text-gray-500">Pick up & drop at convenience</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center">
              <ShieldCheck className="text-red-600" size={24} />
            </div>
            <div>
              <p className="font-bold">Safe Travels</p>
              <p className="text-sm text-gray-500">Well maintained vehicles</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center">
              <Heart className="text-red-600" size={24} />
            </div>
            <div>
              <p className="font-bold">Local Experts</p>
              <p className="text-sm text-gray-500">Based in Theni, serving TN</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm">
          <p>© 2024 Theni Carz. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
