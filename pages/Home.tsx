
import React, { useState } from 'react';
import { Category } from '../types';
import InquiryForm from '../components/InquiryForm';
import HeroCarousel from '../components/HeroCarousel';

const Home: React.FC<{ onNavigate: (v: string) => void, businessInfo: any }> = ({ onNavigate, businessInfo }) => {
  const [showInquiry, setShowInquiry] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-ivory">
      {/* Cinematic Hero */}
      <HeroCarousel onExplore={() => onNavigate('products')} />

      {/* Decorative Divider */}
      <div className="h-16 bg-maroon flex items-center justify-center space-x-6 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-10"></div>
        {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="w-2.5 h-2.5 bg-gold rotate-45 shadow-sm"></div>)}
      </div>

      {/* Brand Value Props */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="space-y-4">
            <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto text-maroon border border-gold/20">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <h3 className="font-serif text-2xl font-bold text-maroon">Quality Guaranteed</h3>
            <p className="text-slate-500">Every fabric and fixture is double-checked for wholesale excellence.</p>
          </div>
          <div className="space-y-4">
            <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto text-maroon border border-gold/20">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="font-serif text-2xl font-bold text-maroon">Wholesale Pricing</h3>
            <p className="text-slate-500">Industry-best rates directly from manufacturers to event planners.</p>
          </div>
          <div className="space-y-4">
            <div className="w-20 h-20 bg-ivory rounded-full flex items-center justify-center mx-auto text-maroon border border-gold/20">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <h3 className="font-serif text-2xl font-bold text-maroon">Prompt Supply</h3>
            <p className="text-slate-500">Efficient logistics ensuring your grand vision is delivered on time.</p>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 md:py-24 bg-ivory relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16 animate-fade-in-up">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-maroon mb-4">Commercial Collections</h2>
            <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
            <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg">Every detail curated for professional event planners and wholesale buyers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
            {[Category.TENT_MATERIAL, Category.FURNITURE, Category.DECORATION].map((cat, idx) => (
              <div 
                key={cat} 
                className={`group relative h-96 md:h-[30rem] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-xl transition-all hover:-translate-y-2 border-2 border-transparent hover:border-gold/30 opacity-0 animate-fade-in-up delay-${(idx+1)*100}`} 
                style={{ animationFillMode: 'forwards' }}
                onClick={() => onNavigate('products')}
              >
                <img 
                  src={`https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800&seed=${cat}`} 
                  alt={cat} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 brightness-75 group-hover:brightness-[0.85]" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/20 to-transparent flex flex-col justify-end p-8 md:p-10">
                  <span className="text-gold text-[10px] md:text-xs font-black uppercase tracking-[0.3em] mb-3">Department</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 font-serif">{cat}</h3>
                  <div className="flex items-center text-ivory group-hover:text-gold transition-colors font-bold text-xs md:text-sm">
                    View Wholesale Pricing <svg className="w-5 h-5 ml-3 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="inquiry-section" className="py-16 md:py-24 bg-ivory relative">
        <div className="max-w-4xl mx-auto px-6">
           <div className="text-center mb-16">
             <span className="text-maroon font-black uppercase tracking-[0.4em] text-[10px] block mb-4">Request Commercial Quotation</span>
             <h2 className="text-4xl font-serif font-bold text-maroon">Wholesale Order Inquiry</h2>
             <div className="w-20 h-1 bg-gold mx-auto mt-6"></div>
           </div>
           <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl border border-gold/10 relative">
             <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-gold"></div>
             <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-gold"></div>
             <InquiryForm onSuccess={() => alert("Requirement received. Our team will contact you shortly.")} />
           </div>
        </div>
      </section>

      {/* Modal Overlay */}
      {showInquiry && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-maroon/80 backdrop-blur-md animate-fade-in">
          <div className="bg-ivory rounded-[4rem] p-12 max-w-2xl w-full shadow-2xl relative border-2 border-gold/30">
            <button 
              onClick={() => setShowInquiry(false)} 
              className="absolute top-10 right-10 text-maroon hover:text-gold transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h3 className="text-3xl font-serif font-bold mb-8 text-maroon">Wholesale Requirement</h3>
            <InquiryForm onSuccess={() => { alert("Success!"); setShowInquiry(false); }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
