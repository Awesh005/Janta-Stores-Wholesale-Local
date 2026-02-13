
import React from 'react';

const AboutUs: React.FC<{ businessInfo: any }> = ({ businessInfo }) => {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-maroon py-20 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://www.transparenttextures.com/patterns/handmade-paper.png" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-gold font-black uppercase tracking-[0.5em] text-[10px] block mb-4">Established in 1995</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">A Legacy of Trust</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6"></div>
          <p className="text-ivory/70 text-lg md:text-xl font-light italic">"Excellence in wholesale event materials for over three decades."</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 border-4 border-gold/20 rounded-[4rem] group-hover:scale-105 transition-transform duration-700"></div>
            <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200" alt="Our Story" className="rounded-[3.5rem] shadow-3xl z-10 relative" />
          </div>
          <div>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-maroon mb-10 leading-tight">
              Honoring Heritage at {businessInfo.name}
            </h2>
            <div className="space-y-8 text-slate-700 leading-relaxed text-xl italic">
              <p>
                Founded amidst the cultural richness of Bhaga, Dhanbad, <strong>{businessInfo.name}</strong> has evolved into Jharkhand's premier wholesale destination for grand celebrations.
              </p>
              <p>
                We source only the finest fabrics and artisan furniture, ensuring every event planner has access to materials that define elegance and resilience.
              </p>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-10">
               <div>
                  <p className="text-5xl font-serif font-black text-gold mb-2">25+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-maroon">Years of Trust</p>
               </div>
               <div>
                  <p className="text-5xl font-serif font-black text-gold mb-2">500+</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-maroon">Wholesale Partners</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-ivory relative">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <span className="text-gold font-black uppercase tracking-[0.4em] text-xs block mb-4 animate-fade-in-up">Location</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-maroon mb-12 animate-fade-in-up delay-100">Visit Our Grand Showroom</h2>
          
          <div className="bg-white p-10 md:p-16 rounded-[3rem] shadow-xl border border-gold/10 relative overflow-hidden group hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 animate-fade-in-up delay-200">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-white via-gold to-white"></div>
            
            <div className="w-16 h-16 bg-maroon/5 rounded-full flex items-center justify-center mx-auto mb-8 text-maroon">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>

            <p className="text-2xl md:text-4xl font-serif text-slate-800 leading-tight mb-8">
              {businessInfo.address}
            </p>
            
            <div className="flex items-center justify-center gap-6 mb-8 opacity-50">
              <div className="h-px w-16 bg-maroon/20"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
              <div className="h-px w-16 bg-maroon/20"></div>
            </div>
            
            <p className="text-xs md:text-sm font-black uppercase tracking-[0.3em] text-maroon">
              {businessInfo.workingHours}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
