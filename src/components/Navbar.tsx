import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          isScrolled 
            ? 'bg-luxury-black/90 backdrop-blur-md border-b border-luxury-gold/10 py-4 shadow-lg' 
            : 'bg-transparent py-6'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex flex-col items-start group">
            <span className="text-xl md:text-2xl font-serif tracking-[0.2em] text-white group-hover:text-luxury-gold transition-colors duration-300">
              MAISON D'OR
            </span>
            <span className="text-[8px] md:text-[9px] tracking-[0.4em] uppercase text-luxury-gold mt-1 pl-0.5">
              Haute Beauté · Salon
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-xs uppercase tracking-widest text-[#F5F1E8]/70 hover:text-luxury-gold transition-colors duration-300 relative py-2 group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-luxury-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Book CTA */}
          <div className="hidden lg:block">
            <a
              href="#appointment"
              className="relative inline-flex items-center justify-center px-6 py-2.5 overflow-hidden text-xs uppercase tracking-widest text-white border border-luxury-gold/50 rounded-none group transition-all duration-300 hover:border-luxury-gold"
            >
              <span className="absolute inset-0 w-full h-full bg-luxury-gold scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100" />
              <span className="relative z-10 group-hover:text-luxury-black transition-colors duration-300">
                Book Appointment
              </span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-luxury-gold transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 z-30 lg:hidden bg-luxury-black flex flex-col justify-center px-8 md:px-16"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background luxury accent */}
            <div className="absolute inset-0 bg-luxury-radial opacity-40 pointer-events-none" />

            <div className="flex flex-col space-y-8 relative z-10">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-serif tracking-widest text-[#F5F1E8]/80 hover:text-luxury-gold transition-colors py-2 block border-b border-white/5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                >
                  {item.name}
                </motion.a>
              ))}

              <motion.div
                className="pt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.08 }}
              >
                <a
                  href="#appointment"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center block px-8 py-4 bg-gold-gradient text-luxury-black text-xs uppercase tracking-widest font-semibold hover:bg-gold-gradient-hover transition-colors shadow-gold-glow"
                >
                  Book Appointment
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
