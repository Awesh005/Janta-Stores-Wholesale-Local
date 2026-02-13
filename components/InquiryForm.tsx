
import React, { useState } from 'react';
import { apiService } from '../services/apiService';

interface InquiryFormProps {
  productName?: string;
  onSuccess: () => void;
}

const InquiryForm: React.FC<InquiryFormProps> = ({ productName, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: productName ? `Greetings, I am interested in procuring bulk quantities of ${productName}. Please share your wholesale price list.` : ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await apiService.submitInquiry({
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        productInterest: productName || 'General Wholesale Inquiry'
      });
      setLoading(false);
      onSuccess();
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please call us directly.");
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <label className="block text-[10px] font-black text-maroon uppercase tracking-widest mb-2 ml-2">Proprietor / Contact Name</label>
        <input
          required
          type="text"
          className="w-full px-6 py-4 bg-ivory border border-gold/20 rounded-2xl focus:ring-4 focus:ring-gold/20 focus:border-gold outline-none font-bold text-maroon transition-all text-base"
          placeholder="Enter full name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <label className="block text-[10px] font-black text-maroon uppercase tracking-widest mb-2 ml-2">Business Phone Number</label>
          <input
            required
            type="tel"
            className="w-full px-6 py-4 bg-ivory border border-gold/20 rounded-2xl focus:ring-4 focus:ring-gold/20 focus:border-gold outline-none font-bold text-maroon transition-all text-base"
            placeholder="+91"
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
          />
        </div>
        <div>
          <label className="block text-[10px] font-black text-maroon uppercase tracking-widest mb-2 ml-2">Official Email Address</label>
          <input
            type="email"
            className="w-full px-6 py-4 bg-ivory border border-gold/20 rounded-2xl focus:ring-4 focus:ring-gold/20 focus:border-gold outline-none font-bold text-maroon transition-all text-base"
            placeholder="example@store.com"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-black text-maroon uppercase tracking-widest mb-2 ml-2">Bulk Requirements / Specifications</label>
        <textarea
          required
          rows={5}
          className="w-full px-6 py-4 bg-ivory border border-gold/20 rounded-2xl focus:ring-4 focus:ring-gold/20 focus:border-gold outline-none font-bold text-maroon transition-all resize-none text-base"
          placeholder="Describe your requirements in detail..."
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>
      </div>
      <button
        disabled={loading}
        type="submit"
        className="w-full bg-maroon hover:bg-maroon-dark text-gold font-black py-5 px-10 rounded-2xl transition-all flex items-center justify-center shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
      >
        {loading ? (
          <span className="flex items-center">
            <svg className="animate-spin h-6 w-6 mr-3 text-gold" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            SUBMITTING REQUIREMENT...
          </span>
        ) : (
          'SUBMIT WHOLESALE INQUIRY'
        )}
      </button>
    </form>
  );
};

export default InquiryForm;
