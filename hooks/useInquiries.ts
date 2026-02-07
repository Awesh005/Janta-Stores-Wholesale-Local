
import { useState, useEffect } from 'react';
import { Inquiry } from '../types';

export const useInquiries = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInquiries = async () => {
    try {
      // In a real app, this would be: await fetch('/api/inquiries')
      // For the demo environment, we use localStorage as the primary persistence layer
      const saved = JSON.parse(localStorage.getItem('inquiries') || '[]');
      setInquiries(saved);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch inquiries');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  return { inquiries, loading, error, refresh: fetchInquiries };
};
