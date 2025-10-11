/**
 * Theme definitions for pet care apps
 */

export type AppId = 'aigameria' | 'drvetify' | 'adventurease';

export interface Theme {
  id: AppId;
  colors: {
    bg: string;
    primary: string;
    glow: string;
    text: string;
    subtext: string;
  };
}

export const THEMES: Record<AppId, Theme> = {
  aigameria: {
    id: 'aigameria',
    colors: {
      bg: '#0A0F1C',
      primary: '#7C5CFF',
      glow: '#00FFD1',
      text: '#EAF2FF',
      subtext: '#9BB0C8',
    },
  },
  drvetify: {
    id: 'drvetify',
    colors: {
      bg: '#07140F',
      primary: '#32C28A',
      glow: '#FFD166',
      text: '#E9FFE8',
      subtext: '#A6D7BE',
    },
  },
  adventurease: {
    id: 'adventurease',
    colors: {
      bg: '#081018',
      primary: '#1EA7FF',
      glow: '#FFC857',
      text: '#EAF7FF',
      subtext: '#A6CDE8',
    },
  },
};
