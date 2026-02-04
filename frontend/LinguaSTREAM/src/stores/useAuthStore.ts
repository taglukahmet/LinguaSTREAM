import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { type AuthUser } from '../utils/types';

type AuthState = {
  user: AuthUser | null;
  accessToken: string | null;
  login: (userData: AuthUser, access: string, refresh: string) => void;
  logout: () => void;
  setTokens: (access: string) => void;
  isAuthenticated: () => boolean;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,

      login: (userData, access, refresh) => {
        set({ user: userData, accessToken: access });
        localStorage.setItem('refreshToken', refresh);
      },

      logout: () => {
        localStorage.removeItem('refreshToken');
        set({ user: null, accessToken: null });
        // You might also want to clear the TanStack Query cache here
        // queryClient.clear();
      },

      // Used by the refresh interceptor
      setTokens: (access) => {
        set({ accessToken: access });
      },

      // --- Helper Functions ---
      isAuthenticated: () => !!get().accessToken,

    }),
    {
      name: 'auth-storage', // localStorage key
      // Only persist these fields
      partialize: (state) => ({ 
        user: state.user, 
        accessToken: state.accessToken 
      }),
    }
  )
);