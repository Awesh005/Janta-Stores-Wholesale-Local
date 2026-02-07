
import React from 'react';

const AboutUs: React.FC<{ businessInfo: any }> = ({ businessInfo }) => {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-maroon py-32 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://www.transparenttextures.com/patterns/handmade-paper.png" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="text-gold font-black uppercase tracking-[0.5em] text-[10px] block mb-8">Established in 1995</span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 leading-tight">A Legacy of Trust</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-ivory/70 text-xl md:text-2xl font-light italic">"Excellence in wholesale event materials for over three decades."</p>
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

      <section className="py-32 px-6 bg-white shadow-inner relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-maroon mb-10">Visit Our Grand Showroom</h2>
          <div className="bg-maroon p-16 md:p-24 rounded-[4rem] shadow-3xl inline-block w-full border-4 border-gold/30">
            <p className="text-3xl md:text-4xl font-serif mb-8 text-white leading-tight">{businessInfo.address}</p>
            <div className="h-0.5 w-24 bg-gold mx-auto mb-8"></div>
            <p className="text-xl font-black uppercase tracking-[0.3em] text-gold opacity-90">{businessInfo.workingHours}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
