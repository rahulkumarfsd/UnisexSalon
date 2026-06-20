import React from 'react';
import { motion } from 'framer-motion';
import { images } from '../data/images';

export const About: React.FC = () => {
  return (
    <section 
      id="about" 
      className="py-24 md:py-36 bg-luxury-black relative overflow-hidden flex items-center"
    >
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-luxury-radial opacity-30 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Immersive Portrait / Image Side */}
        <div className="lg:col-span-6 relative group overflow-hidden">
          {/* Subtle gold frame */}
          <div className="absolute -inset-4 border border-luxury-gold/20 translate-x-2 translate-y-2 pointer-events-none group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-700" />
          
          <motion.div
            className="overflow-hidden bg-[#121212]"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <img 
              src={images.ambience.reception} 
              alt="Maison D'Or Reception & Aesthetics" 
              className="w-full aspect-[4/5] object-cover filter brightness-[0.7] contrast-[1.05] group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
          </motion.div>
        </div>

        {/* Narrative / Copy Side */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-8 lg:pl-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-luxury-gold font-medium">
              The Philosophy
            </span>
          </motion.div>

          <motion.h2 
            className="text-3xl md:text-5xl font-serif text-[#F5F1E8] leading-tight font-light"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            We do not sell services. <br />
            <span className="italic text-gold-gradient font-medium">We sculpt your presence.</span>
          </motion.h2>

          <motion.div 
            className="space-y-6 text-sm md:text-base text-[#F5F1E8]/70 leading-relaxed font-light"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p>
              At Maison D'Or, we understand that hair, beauty, and grooming are not chores to be checked off. They are sacred rituals of self-investment. They are the language you use to announce yourself to the world without speaking.
            </p>
            <p>
              Our master artisans treat every client as a blank canvas. Drawing inspiration from classical proportions, contemporary runways, and individual physiology, we deliver bespoke styles that reflect your internal confidence.
            </p>
            <p className="italic text-luxury-gold border-l-2 border-luxury-gold/50 pl-4 py-1 text-sm font-medium">
              "True luxury is not about being noticed. It is about being remembered."
            </p>
          </motion.div>

          <motion.div
            className="pt-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <a 
              href="#services"
              className="inline-flex items-center text-xs uppercase tracking-widest text-[#F5F1E8] hover:text-luxury-gold transition-colors group"
            >
              Explore Our Atelier
              <span className="ml-2 transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">
                →
              </span>
            </a>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default About;
