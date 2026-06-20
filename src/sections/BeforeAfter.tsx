import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { images } from '../data/images';

type TransformationType = {
  id: string;
  title: string;
  before: string;
  after: string;
  description: string;
};

export const BeforeAfter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('hair');
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0 to 100

  const items: TransformationType[] = [
    {
      id: 'hair',
      title: 'Balayage & Couture Cut',
      before: images.transformations.hair.before,
      after: images.transformations.hair.after,
      description: 'Dull, damaged ends transformed into rich, dimensional, golden balayage with high-gloss hydration styling.'
    },
    {
      id: 'makeup',
      title: 'Editorial Bridal Glam',
      before: images.transformations.makeup.before,
      after: images.transformations.makeup.after,
      description: 'Soft-focus runway aesthetic highlighting natural cheek contours, delicate gold highlights, and long-wear hydration prep.'
    },
    {
      id: 'grooming',
      title: 'Artisan Hair & Beard Shading',
      before: images.transformations.grooming.before,
      after: images.transformations.grooming.after,
      description: 'A complete revitalization, sharpening the facial profile with a mid-skin taper fade and structured razor beard line-up.'
    }
  ];

  const currentItem = items.find(item => item.id === activeTab) || items[0];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <section 
      id="transformations" 
      className="py-24 md:py-36 bg-[#0B0B0B] border-t border-white/5 relative overflow-hidden"
    >
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-luxury-radial opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.35em] text-luxury-gold font-medium block mb-4">
            The Transformation
          </span>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F5F1E8] font-light">
            Before & <span className="italic text-gold-gradient font-medium">After</span>
          </h2>
          <p className="text-xs md:text-sm text-[#F5F1E8]/50 mt-4 leading-relaxed font-light">
            Slide the golden cursor to explore our clients' customized style evolutions.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center space-x-4 md:space-x-8 mb-12">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSliderPosition(50); // reset slider
              }}
              className={`px-4 py-2 text-xs uppercase tracking-widest border transition-all duration-300 focus:outline-none ${
                activeTab === item.id 
                  ? 'border-luxury-gold text-luxury-gold bg-luxury-gold/5' 
                  : 'border-white/10 text-[#F5F1E8]/60 hover:border-white/20 hover:text-white'
              }`}
            >
              {item.id}
            </button>
          ))}
        </div>

        {/* Interactive Slider Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Slider Side (Left 7 Columns) */}
          <div className="lg:col-span-7 flex justify-center">
            <div className="relative w-full max-w-[580px] aspect-[4/3] overflow-hidden select-none bg-[#121212] border border-white/5 shadow-2xl">
              
              {/* After Image (Full width background) */}
              <img 
                src={currentItem.after} 
                alt="After transformation" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none filter brightness-95"
              />
              <span className="absolute bottom-4 right-4 z-10 px-3 py-1 text-[9px] uppercase tracking-widest bg-luxury-black/70 text-luxury-gold border border-luxury-gold/20 font-medium">
                After
              </span>

              {/* Before Image (Clipped overlay) */}
              <img 
                src={currentItem.before} 
                alt="Before transformation" 
                className="absolute inset-0 w-full h-full object-cover filter brightness-[0.7] pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              />
              <span className="absolute bottom-4 left-4 z-10 px-3 py-1 text-[9px] uppercase tracking-widest bg-luxury-black/70 text-white/50 border border-white/10 font-medium">
                Before
              </span>

              {/* Slider Handle (Line and Circle) */}
              <div 
                className="absolute top-0 bottom-0 z-20 w-[1.5px] bg-luxury-gold pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Center circle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-luxury-black border border-luxury-gold flex items-center justify-center shadow-gold-glow">
                  <div className="flex space-x-1 text-luxury-gold text-[9px]">
                    <span>◄</span>
                    <span>►</span>
                  </div>
                </div>
              </div>

              {/* Invisible range input for dragging control */}
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderPosition} 
                onChange={handleSliderChange}
                className="absolute inset-0 z-30 w-full h-full opacity-0 cursor-ew-resize"
                aria-label="Drag slider to compare before and after"
              />
            </div>
          </div>

          {/* Description Side (Right 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <span className="text-xs uppercase tracking-[0.25em] text-luxury-gold block font-semibold">
                  Maison Masterpiece
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-[#F5F1E8] font-light">
                  {currentItem.title}
                </h3>
                <p className="text-sm text-[#F5F1E8]/70 leading-relaxed font-light">
                  {currentItem.description}
                </p>
                <div className="pt-4 flex items-center space-x-3 text-xs text-[#F5F1E8]/40 italic">
                  <span className="w-6 h-[1px] bg-white/20" />
                  <span>Use slider to view chemical reconstruction</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};

export default BeforeAfter;
