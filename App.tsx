
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductListing from './pages/ProductListing';
import AdminDashboard from './pages/AdminDashboard';
import AboutUs from './pages/AboutUs';
import Gallery from './pages/Gallery';
import ContactUs from './pages/ContactUs';
import { useAuth } from './hooks/useAuth';
import { apiService } from './services/apiService';

const Login: React.FC<{ onLoginSuccess: () => void }> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('admin@jantastores.com');
  const [pass, setPass] = useState('');
  const { login, loading } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(email, pass);
      onLoginSuccess();
    } catch (error: any) {
      alert(error.message || "Invalid access key. Use 'admin123' for demo.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 p-4">
      <div className="bg-white p-12 rounded-[3rem] shadow-2xl max-w-md w-full text-center">
        <div className="w-20 h-20 bg-maroon text-gold rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Owner Login</h2>
        <p className="text-slate-500 mb-8">Access the secure business dashboard.</p>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="text-left">
            <label className="text-xs font-bold text-slate-400 uppercase ml-4 mb-1 block">Email Address</label>
            <input 
              type="email" 
              className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none outline-none focus:ring-2 focus:ring-maroon font-medium"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="text-left">
            <label className="text-xs font-bold text-slate-400 uppercase ml-4 mb-1 block">Access Key</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-6 py-4 rounded-2xl bg-slate-100 border-none outline-none focus:ring-2 focus:ring-maroon text-center font-bold tracking-widest"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-maroon hover:bg-maroon-dark text-gold font-bold py-4 rounded-2xl transition-all shadow-lg active:scale-95 flex items-center justify-center"
          >
            {loading ? 'Authenticating...' : 'Authenticate'}
          </button>
        </form>
        <p className="mt-8 text-xs text-slate-400">Demo Key: admin123</p>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [view, setView] = useState('home');
  const [businessInfo, setBusinessInfo] = useState<any>(null);
  const { user, isAuthenticated, logout, loading: authLoading } = useAuth();

  useEffect(() => {
    const fetchBusiness = async () => {
      try {
        const data = await apiService.getBusinessInfo();
        setBusinessInfo(data);
      } catch (err) {
        console.error("Failed to load business info:", err);
      }
    };
    fetchBusiness();

    // Visit Tracking
    const hasVisited = sessionStorage.getItem('janta_visited');
    if (!hasVisited) {
      const currentVisits = parseInt(localStorage.getItem('janta_visits') || '1254');
      localStorage.setItem('janta_visits', (currentVisits + 1).toString());
      sessionStorage.setItem('janta_visited', 'true');
    }
  }, [view]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  if (authLoading || !businessInfo) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ivory">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-maroon border-t-gold rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-maroon font-black text-xs uppercase tracking-widest">Loading Janta Stores...</p>
        </div>
      </div>
    );
  }

  const renderView = () => {
    switch (view) {
      case 'home': return <Home onNavigate={setView} businessInfo={businessInfo} />;
      case 'about': return <AboutUs businessInfo={businessInfo} />;
      case 'products': return <ProductListing />;
      case 'gallery': return <Gallery />;
      case 'contact': return <ContactUs businessInfo={businessInfo} />;
      case 'admin': return isAuthenticated ? <AdminDashboard /> : <Login onLoginSuccess={() => setView('admin')} />;
      case 'login': return <Login onLoginSuccess={() => setView('admin')} />;
      default: return <Home onNavigate={setView} businessInfo={businessInfo} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar businessInfo={businessInfo} isAdmin={isAuthenticated} onLogout={logout} onNavigate={setView} />
      
      <main className="flex-grow">
        {renderView()}
      </main>
      
      <Footer businessInfo={businessInfo} />
      
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-40">
        <a 
          href={`https://wa.me/${businessInfo.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(businessInfo.whatsappMessage || 'Hello, I have a wholesale inquiry.')}`}
          target="_blank"
          rel="noreferrer"
          className="bg-emerald text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center"
          title="WhatsApp Us"
        >
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
          </svg>
        </a>
        <a 
          href={`tel:${businessInfo.phone}`}
          className="bg-maroon text-gold p-4 rounded-full shadow-2xl hover:scale-110 transition-all flex items-center justify-center border border-gold/30"
          title="Call Us"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
        </a>
      </div>
    </div>
  );
};

export default App;
