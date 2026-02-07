
import React from 'react';
import InquiryForm from '../components/InquiryForm';

const ContactUs: React.FC<{ businessInfo: any }> = ({ businessInfo }) => {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-maroon py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000" className="w-full h-full object-cover" alt="" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <span className="text-gold font-black uppercase tracking-[0.5em] text-[10px] block mb-8">Personalized Service</span>
          <h1 className="text-5xl md:text-8xl font-serif font-bold text-white mb-8 tracking-tight">Direct Access</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-8"></div>
          <p className="text-ivory/80 text-xl md:text-2xl max-w-2xl mx-auto font-light italic">
            "Our proprietors are available for bulk consultations and bespoke material sourcing."
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto py-32 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <div>
            <h2 className="text-4xl font-serif font-bold text-maroon mb-12">Visit Our Establishment</h2>
            <div className="space-y-12">
              <div className="flex items-start">
                <div className="w-16 h-16 bg-white border-2 border-gold/30 rounded-3xl flex items-center justify-center text-maroon shrink-0 shadow-xl">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                </div>
                <div className="ml-8">
                  <h4 className="font-serif font-bold text-maroon text-2xl mb-2">Heritage Store Location</h4>
                  <p className="text-slate-600 leading-relaxed text-lg italic">{businessInfo.address}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-16 h-16 bg-white border-2 border-gold/30 rounded-3xl flex items-center justify-center text-maroon shrink-0 shadow-xl">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                </div>
                <div className="ml-8">
                  <h4 className="font-serif font-bold text-maroon text-2xl mb-2">Direct Communication</h4>
                  <p className="text-slate-600 text-lg font-bold">{businessInfo.phone}</p>
                  <p className="text-slate-600 text-lg italic">{businessInfo.email}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-16 h-16 bg-white border-2 border-gold/30 rounded-3xl flex items-center justify-center text-maroon shrink-0 shadow-xl">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </div>
                <div className="ml-8">
                  <h4 className="font-serif font-bold text-maroon text-2xl mb-2">Showroom Timings</h4>
                  <p className="text-slate-600 text-lg font-black uppercase tracking-widest text-gold-dark">{businessInfo.workingHours}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-12 md:p-20 rounded-[4rem] border border-gold/10 shadow-3xl relative">
            <div className="absolute -top-4 -right-4 w-12 h-12 border-t-4 border-r-4 border-gold"></div>
            <h2 className="text-3xl font-serif font-bold text-maroon mb-4 leading-tight">Secure Message Portal</h2>
            <p className="text-slate-500 mb-12 text-sm uppercase tracking-widest font-black">All commercial inquiries are strictly confidential.</p>
            <InquiryForm onSuccess={() => alert("Requirement transmitted to our board.")} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
