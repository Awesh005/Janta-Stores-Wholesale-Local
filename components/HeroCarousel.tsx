
import React, { useState, useEffect } from 'react';

const SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=2000',
    title: 'Grand Wedding Panadals',
    subtitle: 'Exquisite fabrics and artisanal craftsmanship for legendary celebrations.'
  },
  {
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=2000',
    title: 'Heritage Furniture Collection',
    subtitle: 'Classic Maharaja sofas and intricate stage furniture for royal events.'
  },
  {
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000',
    title: 'Wholesale Decoration Supplies',
    subtitle: 'India\'s leading source for premium event decoration materials since 1995.'
  }
];

const HeroCarousel: React.FC<{ onExplore: () => void }> = ({ onExplore }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[85vh] w-full overflow-hidden bg-maroon">
      {SLIDES.map((slide, index) => (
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
              <span className="text-gold font-black uppercase tracking-[0.5em] text-xs mb-6 block">Premium Wholesale Decor</span>
              <h1 className="font-serif text-5xl md:text-8xl text-white mb-8 leading-[1.1] tracking-tight drop-shadow-2xl">
                {slide.title}
              </h1>
              <p className="text-ivory/80 text-xl md:text-2xl mb-12 max-w-3xl mx-auto font-light leading-relaxed">
                {slide.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={onExplore}
                  className="bg-gold hover:bg-gold-dark text-maroon px-12 py-5 rounded-full font-black text-lg transition-all shadow-2xl hover:scale-105 active:scale-95"
                >
                  View Collections
                </button>
                <button
                  onClick={() => document.getElementById('inquiry-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-transparent border-2 border-gold text-gold px-12 py-5 rounded-full font-black text-lg transition-all hover:bg-gold/10 backdrop-blur-sm"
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
        {SLIDES.map((_, i) => (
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
