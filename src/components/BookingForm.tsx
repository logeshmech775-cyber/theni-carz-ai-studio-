import { motion } from "motion/react";
import { Send, CheckCircle2, MessageSquare } from "lucide-react";
import { useState, FormEvent, ChangeEvent } from "react";

const districts = [
  // Tamil Nadu
  "Ariyalur (TN)", "Chengalpattu (TN)", "Chennai (TN)", "Coimbatore (TN)", "Cuddalore (TN)", 
  "Dharmapuri (TN)", "Dindigul (TN)", "Erode (TN)", "Kallakurichi (TN)", "Kanchipuram (TN)", 
  "Kanyakumari (TN)", "Karur (TN)", "Krishnagiri (TN)", "Madurai (TN)", "Mayiladuthurai (TN)", 
  "Nagapattinam (TN)", "Namakkal (TN)", "Nilgiris (TN)", "Perambalur (TN)", "Pudukkottai (TN)", 
  "Ramanathapuram (TN)", "Ranipet (TN)", "Salem (TN)", "Sivaganga (TN)", "Tenkasi (TN)", 
  "Thanjavur (TN)", "Theni (TN)", "Thoothukudi (TN)", "Tiruchirappalli (TN)", "Tirunelveli (TN)", 
  "Tirupathur (TN)", "Tiruppur (TN)", "Tiruvallur (TN)", "Tiruvannamalai (TN)", "Tiruvarur (TN)", 
  "Vellore (TN)", "Viluppuram (TN)", "Virudhunagar (TN)",
  // Kerala
  "Alappuzha (KL)", "Ernakulam (KL)", "Idukki (KL)", "Kannur (KL)", "Kasaragod (KL)", 
  "Kollam (KL)", "Kottayam (KL)", "Kozhikode (KL)", "Malappuram (KL)", "Palakkad (KL)", 
  "Pathanamthitta (KL)", "Thiruvananthapuram (KL)", "Thrissur (KL)", "Wayanad (KL)"
].sort();

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    vehicle: "Mahindra XUV 300 (Compact SUV)",
    tripType: "Self Drive",
    startDate: "",
    endDate: "",
    pickLocation: "Theni (TN)",
    dropLocation: "Theni (TN)",
    details: ""
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const message = `Hello Theni Carz! I would like to book a ride.%0A%0A*Name:* ${formData.name}%0A*Phone:* ${formData.phone}%0A*Vehicle:* ${formData.vehicle}%0A*Trip Type:* ${formData.tripType}%0A*Pick Location:* ${formData.pickLocation}%0A*Drop Location:* ${formData.dropLocation}%0A*Start Date:* ${formData.startDate}%0A*End Date:* ${formData.endDate}%0A*Details:* ${formData.details}`;
    
    const whatsappUrl = `https://wa.me/919514707734?text=${message}`;
    
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="py-24 bg-sepia-50 border-t border-sepia-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Text Content */}
          <div className="lg:w-1/2 lg:sticky lg:top-32">
            <span className="text-heritage-gold font-bold text-xs uppercase tracking-[0.3em] mb-4 block">Reservation</span>
            <h2 className="text-5xl md:text-6xl font-serif font-black text-heritage-red mb-8 leading-[0.9]">
              Request a <br />
              <span className="text-gray-900 traditional-underline">Travel Quote</span>
            </h2>
            <p className="text-xl text-gray-700 mb-12 leading-relaxed font-serif italic">
               "Quality travel is a conversation. Share your destination with us, and we'll provide a heritage-class experience customized uniquely for you."
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
               <div className="space-y-2">
                  <div className="w-10 h-10 rounded-full bg-heritage-red/10 flex items-center justify-center">
                    <CheckCircle2 size={20} className="text-heritage-red" />
                  </div>
                  <h4 className="font-bold text-gray-900">Customized Quotes</h4>
                  <p className="text-sm text-gray-500">Priced by distance & vehicle class</p>
               </div>
               <div className="space-y-2">
                  <div className="w-10 h-10 rounded-full bg-heritage-red/10 flex items-center justify-center">
                    <MessageSquare size={20} className="text-heritage-red" />
                  </div>
                  <h4 className="font-bold text-gray-900">WhatsApp Connect</h4>
                  <p className="text-sm text-gray-500">Direct link to our office desk</p>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-14 rounded-[3.5rem] shadow-2xl shadow-sepia-200/60 border border-sepia-200 relative"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                 <img src="https://www.svgrepo.com/show/475692/whatsapp-color.svg" className="w-20 h-20" alt="" />
              </div>
              
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8">
                    <CheckCircle2 size={48} className="text-green-600" />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-gray-900 mb-4">Request Initiated!</h3>
                  <p className="text-gray-600 font-medium">Opening WhatsApp to connect you with our travel desk...</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="relative">
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Full Name</label>
                      <input
                        required
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        type="text"
                        placeholder="Logesh"
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg"
                      />
                    </div>
                    <div className="relative">
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Phone Number</label>
                      <input
                        required
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="tel"
                        placeholder="+91 9514707734"
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Vehicle Class</label>
                      <select 
                        name="vehicle"
                        value={formData.vehicle}
                        onChange={handleChange}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg appearance-none"
                      >
                        <option>Mahindra XUV 300 (Compact SUV)</option>
                        <option>Innova Crysta (Premium MPV)</option>
                        <option>Ertiga (Family MPV)</option>
                        <option>Swift Dzire (Economy Sedan)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Trip Type</label>
                      <select 
                        name="tripType"
                        value={formData.tripType}
                        onChange={handleChange}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg appearance-none"
                      >
                        <option>Self Drive</option>
                        <option>With Driver</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Pick Location</label>
                      <select 
                        name="pickLocation"
                        value={formData.pickLocation}
                        onChange={handleChange}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg appearance-none"
                      >
                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Drop Location</label>
                      <select 
                        name="dropLocation"
                        value={formData.dropLocation}
                        onChange={handleChange}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg appearance-none"
                      >
                        {districts.map(d => <option key={d} value={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Start Date</label>
                      <input
                        required
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        type="date"
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">End Date</label>
                      <input
                        required
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                        type="date"
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none font-semibold text-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-heritage-red uppercase tracking-[0.2em] mb-3">Itinerary Details</label>
                    <textarea
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="E.g. Theni to Madurai, 3 Days..."
                      rows={2}
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-sepia-200 focus:border-heritage-red transition-all outline-none resize-none font-semibold text-lg"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-4 py-6 bg-heritage-red text-white font-bold rounded-full hover:bg-gray-900 transition-all shadow-2xl shadow-red-900/40 active:scale-[0.98] uppercase tracking-[0.2em] text-sm"
                  >
                    Open WhatsApp Reservation
                    <Send size={18} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
