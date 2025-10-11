/**
 * Event bus for component communication
 */

import mitt from 'mitt';

export interface AnalysisAnsweredEvent {
  botId: string;
  deltaPercent: number;
}

type Events = {
  'analysis:answered': AnalysisAnsweredEvent;
};

export const eventBus = mitt<Events>();

