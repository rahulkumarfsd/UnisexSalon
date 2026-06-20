import React from 'react';
import { motion } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

export const Contact: React.FC = () => {
  const mapUrl = "https://maps.google.com/?q=79+Fifth+Avenue,+New+York,+NY+10003";

  return (
    <section 
      id="contact" 
      className="py-24 md:py-36 bg-[#0B0B0B] border-t border-white/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-luxury-radial opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            Connect
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Visit the <span className="italic text-gold-gradient font-medium">Atelier</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Located in the heart of Flatiron, Manhattan. Step inside our sanctuary of styling and renewal.
          </p>
        </div>

        {/* Layout split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Details Column (5 Columns) */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Contact Info blocks */}
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mt-1 shrink-0">
                  <FaMapMarkerAlt size={12} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/50 block">Atelier Address</span>
                  <p className="text-sm text-[#F5F1E8] font-light leading-relaxed">
                    79 Fifth Avenue, 12th Floor, New York, NY 10003
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mt-1 shrink-0">
                  <FaPhoneAlt size={11} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/50 block">Concierge Desk</span>
                  <a href="tel:+18005558888" className="text-sm text-[#F5F1E8] hover:text-luxury-gold transition-colors font-light">
                    +1 (800) 555-8888
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mt-1 shrink-0">
                  <FaEnvelope size={11} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/50 block">Email Inquiries</span>
                  <a href="mailto:concierge@maisondor.com" className="text-sm text-[#F5F1E8] hover:text-luxury-gold transition-colors font-light">
                    concierge@maisondor.com
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mt-1 shrink-0">
                  <FaWhatsapp size={13} />
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-widest text-[#F5F1E8]/50 block">WhatsApp Booking</span>
                  <a 
                    href="https://wa.me/919999999999" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-sm text-luxury-gold hover:underline transition-colors font-light"
                  >
                    Chat directly with Concierge
                  </a>
                </div>
              </div>

            </div>

            {/* Operating Hours card */}
            <div className="p-6 border border-white/5 bg-[#141414]/30 backdrop-blur-sm space-y-4">
              <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold">
                Salon Hours
              </h3>
              <div className="space-y-3 text-xs text-[#F5F1E8]/70 font-light">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>Monday - Friday</span>
                  <span className="text-white">10:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>Saturday</span>
                  <span className="text-white">09:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span>Sunday</span>
                  <span className="text-white">10:00 AM - 6:00 PM</span>
                </div>
              </div>
            </div>

          </div>

          {/* Premium Map Block (7 Columns) */}
          <div className="lg:col-span-7">
            <motion.div
              className="relative w-full aspect-[16/10] bg-[#121212] border border-white/5 overflow-hidden group shadow-2xl flex items-center justify-center"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Artistic Grid Map Lines (Pure CSS to preserve premium luxury look) */}
              <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
              
              {/* Abstract luxury streets layout representation */}
              <div className="absolute top-[30%] left-0 w-full h-[2px] bg-white/5 transform -rotate-6" />
              <div className="absolute top-[70%] left-0 w-full h-[2px] bg-white/5 transform rotate-3" />
              <div className="absolute top-0 left-[40%] w-[2px] h-full bg-white/5 transform rotate-12" />
              <div className="absolute top-0 left-[65%] w-[2px] h-full bg-white/5 transform -rotate-12" />

              {/* Pulsing Pin Marker */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                {/* Radial rings */}
                <div className="absolute w-12 h-12 rounded-full border border-luxury-gold/30 animate-ping opacity-60" />
                <div className="absolute w-20 h-20 rounded-full border border-luxury-gold/15 animate-pulse opacity-40" />
                
                {/* Gold Pin Head */}
                <div className="w-8 h-8 rounded-full bg-luxury-black border border-luxury-gold flex items-center justify-center shadow-gold-glow relative z-10">
                  <FaMapMarkerAlt size={14} className="text-luxury-gold" />
                </div>
                
                {/* Name Label */}
                <div className="mt-2 bg-luxury-black/90 border border-luxury-gold/30 px-3 py-1 text-[9px] uppercase tracking-widest text-white shadow-lg whitespace-nowrap">
                  MAISON D'OR NYC
                </div>
              </div>

              {/* Cover Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-luxury-black/40 pointer-events-none" />

              {/* Interactive Hover button to navigate to real map */}
              <a 
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-6 right-6 px-5 py-2.5 bg-luxury-black border border-luxury-gold/40 hover:border-luxury-gold text-[10px] uppercase tracking-widest text-[#F5F1E8] hover:text-luxury-black hover:bg-gold-gradient transition-all duration-300 font-medium"
              >
                Open in Maps
              </a>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
