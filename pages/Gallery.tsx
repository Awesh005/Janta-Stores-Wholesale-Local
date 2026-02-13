
import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { InspirationItem } from '../types';


const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<InspirationItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<InspirationItem[]>([]);

  useEffect(() => {
    const fetchGallery = async () => {
      const data = await apiService.getGallery();
      setGalleryItems(data);
    };
    fetchGallery();
  }, []);

  const filters = ['All', 'Mehendi', 'Haldi', 'Outdoor', 'Evening'];
  const filteredImages = activeFilter === 'All' 
    ? galleryItems 
    : galleryItems.filter(img => img.category === activeFilter);

  return (
    <div className="bg-ivory min-h-screen py-16 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-20 animate-fade-in-up">
          <span className="text-gold font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-[10px] block mb-4 md:mb-6">Visual Inspiration</span>
          <h1 className="text-4xl md:text-8xl font-serif font-bold text-maroon mb-6 md:mb-10">Event Themes</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6 md:mb-8"></div>
          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed italic">
            "Capturing the majestic transformation of venues using our premium wholesale supplies."
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-12 md:mb-20 animate-fade-in-up delay-100">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 md:px-10 py-2.5 md:py-3 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all ${
                activeFilter === filter 
                  ? 'bg-maroon text-gold shadow-2xl' 
                  : 'bg-white text-maroon/60 border border-gold/10 hover:border-gold hover:text-maroon'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8 min-h-[600px]">
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              onClick={() => setSelectedImage(img)}
              className="relative group overflow-hidden rounded-[2.5rem] shadow-2xl break-inside-avoid border-2 border-transparent hover:border-gold/30 transition-all duration-700 cursor-zoom-in"
            >
              <img 
                src={img.src} 
                alt={img.title}
                className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-[2s] brightness-[0.85] group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10">
                <span className="text-gold text-[10px] font-black uppercase tracking-widest mb-2">{img.category} Collection</span>
                <p className="text-white font-serif font-bold text-2xl">{img.title}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-32 bg-maroon p-16 md:p-24 rounded-[4rem] shadow-3xl text-center border-4 border-gold/30 relative overflow-hidden">
           <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]"></div>
           <h3 className="text-4xl font-serif font-bold text-gold mb-6 relative z-10">Inspired by our collection?</h3>
           <p className="text-ivory/70 mb-12 text-xl italic max-w-xl mx-auto relative z-10">"Secure these premium materials at commercial rates for your business projects."</p>
           <div className="flex flex-wrap justify-center gap-6 relative z-10">
              <button className="bg-gold text-maroon px-10 py-5 rounded-2xl font-black shadow-3xl hover:bg-white transition-all text-sm tracking-widest uppercase">Request Price List</button>
              <button 
                onClick={() => window.open('https://wa.me/919431100000', '_blank')}
                className="bg-transparent border-2 border-gold text-gold px-10 py-5 rounded-2xl font-black hover:bg-gold/10 transition-all text-sm tracking-widest uppercase"
              >
                WhatsApp Consultation
              </button>
           </div>
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[200] flex items-center justify-center bg-maroon/95 backdrop-blur-xl p-4 md:p-6 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 md:top-10 md:right-10 text-white hover:text-gold transition-colors p-2 md:p-4 z-50 bg-maroon/50 rounded-full"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          
          <div className="max-w-5xl w-full max-h-full flex flex-col items-center" onClick={e => e.stopPropagation()}>
             <img 
               src={selectedImage.src} 
               alt={selectedImage.title} 
               className="max-w-full max-h-[80vh] rounded-[2rem] shadow-2xl border-4 border-gold/20 object-contain"
             />
             <div className="mt-8 text-center">
                <span className="text-gold font-black uppercase tracking-[0.3em] text-xs mb-2 block">{selectedImage.category} Theme</span>
                <h3 className="text-white font-serif text-3xl font-bold">{selectedImage.title}</h3>
                <button 
                   className="mt-6 text-gold hover:underline font-bold text-sm uppercase tracking-widest"
                   onClick={() => window.location.href = '#inquiry-section'}
                >
                   Inquire about this setup
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
