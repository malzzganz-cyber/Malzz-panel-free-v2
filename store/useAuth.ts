import { create } from 'zustand';
import { User } from 'firebase/auth';
import { UserData } from '../lib/firebase';

interface AuthState {
  user: User | null;
  userData: UserData | null;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setUserData: (data: UserData | null) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  userData: null,
  isLoading: true,
  setUser: (user) => set({ user }),
  setUserData: (userData) => set({ userData }),
  setLoading: (isLoading) => set({ isLoading }),
}));
