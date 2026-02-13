
import React from 'react';
import InquiryForm from '../components/InquiryForm';

const ContactUs: React.FC<{ businessInfo: any }> = ({ businessInfo }) => {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-white py-20 px-6 relative border-b border-gold/10">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <span className="text-gold font-black uppercase tracking-[0.4em] text-xs block mb-4 animate-fade-in-up">Get in Touch</span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-maroon mb-6 animate-fade-in-up delay-100">Contact Janta Stores</h1>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto animate-fade-in-up delay-200">
            "Your trusted partner for wholesale event decorations. Reach out for bulk orders and consultations."
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-16 md:py-24 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Contact Info Side */}
          <div className="space-y-12 animate-fade-in-up delay-300">
            <div>
              <h2 className="text-3xl font-serif font-bold text-maroon mb-8">Direct Communication</h2>
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-ivory rounded-full flex items-center justify-center text-maroon shrink-0 group-hover:bg-maroon group-hover:text-gold transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                  </div>
                  <div className="ml-6">
                    <h4 className="font-bold text-slate-800 text-lg mb-1">Our Showroom</h4>
                    <p className="text-slate-600 leading-relaxed max-w-sm">{businessInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-ivory rounded-full flex items-center justify-center text-maroon shrink-0 group-hover:bg-maroon group-hover:text-gold transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                  </div>
                  <div className="ml-6">
                    <h4 className="font-bold text-slate-800 text-lg mb-1">Phone & Email</h4>
                    <p className="text-slate-600 font-medium">{businessInfo.phone}</p>
                    <p className="text-slate-600">{businessInfo.email}</p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="w-12 h-12 bg-ivory rounded-full flex items-center justify-center text-maroon shrink-0 group-hover:bg-maroon group-hover:text-gold transition-colors duration-300">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div className="ml-6">
                    <h4 className="font-bold text-slate-800 text-lg mb-1">Business Hours</h4>
                    <p className="text-slate-600">{businessInfo.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Map Placeholder or Visual Element */}
            <div className="h-64 rounded-3xl overflow-hidden shadow-lg border border-gold/10 relative group">
                <img 
                    src="https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&q=80&w=1000" 
                    alt="Fabric textures" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-maroon/10 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gold/10 relative animate-fade-in-up delay-400">
            <h2 className="text-2xl font-serif font-bold text-maroon mb-2">Send us a Message</h2>
            <p className="text-slate-500 mb-8 text-sm">Fill out the form below for wholesale inquiries.</p>
            <InquiryForm onSuccess={() => alert("Thank you for your inquiry. We will contact you shortly.")} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
