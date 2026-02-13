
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
                <span className="font-serif text-2xl font-black tracking-tight text-maroon leading-none uppercase truncate max-w-[200px] sm:max-w-none">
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

      <div className={`lg:hidden fixed inset-0 z-40 bg-ivory/95 backdrop-blur-xl transition-all duration-500 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-8 p-6">
          {navLinks.map((link, idx) => (
            <button 
              key={link.view}
              onClick={() => { onNavigate(link.view); setIsOpen(false); }} 
              className={`text-3xl font-serif font-bold text-maroon hover:text-gold transition-colors transform ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} duration-700 delay-${idx * 100}`}
            >
              {link.label}
            </button>
          ))}
          <div className={`pt-8 border-t border-gold/20 w-full max-w-xs ${isOpen ? 'opacity-100 delay-500' : 'opacity-0'} transition-opacity duration-700`}>
            {isAdmin ? (
               <button 
                onClick={() => { onNavigate('admin'); setIsOpen(false); }}
                className="w-full bg-maroon text-gold py-4 rounded-full font-bold shadow-xl text-lg hover:scale-105 transition-transform"
              >
                Admin Dashboard
              </button>
            ) : (
              <button 
                onClick={() => { onNavigate('login'); setIsOpen(false); }}
                className="w-full bg-gold text-maroon py-4 rounded-full font-bold shadow-xl text-lg hover:scale-105 transition-transform"
              >
                Partner Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
