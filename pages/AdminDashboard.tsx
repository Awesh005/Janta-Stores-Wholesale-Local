
import React, { useState, useRef, useEffect } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useInquiries } from '../hooks/useInquiries';
import { useAnalytics } from '../hooks/useAnalytics';
import { useActivityLogs } from '../hooks/useActivityLogs';
import { useProducts } from '../hooks/useProducts';
import { apiService } from '../services/apiService';
import { Category, Product } from '../types';

const AdminDashboard: React.FC = () => {
  const { inquiries, loading: inquiriesLoading, refresh: refreshInquiries } = useInquiries();
  const { products, loading: productsLoading, refresh: refreshProducts } = useProducts();
  const { visits } = useAnalytics();
  const { logs, loading: logsLoading, refresh: refreshLogs } = useActivityLogs();
  
  const [activeSection, setActiveSection] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [businessSettings, setBusinessSettings] = useState<any>(null);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [passForm, setPassForm] = useState({ current: '', next: '', confirm: '' });

  useEffect(() => {
    const fetchSettings = async () => {
      const data = await apiService.getBusinessInfo();
      setBusinessSettings(data);
    };
    fetchSettings();
  }, []);

  const loading = inquiriesLoading || logsLoading || productsLoading || !businessSettings;

  const refreshAll = () => {
    refreshInquiries();
    refreshLogs();
    refreshProducts();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const openProductModal = (product: Product | null = null) => {
    setEditingProduct(product);
    setImagePreview(product?.image || '');
    setIsProductModalOpen(true);
  };

  const handleProductSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      category: formData.get('category') as Category,
      description: formData.get('description') as string,
      priceRange: formData.get('priceRange') as string,
      image: imagePreview || 'https://picsum.photos/seed/product/600/400',
    };

    try {
      if (editingProduct) {
        await apiService.updateProduct(editingProduct.id, data);
      } else {
        await apiService.createProduct(data);
      }
      setIsProductModalOpen(false);
      setEditingProduct(null);
      setImagePreview('');
      refreshAll();
    } catch (error) {
      alert("Failed to save product. Ensure backend is running.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm("Permanently delete this product from the public catalog?")) {
      try {
        await apiService.deleteProduct(id);
        refreshAll();
      } catch (error) {
        alert("Failed to delete product");
      }
    }
  };

  const handleInquiryStatusUpdate = async (id: string, status: string) => {
    try {
      await apiService.updateInquiryStatus(id, status);
      refreshAll();
    } catch (error) {
      alert("Failed to update status");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (window.confirm("Permanently delete this inquiry?")) {
      try {
        await apiService.deleteInquiry(id);
        refreshAll();
      } catch (error) {
        alert("Failed to delete inquiry");
      }
    }
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      await apiService.updateBusinessInfo(businessSettings);
      refreshLogs();
      alert("Settings saved successfully!");
    } catch (error) {
      alert("Failed to save settings");
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handlePassChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passForm.next !== passForm.confirm) return alert("New passwords do not match");
    if (passForm.next.length < 6) return alert("Password must be at least 6 characters");

    try {
      await apiService.changePassword(passForm.current, passForm.next);
      setPassForm({ current: '', next: '', confirm: '' });
      alert("Password updated successfully!");
      refreshLogs();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'PRODUCT': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
      case 'INQUIRY': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>;
      case 'AUTH': return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;
      default: return <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
    { id: 'products', label: 'Catalog', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg> },
    { id: 'enquiries', label: 'Enquiries', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg> },
    { id: 'logs', label: 'Audit Logs', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { id: 'settings', label: 'Settings', icon: <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg> },
  ];

  if (loading && logs.length === 0) return (
    <div className="flex items-center justify-center min-h-screen bg-ivory">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-maroon border-t-gold rounded-full animate-spin mx-auto mb-6"></div>
        <p className="font-bold text-maroon uppercase tracking-widest text-xs">Accessing Portal...</p>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-ivory-dark/30 overflow-hidden font-sans">
      {/* Sidebar - Theme: Maroon */}
      <aside className={`${isSidebarOpen ? 'w-80' : 'w-24'} bg-maroon transition-all duration-500 flex flex-col z-50 shadow-2xl relative`}>
        <div className="p-8 flex items-center mb-10 shrink-0">
          <div className="w-12 h-12 bg-gold text-maroon rounded-2xl flex items-center justify-center shadow-lg shrink-0">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
          </div>
          {isSidebarOpen && <span className="ml-5 font-serif text-gold font-black text-xl truncate tracking-tight uppercase">{businessSettings.name}</span>}
        </div>

        <nav className="flex-1 px-4 space-y-3 overflow-y-auto custom-scrollbar">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center p-4 rounded-2xl transition-all duration-300 ${
                activeSection === item.id ? 'bg-gold text-maroon shadow-2xl translate-x-1' : 'text-ivory/60 hover:bg-maroon-dark hover:text-gold'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              {isSidebarOpen && <span className="ml-5 font-black text-xs uppercase tracking-widest">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-8 border-t border-maroon-dark">
           <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="w-full flex items-center text-ivory/40 hover:text-gold transition-colors"
           >
             <svg className={`w-7 h-7 transform transition-transform ${!isSidebarOpen && 'rotate-180'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" /></svg>
             {isSidebarOpen && <span className="ml-5 text-[10px] font-black uppercase tracking-widest">Collapse</span>}
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white border-b border-gold/20 flex items-center justify-between px-10 shrink-0 shadow-sm">
          <div className="flex items-center">
            <h2 className="text-2xl font-serif font-black text-maroon capitalize tracking-tight">{activeSection} Panel</h2>
            <div className="ml-6 h-6 w-px bg-gold/20"></div>
            <p className="ml-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
          <div className="flex items-center bg-ivory px-4 py-2 rounded-2xl border border-gold/10">
             <div className="w-10 h-10 bg-maroon text-gold rounded-xl flex items-center justify-center font-black text-lg shadow-md border border-gold/30">JS</div>
             <div className="ml-4 hidden lg:block">
               <p className="text-xs font-black text-maroon leading-none">Admin Authority</p>
               <p className="text-[10px] text-gold-dark font-black uppercase mt-1 tracking-widest">Dhanbad Hub</p>
             </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-ivory/20">
          <div className="max-w-7xl mx-auto">
            
            {activeSection === 'overview' && (
              <div className="space-y-10 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <StatCard title="New Leads" value={inquiries.filter(i => i.status === 'new').length} color="bg-maroon/5 text-maroon" icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>} />
                  <StatCard title="Total Products" value={products.length} color="bg-emerald/5 text-emerald" icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>} />
                  <StatCard title="Visitors Today" value={visits.toLocaleString()} color="bg-gold/10 text-gold-dark" icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>} />
                  <StatCard title="Avg Interest" value="High" color="bg-warmOrange/5 text-warmOrange" icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                  <div className="lg:col-span-2 bg-white p-10 rounded-[3rem] shadow-xl border border-gold/10">
                    <h3 className="font-serif font-black text-maroon text-2xl mb-12">Engagement Analytics</h3>
                    <div className="h-96">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={logs.slice(0, 7).reverse().map((l, i) => ({ name: `Entry ${i+1}`, value: 5 + Math.random() * 15 }))}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#b08d24', fontSize: 10, fontWeight: 800}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#b08d24', fontSize: 10, fontWeight: 800}} />
                          <Tooltip contentStyle={{borderRadius: '20px', border: '1px solid #D4AF37', background: '#FFF8ED'}} />
                          <Area type="monotone" dataKey="value" stroke="#7B1E2B" strokeWidth={5} fillOpacity={1} fill="rgba(212, 175, 55, 0.05)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-gold/10 flex flex-col">
                    <h3 className="font-serif font-black text-maroon text-2xl mb-10">Audit History</h3>
                    <div className="space-y-8 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                      {logs.slice(0, 10).map(log => (
                        <div key={log.id} className="relative pl-10 border-l-2 border-ivory last:border-0 pb-8">
                          <div className={`absolute -left-[11px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-md z-10 ${
                            log.entityType === 'PRODUCT' ? 'bg-maroon' : 
                            log.entityType === 'INQUIRY' ? 'bg-gold' :
                            'bg-emerald'
                          }`}></div>
                          <div>
                            <p className="text-sm font-black text-slate-800 leading-tight uppercase tracking-tight">{log.action}</p>
                            <p className="text-[10px] text-gold-dark mt-2 font-black uppercase tracking-widest">{formatTime(log.timestamp)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'products' && (
              <div className="bg-white rounded-[3.5rem] shadow-2xl border border-gold/10 overflow-hidden animate-fade-in">
                 <div className="p-10 border-b border-ivory flex justify-between items-center bg-white sticky top-0 z-20">
                    <div>
                      <h3 className="font-serif font-black text-maroon text-3xl">Active Collections</h3>
                      <p className="text-xs text-gold-dark mt-2 font-black uppercase tracking-widest">Local Wholesale Inventory</p>
                    </div>
                    <button 
                      onClick={() => openProductModal()}
                      className="bg-maroon text-gold px-8 py-4 rounded-2xl font-black shadow-2xl hover:bg-maroon-dark transition-all text-xs tracking-widest flex items-center border border-gold/30"
                    >
                      <svg className="w-5 h-5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                      ADD COLLECTION
                    </button>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-ivory/50">
                        <tr>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Entry</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Type</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Rate Range</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Status</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ivory">
                        {products.map(p => (
                          <tr key={p.id} className="hover:bg-ivory/30 transition-colors group">
                            <td className="px-10 py-6">
                              <div className="flex items-center">
                                <div className="w-16 h-16 rounded-[1.25rem] overflow-hidden border border-gold/20 mr-6 shrink-0 shadow-sm">
                                   <img src={p.image} className="w-full h-full object-cover" alt="" />
                                </div>
                                <div>
                                  <p className="font-black text-maroon text-sm tracking-tight">{p.name}</p>
                                  <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">CODE: {p.id.substr(0, 6)}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-10 py-6">
                              <span className="bg-maroon/5 text-maroon px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-maroon/10">{p.category}</span>
                            </td>
                            <td className="px-10 py-6 text-xs font-black text-slate-700">{p.priceRange}</td>
                            <td className="px-10 py-6">
                               <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-emerald">
                                 <div className="w-2 h-2 bg-emerald rounded-full mr-3 animate-pulse"></div>
                                 Listed
                               </div>
                            </td>
                            <td className="px-10 py-6 text-right">
                               <div className="flex justify-end space-x-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                 <button onClick={() => openProductModal(p)} className="p-3 text-gold-dark bg-gold/5 hover:bg-gold hover:text-white rounded-xl transition-all border border-gold/10"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg></button>
                                 <button onClick={() => handleDeleteProduct(p.id)} className="p-3 text-maroon bg-maroon/5 hover:bg-maroon hover:text-white rounded-xl transition-all border border-maroon/10"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                               </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                 </div>
              </div>
            )}

            {activeSection === 'enquiries' && (
              <div className="bg-white rounded-[3.5rem] shadow-2xl border border-gold/10 overflow-hidden animate-fade-in">
                 <div className="p-10 border-b border-ivory flex justify-between items-center bg-white sticky top-0 z-20">
                    <h3 className="font-serif font-black text-maroon text-3xl">Wholesale Leads</h3>
                    <div className="flex items-center space-x-4">
                      <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="bg-ivory border-gold/20 rounded-2xl px-6 py-3 text-xs font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10">
                        <option value="all">Show All</option>
                        <option value="new">Unread</option>
                        <option value="contacted">Following Up</option>
                        <option value="resolved">Completed</option>
                      </select>
                      <button onClick={refreshAll} className="p-3 text-gold-dark hover:bg-gold/5 rounded-full transition-all border border-gold/10"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></button>
                    </div>
                 </div>
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-ivory/50">
                        <tr>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Customer</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Target Product</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Date</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark">Phase</th>
                          <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gold-dark text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ivory">
                        {inquiries.filter(i => filterStatus === 'all' || i.status === filterStatus).map(inq => (
                          <tr key={inq.id} className="hover:bg-ivory/30 transition-colors">
                            <td className="px-10 py-8">
                              <div className="font-black text-maroon text-base tracking-tight">{inq.customerName}</div>
                              <div className="text-xs text-slate-500 mt-1 font-bold">{inq.phone}</div>
                            </td>
                            <td className="px-10 py-8">
                              <div className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em]">{inq.productInterest}</div>
                            </td>
                            <td className="px-10 py-8 text-xs font-bold text-slate-400 uppercase tracking-widest">{new Date(inq.createdAt).toLocaleDateString('en-IN')}</td>
                            <td className="px-10 py-8">
                               <select value={inq.status} onChange={(e) => handleInquiryStatusUpdate(inq.id, e.target.value)} className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest outline-none border-none shadow-sm ${
                                 inq.status === 'new' ? 'bg-warmOrange/10 text-warmOrange' : 
                                 inq.status === 'contacted' ? 'bg-gold/10 text-gold-dark' : 
                                 'bg-emerald/10 text-emerald'
                               }`}>
                                 <option value="new">NEW</option>
                                 <option value="contacted">CONTACTED</option>
                                 <option value="resolved">RESOLVED</option>
                               </select>
                            </td>
                            <td className="px-10 py-8 text-right">
                               <button onClick={() => handleDeleteInquiry(inq.id)} className="text-maroon hover:bg-maroon/5 p-3 rounded-xl transition-all border border-maroon/10"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                 </div>
              </div>
            )}

            {activeSection === 'logs' && (
              <div className="bg-white rounded-[3.5rem] shadow-2xl border border-gold/10 p-12 animate-fade-in">
                 <h3 className="text-3xl font-serif font-black text-maroon mb-12">Local System Logs</h3>
                 <div className="space-y-8">
                    {logs.map((log, i) => (
                      <div key={log.id || i} className="flex items-start p-8 rounded-[2rem] border border-ivory bg-ivory/10 hover:bg-white hover:shadow-2xl transition-all duration-500 border-l-8 border-l-gold">
                         <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-8 shrink-0 shadow-lg ${
                            log.entityType === 'PRODUCT' ? 'bg-maroon text-gold' : 
                            log.entityType === 'INQUIRY' ? 'bg-gold text-maroon' :
                            'bg-slate-900 text-gold'
                         }`}>
                            {getLogIcon(log.entityType)}
                         </div>
                         <div className="flex-1">
                            <div className="flex justify-between items-start mb-2">
                               <h4 className="font-black text-maroon text-lg uppercase tracking-tight">{log.action}</h4>
                               <span className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em]">{formatTime(log.timestamp)}</span>
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed">{log.details}</p>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            )}

            {activeSection === 'settings' && (
              <div className="space-y-12 animate-fade-in max-w-5xl">
                 {/* Identity Section */}
                 <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl border border-gold/10 relative">
                    <h3 className="text-3xl font-serif font-black text-maroon mb-10">Business Profile</h3>
                    <form onSubmit={handleSettingsSubmit} className="space-y-8">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                             <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Store Name</label>
                             <input type="text" value={businessSettings.name} onChange={e => setBusinessSettings({...businessSettings, name: e.target.value})} className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10" />
                          </div>
                          <div>
                             <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Tagline</label>
                             <input type="text" value={businessSettings.tagline} onChange={e => setBusinessSettings({...businessSettings, tagline: e.target.value})} className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10" />
                          </div>
                       </div>
                       <div>
                          <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Physical Address</label>
                          <input type="text" value={businessSettings.address} onChange={e => setBusinessSettings({...businessSettings, address: e.target.value})} className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10" />
                       </div>
                       <div className="pt-6">
                          <button disabled={isSavingSettings} type="submit" className="bg-maroon text-gold font-black py-5 px-12 rounded-2xl shadow-3xl hover:bg-maroon-dark transition-all tracking-widest uppercase text-xs border border-gold/30">
                             {isSavingSettings ? 'SAVING...' : 'UPDATE BUSINESS INFO'}
                          </button>
                       </div>
                    </form>
                 </div>

                 {/* Security Section */}
                 <div className="bg-maroon p-12 rounded-[3.5rem] shadow-3xl border border-gold/30">
                    <h3 className="text-3xl font-serif font-black text-gold mb-10">Security Control</h3>
                    <form onSubmit={handlePassChange} className="space-y-8">
                       <div>
                          <label className="text-[10px] font-black uppercase text-ivory/40 tracking-widest mb-3 block ml-2">Current Password</label>
                          <input type="password" value={passForm.current} onChange={e => setPassForm({...passForm, current: e.target.value})} className="w-full bg-maroon-dark/50 border border-gold/20 rounded-2xl px-6 py-4 font-black text-white outline-none focus:ring-4 focus:ring-gold/10" />
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div>
                             <label className="text-[10px] font-black uppercase text-ivory/40 tracking-widest mb-3 block ml-2">New Password</label>
                             <input type="password" value={passForm.next} onChange={e => setPassForm({...passForm, next: e.target.value})} className="w-full bg-maroon-dark/50 border border-gold/20 rounded-2xl px-6 py-4 font-black text-white outline-none focus:ring-4 focus:ring-gold/10" />
                          </div>
                          <div>
                             <label className="text-[10px] font-black uppercase text-ivory/40 tracking-widest mb-3 block ml-2">Confirm New Password</label>
                             <input type="password" value={passForm.confirm} onChange={e => setPassForm({...passForm, confirm: e.target.value})} className="w-full bg-maroon-dark/50 border border-gold/20 rounded-2xl px-6 py-4 font-black text-white outline-none focus:ring-4 focus:ring-gold/10" />
                          </div>
                       </div>
                       <div className="pt-6">
                          <button type="submit" className="bg-gold text-maroon font-black py-5 px-12 rounded-2xl shadow-3xl hover:bg-white transition-all tracking-widest uppercase text-xs">
                             CHANGE PASSWORD
                          </button>
                       </div>
                    </form>
                 </div>
              </div>
            )}
            
          </div>
        </div>
      </div>

      {/* Product Modal */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-maroon/90 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-[4rem] p-12 max-w-3xl w-full shadow-3xl relative flex flex-col max-h-[95vh] border-2 border-gold/30">
            <button onClick={() => { setIsProductModalOpen(false); setEditingProduct(null); }} className="absolute top-12 right-12 text-maroon hover:text-gold transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <h3 className="text-3xl font-serif font-black text-maroon mb-10 uppercase tracking-tight">{editingProduct ? 'Edit Item' : 'Add New Item'}</h3>
            <form onSubmit={handleProductSubmit} className="space-y-8 overflow-y-auto pr-4 custom-scrollbar">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-8">
                    <div>
                       <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Product Name</label>
                       <input name="name" required defaultValue={editingProduct?.name} placeholder="e.g. Imperial Red Parda" type="text" className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10" />
                    </div>
                    <div>
                       <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Category</label>
                       <select name="category" defaultValue={editingProduct?.category} className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10">
                          {Object.values(Category).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Wholesale Rate Range</label>
                       <input name="priceRange" required defaultValue={editingProduct?.priceRange} placeholder="e.g. ₹200 - ₹500" type="text" className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10" />
                    </div>
                  </div>
                  <div className="space-y-6">
                    <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest block ml-2">Visual Showcase</label>
                    <div onClick={() => fileInputRef.current?.click()} className="w-full h-56 rounded-[2.5rem] bg-ivory border-2 border-dashed border-gold/20 flex flex-col items-center justify-center cursor-pointer hover:border-gold transition-all overflow-hidden relative group">
                       {imagePreview ? <img src={imagePreview} className="w-full h-full object-cover" alt="Preview" /> : (
                         <>
                           <svg className="w-10 h-10 text-gold/30 mb-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                           <p className="text-[10px] font-black text-gold-dark uppercase tracking-[0.3em]">Upload Image</p>
                         </>
                       )}
                       <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageChange} />
                    </div>
                  </div>
               </div>
               <div>
                  <label className="text-[10px] font-black uppercase text-gold-dark tracking-widest mb-3 block ml-2">Detailed Description</label>
                  <textarea name="description" required defaultValue={editingProduct?.description} className="w-full bg-ivory border border-gold/10 rounded-2xl px-6 py-4 font-black text-maroon outline-none focus:ring-4 focus:ring-gold/10 h-40 resize-none" />
               </div>
               <div className="pt-8">
                  <button type="submit" className="w-full bg-maroon text-gold font-black py-6 rounded-2xl shadow-3xl hover:bg-maroon-dark transition-all tracking-widest uppercase text-xs border border-gold/30">
                     {editingProduct ? 'UPDATE ENTRY' : 'ADD TO CATALOG'}
                  </button>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, color, icon }: any) => (
  <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gold/10 flex items-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-1">
    <div className={`p-5 rounded-2xl mr-8 shadow-sm ${color}`}>{icon}</div>
    <div>
      <h4 className="text-gold-dark text-[10px] font-black uppercase tracking-[0.3em] mb-2">{title}</h4>
      <div className="text-3xl font-serif font-black text-maroon tracking-tight">{value}</div>
    </div>
  </div>
);

export default AdminDashboard;
