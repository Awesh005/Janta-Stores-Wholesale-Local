
import React, { useState } from 'react';
import { Category, Product } from '../types';
import { useProducts } from '../hooks/useProducts';

const ProductListing: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const { products, loading } = useProducts(activeCategory, searchQuery);

  const categories = ['All', ...Object.values(Category)];

  return (
    <div className="bg-ivory min-h-screen py-10 md:py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="mb-12 md:mb-20 text-center animate-fade-in-up">
          <span className="text-gold font-black uppercase tracking-[0.5em] text-[10px] block mb-4 md:mb-6">Exquisite Selection</span>
          <h1 className="text-4xl md:text-7xl font-serif font-bold text-maroon mb-4 md:mb-6 tracking-tight">Wholesale Catalog</h1>
          <div className="w-24 h-1 bg-gold mx-auto mb-6 md:mb-8"></div>
          <p className="text-slate-600 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed italic">
            "Serving Dhanbad's grandest visions since 1995 with premium fabrics, furniture, and decorative arts."
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 md:gap-10 mb-12 md:mb-20 bg-white/50 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gold/10 backdrop-blur-sm shadow-xl animate-fade-in-up delay-100">
          <div className="flex flex-wrap gap-2 md:gap-3">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 md:px-8 py-2.5 md:py-3.5 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'bg-maroon text-gold shadow-2xl -translate-y-1' 
                    : 'bg-white text-maroon/60 border border-gold/20 hover:border-gold hover:text-maroon'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full lg:max-w-md">
            <input 
              type="text" 
              placeholder="Search catalog collections..." 
              className="w-full pl-14 md:pl-16 pr-6 md:pr-8 py-4 md:py-5 rounded-full bg-white border border-gold/20 focus:ring-4 focus:ring-gold/10 focus:border-gold outline-none transition-all shadow-inner font-bold text-maroon text-sm md:text-base"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg className="w-5 h-5 md:w-6 md:h-6 absolute left-5 md:left-6 top-1/2 -translate-y-1/2 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Masonry-style Grid Container */}
        <div className="min-h-[500px]">
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-12">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                <div key={n} className="bg-white rounded-[3rem] p-6 space-y-6 animate-pulse border border-gold/5">
                  <div className="bg-ivory h-72 rounded-[2.5rem]"></div>
                  <div className="h-4 bg-ivory rounded-full w-2/3 mx-auto"></div>
                  <div className="h-3 bg-ivory rounded-full w-1/2 mx-auto"></div>
                </div>
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-10 space-y-10">
              {products.map(product => (
                <div 
                  key={product.id} 
                  className="break-inside-avoid group bg-white rounded-[3.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer border border-gold/10 hover:border-gold/30 flex flex-col hover:-translate-y-3"
                  onClick={() => setSelectedProduct(product)}
                >
                  <div className="relative overflow-hidden m-4 rounded-[2.5rem]">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-[1.5s]" 
                    />
                    
                    {/* Status Tags */}
                    {product.tag && (
                      <div className={`absolute top-6 left-6 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-white shadow-xl ${
                        product.tag === 'Best Seller' ? 'bg-emerald' : 
                        product.tag === 'New Arrival' ? 'bg-warmOrange' : 
                        'bg-maroon'
                      }`}>
                        {product.tag}
                      </div>
                    )}

                    <div className="absolute inset-0 bg-maroon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                       <div className="bg-gold text-maroon p-4 rounded-full shadow-2xl scale-0 group-hover:scale-100 transition-transform duration-500">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                       </div>
                    </div>
                  </div>
                  
                  <div className="p-10 pt-4 text-center">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gold mb-4 block">{product.category}</span>
                    <h3 className="text-2xl font-serif font-bold text-maroon mb-4">{product.name}</h3>
                    <p className="text-slate-500 text-sm italic mb-8">"{product.description}"</p>
                    
                    <button className="w-full py-5 bg-ivory text-maroon font-black rounded-2xl border-2 border-transparent group-hover:border-gold group-hover:bg-maroon group-hover:text-gold transition-all duration-500 uppercase text-xs tracking-widest">
                      Enquire Wholesale
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-40 bg-white rounded-[4rem] border-2 border-dashed border-gold/20 max-w-3xl mx-auto shadow-inner">
              <p className="text-maroon text-2xl font-serif font-bold mb-6">No matching collections found.</p>
              <button 
                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                className="text-gold font-black uppercase tracking-widest text-xs hover:underline"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-maroon/90 backdrop-blur-xl animate-fade-in">
          <div className="bg-white rounded-[4rem] overflow-hidden max-w-6xl w-full shadow-2xl relative flex flex-col md:flex-row max-h-[90vh] border border-gold/20">
            <button 
              onClick={() => setSelectedProduct(null)} 
              className="absolute top-10 right-10 z-20 bg-ivory/80 backdrop-blur hover:bg-gold rounded-full p-3 text-maroon transition-all shadow-2xl"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            <div className="w-full md:w-1/2 h-96 md:h-auto overflow-hidden">
              <img src={selectedProduct.image} className="w-full h-full object-cover" alt={selectedProduct.name} />
            </div>
            
            <div className="w-full md:w-1/2 p-12 md:p-20 overflow-y-auto custom-scrollbar">
              <div className="bg-gold/10 text-gold-dark w-fit px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-gold/20">
                Premium Wholesale Stock
              </div>
              <h2 className="text-5xl font-serif font-bold text-maroon mb-6 leading-tight">{selectedProduct.name}</h2>
              <p className="text-slate-600 leading-relaxed text-xl mb-12 italic">"{selectedProduct.description}"</p>
              
              <div className="space-y-8 mb-16">
                <h4 className="text-maroon font-black uppercase text-xs tracking-[0.4em] border-b border-gold/10 pb-4">Artisan Specifications</h4>
                <div className="grid grid-cols-1 gap-5">
                  {selectedProduct.specs?.map((spec, i) => (
                    <div key={i} className="flex items-center text-slate-800 font-bold text-lg">
                      <div className="w-3 h-3 bg-gold rotate-45 mr-6 shrink-0"></div>
                      {spec}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-maroon p-12 rounded-[3.5rem] text-ivory shadow-3xl relative overflow-hidden">
                <p className="text-gold text-[10px] font-black uppercase tracking-[0.5em] mb-4">Pricing Inquiry</p>
                <p className="text-3xl font-serif mb-8 text-white">Commercial Rates on Request</p>
                <button 
                  onClick={() => {
                    const el = document.getElementById('inquiry-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                    setSelectedProduct(null);
                  }}
                  className="w-full bg-gold text-maroon font-black py-6 rounded-2xl hover:bg-white transition-all shadow-2xl active:scale-95 text-lg"
                >
                  REQUEST FULL PRICE LIST
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductListing;
