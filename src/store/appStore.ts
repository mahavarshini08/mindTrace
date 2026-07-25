import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { GoalItem, ThemeMode } from '../types';

const storageAdapter = {
  getItem: (name: string) => {
    const value = globalThis.__MINDTRACE_STORAGE__?.[name];
    return value ?? null;
  },
  setItem: (name: string, value: string) => {
    globalThis.__MINDTRACE_STORAGE__ = {...(globalThis.__MINDTRACE_STORAGE__ || {}), [name]: value};
  },
  removeItem: (name: string) => {
    delete globalThis.__MINDTRACE_STORAGE__?.[name];
  },
};

// TODO: Replace this mock storage adapter with MMKV or AsyncStorage when the app is wired to a real persistence layer.
declare global {
  var __MINDTRACE_STORAGE__: Record<string, string> | undefined;
}

const initialGoals: GoalItem[] = [
  {id: 'study', title: 'Study', target: 240, unit: 'min', actual: 180, color: '#6C63FF'},
  {id: 'entertainment', title: 'Entertainment', target: 60, unit: 'min', actual: 42, color: '#22C55E'},
  {id: 'instagram', title: 'Instagram', target: 30, unit: 'min', actual: 24, color: '#FB923C'},
];

interface AppState {
  theme: ThemeMode;
  goals: GoalItem[];
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setGoals: (goals: GoalItem[]) => void;
  updateGoal: (id: string, changes: Partial<GoalItem>) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      goals: initialGoals,
      setTheme: theme => set({theme}),
      toggleTheme: () => set({theme: get().theme === 'dark' ? 'light' : 'dark'}),
      setGoals: goals => set({goals}),
      updateGoal: (id, changes) => {
        const nextGoals = get().goals.map(goal => (goal.id === id ? {...goal, ...changes} : goal));
        set({goals: nextGoals});
      },
    }),
    {
      name: 'mindtrace-store',
      storage: createJSONStorage(() => storageAdapter),
    },
  ),
);
