
import React from 'react';

interface FooterProps {
  businessInfo: any;
}

const Footer: React.FC<FooterProps> = ({ businessInfo }) => {
  const whatsappUrl = `https://wa.me/${businessInfo.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(businessInfo.whatsappMessage || 'Hello, I have a wholesale inquiry.')}`;
  const callUrl = `tel:${businessInfo.phone.replace(/[^0-9]/g, '')}`;

  const socialLinks = [
    {
      label: 'Facebook',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      label: 'WhatsApp',
      href: whatsappUrl,
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      ),
    },
    {
      label: 'Call',
      href: callUrl,
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-maroon-dark text-ivory border-t border-gold/20 overflow-hidden relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/gold-scale.png')] opacity-5 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="space-y-8">
            <div className="flex flex-col">
              <span className="font-serif text-3xl font-black text-gold tracking-tight uppercase leading-none">
                {businessInfo.name}
              </span>
              <span className="text-[10px] text-gold-light font-black uppercase tracking-[0.3em] mt-2">
                Premium Wholesale Excellence
              </span>
            </div>
            <p className="text-ivory/60 text-sm leading-relaxed max-w-xs font-medium italic">
              Serving Jharkhand's most prestigious events since 1995 with artisan-grade fabrics, furniture, and decorative arts.
            </p>
            {/* Social Icons Container */}
            <div className="flex flex-wrap gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.label !== 'Call' ? '_blank' : undefined}
                  rel={social.label !== 'Call' ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-gold/40 text-gold transition-all duration-300 hover:bg-gold hover:text-maroon hover:scale-110 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] group active:scale-95"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Useful Links */}
          <div className="space-y-8">
            <h4 className="text-gold font-black uppercase text-xs tracking-[0.4em] border-b border-gold/10 pb-4">
              Catalog Access
            </h4>
            <ul className="space-y-4">
              {['Tent Materials', 'Furniture Sets', 'Decoration Goods', 'Canvas & Tripal', 'Crockery'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ivory/60 hover:text-gold transition-colors text-sm font-bold flex items-center group">
                    <span className="w-1.5 h-1.5 bg-gold/20 group-hover:bg-gold rounded-full mr-3 transition-colors"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Support */}
          <div className="space-y-8">
            <h4 className="text-gold font-black uppercase text-xs tracking-[0.4em] border-b border-gold/10 pb-4">
              Direct Support
            </h4>
            <ul className="space-y-4">
              {['Wholesale Inquiry', 'Bulk Price List', 'Store Visit Guide', 'Owner Consultation', 'Quality Standards'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-ivory/60 hover:text-gold transition-colors text-sm font-bold flex items-center group">
                    <span className="w-1.5 h-1.5 bg-gold/20 group-hover:bg-gold rounded-full mr-3 transition-colors"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-8">
            <h4 className="text-gold font-black uppercase text-xs tracking-[0.4em] border-b border-gold/10 pb-4">
              Establishment
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0 mr-4 border border-gold/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <span className="text-ivory/70 text-sm font-medium leading-relaxed italic">
                  {businessInfo.address}
                </span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0 mr-4 border border-gold/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-ivory/70 text-sm font-black tracking-widest">
                  {businessInfo.phone}
                </span>
              </li>
              <li className="flex items-center">
                <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center text-gold shrink-0 mr-4 border border-gold/20">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gold font-black uppercase tracking-[0.2em]">
                  {businessInfo.workingHours}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Copyright */}
        <div className="mt-12 pt-6 border-t border-gold/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-ivory/40 text-center md:text-left">
            © {new Date().getFullYear()} {businessInfo.name}. Artisanal Wholesale Excellence. <span className="hidden md:inline">|</span> Developed by Awesh
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-ivory/40 hover:text-gold transition-colors">Privacy Charter</a>
            <a href="#" className="text-[10px] font-black uppercase tracking-[0.2em] text-ivory/40 hover:text-gold transition-colors">Commercial Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
