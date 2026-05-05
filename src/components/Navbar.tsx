import { motion } from "motion/react";
import { Phone, MessageCircle, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Fleet", href: "#fleet" },
    { name: "Services", href: "#services" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sepia-50/90 backdrop-blur-md border-b border-sepia-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 flex items-center justify-center border-2 border-heritage-red rounded-full">
              <span className="font-traditional font-bold text-xl text-heritage-red tracking-tighter">TC</span>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-heritage-gold rounded-full border-2 border-sepia-50"></div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-2xl tracking-tight text-heritage-red leading-none">Theni <span className="text-gray-900">Carz</span></span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-heritage-gold">Premium Travel Services</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {[
              { name: "Home", href: "#home" },
              { name: "Our Cars", href: "#cars" },
              { name: "About Us", href: "#about" },
              { name: "Contact", href: "#contact" },
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-heritage-red font-semibold text-sm uppercase tracking-widest transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:+919514707734"
              className="flex items-center gap-2 bg-heritage-red text-white px-6 py-3 rounded-full hover:bg-red-900 transition-all shadow-xl shadow-red-900/20"
            >
              <Phone size={16} />
              <span className="font-bold text-sm uppercase tracking-wider">Book a Ride</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-red-600 transition-colors"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b border-gray-100 absolute top-20 left-0 right-0 shadow-xl"
        >
          <div className="px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-4 text-base font-medium text-gray-700 hover:text-red-600 hover:bg-gray-50 rounded-lg transition-all"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:+919514707734"
                className="flex items-center justify-center gap-2 bg-red-600 text-white px-4 py-3 rounded-xl font-bold transition-all"
              >
                <Phone size={20} />
                Call +91 9514707734
              </a>
              <a
                href="https://wa.me/919514707734"
                className="flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-3 rounded-xl font-bold transition-all"
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
