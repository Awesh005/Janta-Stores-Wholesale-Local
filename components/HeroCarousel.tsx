
import React, { useState, useEffect } from 'react';

import { apiService } from '../services/apiService';
import { HeroSlide } from '../types';

const HeroCarousel: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const [current, setCurrent] = useState(0);
  const [slides, setSlides] = useState<HeroSlide[]>([]);

  useEffect(() => {
    const fetchSlides = async () => {
      const data = await apiService.getHeroSlides();
      // Fallback if data is empty (or wait for data)
      if (data && data.length > 0) {
        setSlides(data);
      } else {
         // Fallback default slides if you want, or handle empty state
         setSlides([
            {
              _id: 'default1',
              image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=2000',
              title: 'Grand Wedding Panadals',
              subtitle: 'Exquisite fabrics and artisanal craftsmanship for legendary celebrations.'
            },
             {
              _id: 'default2',
              image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000',
              title: 'Heritage Furniture Collection',
              subtitle: 'Classic Maharaja sofas and intricate stage furniture for royal events.'
            }
         ]);
      }
    };
    fetchSlides();
  }, []);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides]);

  return (
    <section className="relative h-[85dvh] w-full overflow-hidden bg-maroon">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="h-full w-full object-cover brightness-[0.35]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-maroon/20 via-transparent to-maroon/60" />
          
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <div className={`transition-all duration-1000 transform ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <span className="text-gold font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-[10px] md:text-xs mb-4 md:mb-6 block animate-fade-in-up">Premium Wholesale Decor</span>
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 md:mb-8 leading-[1.1] tracking-tight drop-shadow-2xl">
                {slide.title}
              </h1>
              <p className="text-ivory/80 text-lg md:text-xl lg:text-2xl mb-8 md:mb-12 max-w-3xl mx-auto font-light leading-relaxed px-4">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center w-full px-4">
                <button
                  onClick={onExplore}
                  className="w-full sm:w-auto bg-gold hover:bg-gold-dark text-maroon px-8 md:px-12 py-4 md:py-5 rounded-full font-black text-base md:text-lg transition-all shadow-2xl hover:scale-105 active:scale-95"
                >
                  View Collections
                </button>
                <button
                  onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto bg-transparent border-2 border-gold text-gold px-8 md:px-12 py-4 md:py-5 rounded-full font-black text-base md:text-lg transition-all hover:bg-gold/10 backdrop-blur-sm active:scale-95"
                >
                  Bulk Enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 space-x-3 z-20">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 transition-all rounded-full ${
              i === current ? 'w-10 bg-gold' : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
