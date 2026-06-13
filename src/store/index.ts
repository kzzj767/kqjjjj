import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Progress, UserState } from '@/types';

interface UserStore extends UserState {
  login: (username: string, email: string) => void;
  logout: () => void;
  updateProgress: (projectId: number, completed: boolean) => void;
  toggleTheme: () => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: null,
      progress: [],
      theme: 'light',

      login: (username, email) => {
        const newUser: User = {
          id: Date.now().toString(),
          username,
          email,
          createdAt: new Date().toISOString()
        };
        set({ user: newUser });
      },

      logout: () => {
        set({ user: null });
      },

      updateProgress: (projectId, completed) => {
        const { progress } = get();
        const existingIndex = progress.findIndex(p => p.projectId === projectId);
        
        if (existingIndex >= 0) {
          const newProgress = [...progress];
          newProgress[existingIndex] = {
            ...newProgress[existingIndex],
            completed,
            attempts: newProgress[existingIndex].attempts + 1,
            ...(completed ? { completedAt: new Date().toISOString() } : {})
          };
          set({ progress: newProgress });
        } else {
          const newProgress: Progress = {
            projectId,
            completed,
            attempts: 1,
            ...(completed ? { completedAt: new Date().toISOString() } : {})
          };
          set({ progress: [...progress, newProgress] });
        }
      },

      toggleTheme: () => {
        const { theme } = get();
        set({ theme: theme === 'dark' ? 'light' : 'dark' });
      }
    }),
    {
      name: 'data-learning-storage'
    }
  )
);
