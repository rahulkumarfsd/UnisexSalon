import React from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import BeforeAfter from './sections/BeforeAfter';
import Pricing from './sections/Pricing';
import Stylists from './sections/Stylists';
import Stats from './sections/Stats';
import Gallery from './sections/Gallery';
import Instagram from './sections/Instagram';
import Appointment from './sections/Appointment';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  return (
    <div className="bg-luxury-black min-h-screen relative overflow-x-hidden">
      {/* Page Fade-In Entrance Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="flex flex-col min-h-screen"
      >
        {/* Minimalist Glassmorphism Header */}
        <Navbar />

        {/* Core Atelier Content */}
        <main className="flex-grow">
          {/* Cinematic Hero */}
          <Hero />

          {/* Editorial Philosophy Narrative */}
          <About />

          {/* Visual Services & Spa Rituals Menu */}
          <Services />

          {/* Interactive Drag Before/After Slider */}
          <BeforeAfter />

          {/* Luxury Curated Packages & Pricing Menu */}
          <Pricing />

          {/* Master Stylists Team Showcase */}
          <Stylists />

          {/* Luxury Credential Statistics */}
          <Stats />

          {/* Category Filterable Photo Journal Gallery */}
          <Gallery />

          {/* Instagram Visual Feed Grid */}
          <Instagram />

          {/* Form Booking to WhatsApp redirect */}
          <Appointment />

          {/* Address, Hours, & Custom Dark Map Block */}
          <Contact />
        </main>

        {/* Editorial Multi-column Footer */}
        <Footer />

        {/* Floating Mobile Booking Button */}
        <FloatingWhatsApp />
      </motion.div>
    </div>
  );
};

export default App;
