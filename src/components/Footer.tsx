import React from 'react';
import { FaInstagram, FaFacebookF, FaPinterestP, FaYoutube } from 'react-icons/fa';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black border-t border-luxury-gold/10 pt-20 pb-10 relative overflow-hidden">
      {/* Background ambient radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-luxury-radial opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
        
        {/* Brand Column */}
        <div className="flex flex-col space-y-6">
          <div>
            <span className="text-xl md:text-2xl font-serif tracking-[0.2em] text-white">
              MAISON D'OR
            </span>
            <p className="text-[9px] tracking-[0.4em] uppercase text-luxury-gold mt-1">
              Haute Beauté · Salon
            </p>
          </div>
          <p className="text-xs text-[#F5F1E8]/60 leading-relaxed font-light">
            We are not just selling beauty treatments; we are sculpting confidence, refining style, and celebrating individual transformation. Experience the peak of aesthetic self-care.
          </p>
          {/* Socials */}
          <div className="flex items-center space-x-4 pt-2">
            {[
              { icon: <FaInstagram size={16} />, label: "Instagram" },
              { icon: <FaFacebookF size={16} />, label: "Facebook" },
              { icon: <FaPinterestP size={16} />, label: "Pinterest" },
              { icon: <FaYoutube size={16} />, label: "YouTube" }
            ].map((social, idx) => (
              <a
                key={idx}
                href="#"
                className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-[#F5F1E8]/70 hover:text-luxury-gold hover:border-luxury-gold transition-all duration-300"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col space-y-5">
          <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold">
            Discover
          </h3>
          <div className="flex flex-col space-y-3">
            {[
              { name: 'Home', href: '#home' },
              { name: 'Our Story', href: '#about' },
              { name: 'Services', href: '#services' },
              { name: 'Packages', href: '#pricing' },
              { name: 'Gallery', href: '#gallery' },
              { name: 'Book Appointment', href: '#appointment' }
            ].map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs text-[#F5F1E8]/65 hover:text-luxury-gold transition-colors duration-300 w-fit"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Hours Column */}
        <div className="flex flex-col space-y-5">
          <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold">
            Salon Hours
          </h3>
          <div className="flex flex-col space-y-3 text-xs text-[#F5F1E8]/65 font-light">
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
            <p className="text-[10px] text-luxury-gold italic mt-2">
              *Appointments highly recommended for styling & makeup.
            </p>
          </div>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col space-y-5">
          <h3 className="text-xs uppercase tracking-widest text-luxury-gold font-semibold">
            Maison Locations
          </h3>
          <div className="flex flex-col space-y-3 text-xs text-[#F5F1E8]/65 font-light">
            <p className="leading-relaxed">
              Maison D'Or HQ,<br />
              79 Fifth Avenue, 12th Floor,<br />
              New York, NY 10003
            </p>
            <div className="pt-2 flex flex-col space-y-1">
              <span className="text-white font-medium">Concierge:</span>
              <a href="tel:+18005557672" className="hover:text-luxury-gold transition-colors">
                +1 (800) 555-8888
              </a>
              <a href="mailto:concierge@maisondor.com" className="hover:text-luxury-gold transition-colors">
                concierge@maisondor.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Copyright & Footer Text */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-[11px] text-[#F5F1E8]/40">
        <p>© {currentYear} Maison D'Or Haute Beauté. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-luxury-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-luxury-gold transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-luxury-gold transition-colors">Safety Standards</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
