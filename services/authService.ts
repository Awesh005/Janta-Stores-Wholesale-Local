
export interface AuthResponse {
  _id: string;
  name: string;
  email: string;
  role: string;
  token: string;
}

export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    // Simulation for Environment
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (password === 'admin123') {
          const mockUser = {
            _id: '1',
            name: 'Store Owner',
            email: 'admin@jantastores.com',
            role: 'admin',
            token: 'mock_jwt_token_12345'
          };
          localStorage.setItem('user', JSON.stringify(mockUser));
          resolve(mockUser);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1000);
    });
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
