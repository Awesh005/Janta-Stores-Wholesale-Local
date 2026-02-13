
export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  role: string;
  token: string;
}

import { API_BASE_URL } from '../constants';

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      const user = data.data;
      localStorage.setItem('user', JSON.stringify(user));
      return user;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  async logout() {
    const user = this.getCurrentUser();
    if (user) {
      // In a real env:
      // await fetch('/api/auth/logout', { 
      //   method: 'POST', 
      //   headers: { 'Authorization': `Bearer ${user.token}` } 
      // });

      // Demo log simulation
      const logs = JSON.parse(localStorage.getItem('activity_logs') || '[]');
      localStorage.setItem('activity_logs', JSON.stringify([
        {
          id: Math.random().toString(36).substr(2, 9),
          action: 'LOGOUT',
          details: 'Admin logged out of the dashboard',
          entityType: 'AUTH',
          userName: user.name,
          timestamp: new Date().toISOString()
        },
        ...logs
      ].slice(0, 50)));
    }
    localStorage.removeItem('user');
  },

  getCurrentUser(): AuthResponse | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
};
