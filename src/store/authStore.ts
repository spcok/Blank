import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { type Session, type User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

interface AuthState {
  session: Session | null;
  user: User | null;
  isInitialized: boolean;
  isOnline: boolean;
  syncState: 'IDLE' | 'SYNCING' | 'ERROR' | 'PAUSED';
  
  setSession: (session: Session | null) => void;
  setNetworkStatus: (isOnline: boolean) => void;
  setSyncState: (state: 'IDLE' | 'SYNCING' | 'ERROR' | 'PAUSED') => void;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      session: null,
      user: null,
      isInitialized: false,
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      syncState: 'IDLE',

      setSession: (session) => set({ 
        session, 
        user: session?.user ?? null,
        isInitialized: true 
      }),

      setNetworkStatus: (isOnline) => set((state) => ({ 
        isOnline, 
        syncState: isOnline ? (state.syncState === 'PAUSED' ? 'IDLE' : state.syncState) : 'PAUSED' 
      })),
      
      setSyncState: (syncState) => set({ syncState }),

      logout: async () => {
        await supabase.auth.signOut();
        set({ session: null, user: null, syncState: 'IDLE' });
      },
    }),
    {
      name: 'koa-auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        session: state.session,
        user: state.user,
      }),
    }
  )
);

supabase.auth.onAuthStateChange((_event, session) => {
  useAuthStore.getState().setSession(session);
});

if (typeof window !== 'undefined') {
  window.addEventListener('online', () => useAuthStore.getState().setNetworkStatus(true));
  window.addEventListener('offline', () => useAuthStore.getState().setNetworkStatus(false));
}