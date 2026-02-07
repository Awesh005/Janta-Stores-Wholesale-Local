
import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types';
import { apiService } from '../services/apiService';

export const useProducts = (category: string = 'All', search: string = '') => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Wrap fetchProducts in useCallback so it can be returned as a stable 'refresh' function
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiService.getProducts(category, search);
      setProducts(data);
      setError(null);
    } catch (err) {
      setError('Failed to load catalog');
    } finally {
      setLoading(false);
    }
  }, [category, search]);

  useEffect(() => {
    // Implement debouncing for search/category changes
    const timeout = setTimeout(fetchProducts, 300);
    return () => clearTimeout(timeout);
  }, [fetchProducts]);

  return { products, loading, error, refresh: fetchProducts };
};
