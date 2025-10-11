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
    cardBg: string;
    border: string;
    textSecondary: string;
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
      cardBg: '#1A1F3C',
      border: '#2A3F5C',
      textSecondary: '#7A90B0',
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
      cardBg: '#1A2F2A',
      border: '#2A4F3A',
      textSecondary: '#7AC7A8',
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
      cardBg: '#1A2838',
      border: '#2A4858',
      textSecondary: '#7ABDE8',
    },
  },
};
