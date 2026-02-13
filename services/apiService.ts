
import { Inquiry, Product } from '../types';
import { authService } from './authService';
import { BUSINESS_INFO, INITIAL_PRODUCTS, API_BASE_URL } from "../constants";

const getHeaders = () => {
  const user = authService.getCurrentUser();
  return {
    'Content-Type': 'application/json',
    ...(user?.token ? { 'Authorization': `Bearer ${user.token}` } : {})
  };
};

export const apiService = {
  // Business Settings
  async getBusinessInfo() {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`);
      if (res.ok) {
        const data = await res.json();
        return data.data;
      }
    } catch (error) {
      console.warn('Backend unreachable, using local constants for business info');
    }

    // Fallback to constants if API fails or is not reachable
    const { BUSINESS_INFO } = await import('../constants');
    return BUSINESS_INFO;
  },

  async updateBusinessInfo(data: any) {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (error) {
      throw new Error('Connection failed. Please ensure the local server is running.');
    }
  },

  async changePassword(current: string, next: string) {
    const res = await fetch(`${API_BASE_URL}/auth/change-password`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ current, next })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to change password');
    return data;
  },

  // Inquiries
  async submitInquiry(data: Partial<Inquiry>) {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) return await res.json();
    } catch (error) {
      console.warn('Backend offline, saving inquiry to local storage');
    }

    // Offline storage fallback
    const localInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
    const newInq = {
      ...data,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: 'new'
    };
    localStorage.setItem('inquiries', JSON.stringify([newInq, ...localInquiries]));
    return { success: true, data: newInq, offline: true };
  },

  async getInquiries(): Promise<Inquiry[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries`, { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        return data.data || [];
      }
    } catch (error) {
      console.warn('Backend offline, fetching local inquiries');
    }
    return JSON.parse(localStorage.getItem('inquiries') || '[]');
  },

  async updateInquiryStatus(id: string, status: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
        method: 'PATCH',
        headers: getHeaders(),
        body: JSON.stringify({ status })
      });
      return await res.json();
    } catch (error) {
      // Handle local update if offline
      const localInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
      const updated = localInquiries.map((inq: any) => inq.id === id ? { ...inq, status } : inq);
      localStorage.setItem('inquiries', JSON.stringify(updated));
      return { success: true };
    }
  },

  async deleteInquiry(id: string) {
    try {
      const res = await fetch(`${API_BASE_URL}/inquiries/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });
      return await res.json();
    } catch (error) {
      const localInquiries = JSON.parse(localStorage.getItem('inquiries') || '[]');
      localStorage.setItem('inquiries', JSON.stringify(localInquiries.filter((inq: any) => inq.id !== id)));
      return { success: true };
    }
  },

  // Products
  async getProducts(category?: string, search?: string) {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);

      const res = await fetch(`${API_BASE_URL}/products?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        return data.data || [];
      }
    } catch (error) {
      console.warn('Backend offline, using initial product catalog');
    }

    // Fallback to constants
    const { INITIAL_PRODUCTS } = await import('../constants');
    const constants = await import("../constants");

    let filtered = [...INITIAL_PRODUCTS];
    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }
    if (search) {
      const s = search.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(s) || p.description.toLowerCase().includes(s));
    }
    return filtered;
  },

  async createProduct(data: Partial<Product>) {
    const res = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async updateProduct(id: string, data: Partial<Product>) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async deleteProduct(id: string) {
    const res = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return await res.json();
  },

  // Activity Logs
  async getActivityLogs() {
    try {
      const res = await fetch(`${API_BASE_URL}/activity`, { headers: getHeaders() });
      if (res.ok) {
        const data = await res.json();
        return data.data || [];
      }
    } catch (error) {
      return JSON.parse(localStorage.getItem('activity_logs') || '[]');
    }
    return [];
  },

  // Gallery
  async getGallery() {
    try {
      const res = await fetch(`${API_BASE_URL}/gallery`);
      if (res.ok) {
        const data = await res.json();
        return data.data;
      }
    } catch (error) {
      console.warn('Backend offline, using local gallery');
    }
    const { INSPIRATION_GALLERY } = await import('../constants');
    return INSPIRATION_GALLERY;
  },

  async addGalleryItem(data: any) {
    const res = await fetch(`${API_BASE_URL}/gallery`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || 'Failed to add gallery item');
    }
    return await res.json();
  },

  async deleteGalleryItem(id: string) {
    const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return await res.json();
  },

  // Hero Slides
  async getHeroSlides() {
    try {
      const res = await fetch(`${API_BASE_URL}/hero`);
      if (res.ok) {
        const data = await res.json();
        return data.data;
      }
    } catch (error) {
      console.warn('Backend offline, using local hero slides');
    }
    return []; // Return empty or default constant if needed
  },

  async addHeroSlide(data: any) {
    const res = await fetch(`${API_BASE_URL}/hero`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async updateHeroSlide(id: string, data: any) {
    const res = await fetch(`${API_BASE_URL}/hero/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
    return await res.json();
  },

  async deleteHeroSlide(id: string) {
    const res = await fetch(`${API_BASE_URL}/hero/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return await res.json();
  }
};

