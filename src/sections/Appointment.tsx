import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const Appointment: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Bespoke Haircut & Blowout',
    date: '',
    time: '',
    message: ''
  });

  const servicesList = [
    'Bespoke Haircut & Blowout',
    'Couture Color & Balayage',
    'Keratin Revitalization',
    'Maison Scalp Spa Ritual',
    'Gold-Infused Facial Treatment',
    'Red Carpet HD Makeup',
    'High-Fashion Bridal Makeup',
    'Artisan Hair & Beard Design',
    'Royal Hot Towel Shave',
    'Aromatherapy Head Massage',
    'Maison Hot Stone Therapy'
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formattedMessage = `Hello Maison D'Or,\n\nI would like to book an appointment.\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Service:* ${formData.service}\n*Date:* ${formData.date}\n*Time:* ${formData.time}\n${formData.message ? `*Message:* ${formData.message}\n` : ''}\nPlease confirm availability. Thank you.`;

    const whatsappUrl = `https://wa.me/919999999999?text=${encodeURIComponent(formattedMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section 
      id="appointment" 
      className="py-24 md:py-36 bg-[#0F0F0F] relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-luxury-radial opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            Reservation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Book An <span className="italic text-gold-gradient font-medium">Appointment</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Complete the details below to initialize your bespoke session. Our concierge team will confirm availability via WhatsApp.
          </p>
        </div>

        {/* Elegant Form */}
        <motion.div
          className="p-8 md:p-12 border border-white/5 bg-[#141414]/30 backdrop-blur-md shadow-2xl relative"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Subtle gold accent corners */}
          <div className="absolute top-0 left-0 w-4 h-[1px] bg-luxury-gold/50" />
          <div className="absolute top-0 left-0 w-[1px] h-4 bg-luxury-gold/50" />
          <div className="absolute top-0 right-0 w-4 h-[1px] bg-luxury-gold/50" />
          <div className="absolute top-0 right-0 w-[1px] h-4 bg-luxury-gold/50" />
          <div className="absolute bottom-0 left-0 w-4 h-[1px] bg-luxury-gold/50" />
          <div className="absolute bottom-0 left-0 w-[1px] h-4 bg-luxury-gold/50" />
          <div className="absolute bottom-0 right-0 w-4 h-[1px] bg-luxury-gold/50" />
          <div className="absolute bottom-0 right-0 w-[1px] h-4 bg-luxury-gold/50" />

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Name */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                  Patron Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white placeholder-white/30 text-sm rounded-none focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/20 transition-all duration-300"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="phone" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                  Contact Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Enter contact number"
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white placeholder-white/30 text-sm rounded-none focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/20 transition-all duration-300"
                />
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Service */}
              <div className="flex flex-col space-y-2 md:col-span-1">
                <label htmlFor="service" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                  Select Ritual
                </label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white text-sm rounded-none focus:outline-none focus:border-luxury-gold transition-all duration-300 cursor-pointer"
                >
                  {servicesList.map((service, idx) => (
                    <option key={idx} value={service} className="bg-luxury-black text-white">
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="date" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white text-sm rounded-none focus:outline-none focus:border-luxury-gold transition-all duration-300"
                />
              </div>

              {/* Time */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="time" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                  Preferred Time
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white text-sm rounded-none focus:outline-none focus:border-luxury-gold transition-all duration-300"
                />
              </div>

            </div>

            {/* Message */}
            <div className="flex flex-col space-y-2">
              <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/60 font-medium">
                Additional Requests (Optional)
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share any styling notes, preferences, or specific stylists..."
                rows={4}
                className="w-full px-4 py-3 bg-[#1A1A1A] border border-white/10 text-white placeholder-white/30 text-sm rounded-none focus:outline-none focus:border-luxury-gold focus:ring-1 focus:ring-luxury-gold/20 transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-gold-gradient text-luxury-black font-semibold text-xs uppercase tracking-widest hover:bg-gold-gradient-hover hover:scale-[1.01] transition-all duration-300 shadow-gold-glow hover:shadow-gold-glow-hover rounded-none"
              >
                Send Request via WhatsApp
              </button>
            </div>

          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Appointment;
