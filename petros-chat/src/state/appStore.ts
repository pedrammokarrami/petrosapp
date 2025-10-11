/**
 * Zustand store for pet care app
 */

import { create } from 'zustand';

export type BotId = 'care' | 'vet' | 'diet' | 'behavior';
export type AppId = 'aigameria' | 'drvetify' | 'adventurease';

export interface Message {
  id: string;
  text: string;
  isUser?: boolean;
  timestamp: number;
  kind?: 'message' | 'toast' | 'analysis';
  role?: 'user' | 'bot';
  sections?: Array<{ title: string; value: string; bullets: string[] }>;
}

export interface LastDialog {
  text?: string;
  imageUri?: string;
  at: number;
}

interface AppState {
  app: AppId;
  setApp: (a: AppId) => void;
  
  activeBot: BotId;
  setActiveBot: (b: BotId) => void;
  
  profilePercent: number;
  setProfilePercent: (n: number) => void;
  
  // Only last dialog for each bot
  lastByBot: Partial<Record<BotId, LastDialog>>;
  setLast: (bot: BotId, d: LastDialog) => void;
  
  deltaToast?: string;
  setToast: (t?: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  app: 'drvetify',
  setApp: (a) => set({ app: a }),
  
  activeBot: 'care',
  setActiveBot: (b) => set({ activeBot: b }),
  
  profilePercent: 0,
  setProfilePercent: (n) => set({ profilePercent: Math.min(100, Math.max(0, n)) }),
  
  lastByBot: {},
  setLast: (bot, d) => set((state) => ({
    lastByBot: { ...state.lastByBot, [bot]: d },
  })),
  
  deltaToast: undefined,
  setToast: (t) => set({ deltaToast: t }),
}));
