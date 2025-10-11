// Bot data configurations
export type AppId = 'aigameria' | 'drvetify' | 'adventurease';

export interface BotData {
  id: string;
  name: string;
  description: string;
}

export const BOTS_DATA: Record<AppId, BotData[]> = {
  aigameria: [
    { id: 'nova', name: 'Nova', description: 'Gaming assistant' },
    { id: 'pixel', name: 'Pixel', description: 'Strategy guide' },
    { id: 'arcane', name: 'Arcane', description: 'Tournament advisor' },
    { id: 'nexus', name: 'Nexus', description: 'Team coordinator' },
  ],
  drvetify: [
    { id: 'medi', name: 'Medi', description: 'Pet health assistant' },
    { id: 'care', name: 'Care', description: 'Appointment scheduler' },
    { id: 'track', name: 'Track', description: 'Vaccine tracker' },
    { id: 'guard', name: 'Guard', description: 'Lost pet finder' },
  ],
  adventurease: [
    { id: 'scout', name: 'Scout', description: 'Trail finder' },
    { id: 'guide', name: 'Guide', description: 'Hiking assistant' },
    { id: 'weather', name: 'Weather', description: 'Forecast expert' },
    { id: 'safety', name: 'Safety', description: 'Emergency helper' },
  ],
};

