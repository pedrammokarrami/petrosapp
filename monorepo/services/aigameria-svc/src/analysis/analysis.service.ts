import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { KafkaProducer, TOPICS } from '@petrosapp/common';
import { AddAnalysisInput, SwitchBotInput } from './analysis.input';
import { AnalysisResult, SwitchResult } from './analysis.result';
import { AnalysisSegment } from './analysis.entity';
import { App, Bot, Segment } from '@petrosapp/common';

@Injectable()
export class AnalysisService {
  private kafkaProducer: KafkaProducer;

  constructor(private readonly db: DatabaseService) {
    this.kafkaProducer = new KafkaProducer();
  }

  async findByUserId(userId: string): Promise<AnalysisSegment[]> {
    const segments = await this.db.aIAnalysisSegment.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
    });

    return segments.map(segment => ({
      id: segment.id,
      app: segment.app as App,
      userId: segment.userId,
      bot: segment.bot as Bot,
      segment: segment.segment as Segment,
      score: segment.score,
      createdAt: segment.createdAt,
      updatedAt: segment.updatedAt,
    }));
  }

  async addAnalysis(userId: string, input: AddAnalysisInput): Promise<AnalysisResult> {
    try {
      const existing = await this.db.aIAnalysisSegment.findUnique({
        where: {
          userId_app_bot_segment: {
            userId,
            app: input.app,
            bot: input.bot,
            segment: input.segment,
          },
        },
      });

      let segment;
      if (existing) {
        segment = await this.db.aIAnalysisSegment.update({
          where: { id: existing.id },
          data: {
            score: input.score,
            updatedAt: new Date(),
          },
        });
      } else {
        segment = await this.db.aIAnalysisSegment.create({
          data: {
            userId,
            app: input.app,
            bot: input.bot,
            segment: input.segment,
            score: input.score,
          },
        });
      }

      return {
        success: true,
        message: 'Analysis added successfully',
        analysisId: segment.id,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to add analysis',
        analysisId: null,
      };
    }
  }

  async switchBot(userId: string, input: SwitchBotInput): Promise<SwitchResult> {
    try {
      // In a real implementation, this would switch the active bot for the user
      // For now, we'll just return a success response
      return {
        success: true,
        message: `Switched to ${input.bot} for ${input.app}`,
        newBot: input.bot,
      };
    } catch (error) {
      return {
        success: false,
        message: 'Failed to switch bot',
        newBot: input.bot,
      };
    }
  }

  async publishAnalysisUpdated(
    userId: string,
    app: App,
    bot: Bot,
    segment: Segment,
    score: number,
  ): Promise<void> {
    try {
      await this.kafkaProducer.connect();
      
      const event = {
        eventId: this.generateEventId(),
        eventType: TOPICS.AI_ANALYSIS_UPDATED,
        timestamp: new Date(),
        version: '1.0',
        source: 'aigameria-svc',
        data: {
          userId,
          app,
          bot,
          segment,
          score,
        },
      };

      await this.kafkaProducer.publish(TOPICS.AI_ANALYSIS_UPDATED, event, userId);
      await this.kafkaProducer.disconnect();
    } catch (error) {
      console.error('Failed to publish analysis updated event:', error);
    }
  }

  private generateEventId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }
}
