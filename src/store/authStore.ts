
import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: localStorage.getItem('authToken') !== null,

  login: (username, password) => {
    if (!username.trim() || !password.trim()) {
      return false;
    }

    localStorage.setItem('authToken', 'demo-auth-token');

    set({ isAuthenticated: true });

    return true;
  },

  logout: () => {
    localStorage.removeItem('authToken');

    set({ isAuthenticated: false });
  },
}));
