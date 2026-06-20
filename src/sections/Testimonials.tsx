import React from 'react';
import { motion } from 'framer-motion';

type Testimonial = {
  quote: string;
  author: string;
  status: string;
  rating: number;
};

export const Testimonials: React.FC = () => {
  const reviews: Testimonial[] = [
    {
      quote: "Maison D'Or is not a salon; it is a sanctuary. Victoria understood my facial architecture instantly and created a custom balayage that completely transformed my confidence. I walked out feeling like a work of art.",
      author: "Genevieve Thorne",
      status: "Verified Client · Haute Color",
      rating: 5
    },
    {
      quote: "The Royal Hot Towel Shave is a meditative experience. The attention to detail, precision beard line alignment, and the calming neck massage make this the finest luxury grooming ritual in the city.",
      author: "Charles Montgomery",
      status: "Verified Client · Elite Grooming",
      rating: 5
    },
    {
      quote: "I booked their Bridal Couture package and it was the best decision. The HD makeup stayed flawless through a 12-hour shoot, and the styling was elegantly classic yet modern. Simply outstanding.",
      author: "Audrey Laurent-Sims",
      status: "Verified Client · Bridal Masterpiece",
      rating: 5
    }
  ];

  return (
    <section 
      id="reviews" 
      className="py-24 md:py-36 bg-luxury-black relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-luxury-radial opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            Maison Echoes
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Client <span className="italic text-gold-gradient font-medium">Testimonials</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Read reflections of style, confidence, and relaxation from our distinguished patrons.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {reviews.map((review, idx) => (
            <motion.div
              key={idx}
              className="p-8 border border-white/5 bg-[#141414]/40 backdrop-blur-sm relative flex flex-col justify-between hover:border-luxury-gold/25 transition-colors duration-500"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Rating */}
              <div className="flex space-x-1 mb-6 text-luxury-gold text-xs">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i}>★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-sm text-[#F5F1E8]/85 font-light leading-relaxed italic mb-8 relative">
                "{review.quote}"
              </blockquote>

              {/* Author */}
              <div className="border-t border-white/5 pt-4">
                <cite className="not-italic text-sm text-[#F5F1E8] block font-serif tracking-wide">
                  {review.author}
                </cite>
                <span className="text-[10px] uppercase tracking-widest text-luxury-gold mt-1 block">
                  {review.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
