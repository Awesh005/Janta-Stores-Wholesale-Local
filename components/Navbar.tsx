
import React, { useState } from 'react';

interface NavbarProps {
  isAdmin?: boolean;
  businessInfo: any;
  onLogout?: () => void;
  onNavigate: (view: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAdmin, businessInfo, onLogout, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', view: 'home' },
    { label: 'About Us', view: 'about' },
    { label: 'Products', view: 'products' },
    { label: 'Gallery', view: 'gallery' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <nav className="bg-ivory border-b border-gold/30 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24">
          <div className="flex items-center">
            <button 
              onClick={() => onNavigate('home')} 
              className="flex-shrink-0 flex items-center group"
            >
              <div className="bg-maroon text-gold p-2.5 rounded-xl mr-4 shadow-lg group-hover:scale-105 transition-transform">
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div className="flex flex-col text-left">
                <span className="font-serif text-2xl font-black tracking-tight text-maroon leading-none uppercase">
                  {businessInfo.name}
                </span>
                <span className="text-[10px] text-gold-dark font-black uppercase tracking-[0.2em] mt-1.5">Premium Wholesale Dealers</span>
              </div>
            </button>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map(link => (
              <button 
                key={link.view}
                onClick={() => onNavigate(link.view)} 
                className="text-maroon font-bold text-sm tracking-wide hover:text-gold transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all group-hover:w-full"></span>
              </button>
            ))}
            <div className="h-8 w-px bg-gold/20 mx-2"></div>
            {isAdmin ? (
              <button 
                onClick={() => onNavigate('admin')}
                className="bg-maroon text-gold border border-gold/50 px-6 py-2.5 rounded-full font-bold text-sm hover:bg-maroon-dark transition-all shadow-lg"
              >
                Admin Panel
              </button>
            ) : (
              <button 
                onClick={() => onNavigate('login')}
                className="bg-gold text-maroon px-6 py-2.5 rounded-full font-bold text-sm hover:bg-gold-dark transition-all shadow-lg hover:shadow-gold/30"
              >
                Owner Login
              </button>
            )}
          </div>

          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-maroon p-2">
              <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-ivory border-t border-gold/20 py-8 px-6 space-y-6 animate-fade-in shadow-2xl">
          {navLinks.map(link => (
            <button 
              key={link.view}
              onClick={() => { onNavigate(link.view); setIsOpen(false); }} 
              className="block w-full text-center py-4 text-maroon font-black text-lg hover:bg-gold/10 rounded-2xl transition-colors"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-6 border-t border-gold/10">
            <button 
              onClick={() => { onNavigate('login'); setIsOpen(false); }}
              className="w-full bg-maroon text-gold py-5 rounded-2xl font-bold shadow-xl text-lg"
            >
              Owner Login
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
