import { Resolver, Query, Mutation, Args, Context, Subscription } from '@nestjs/graphql';
import { PubSub } from 'graphql-subscriptions';
import { AnalysisService } from './analysis.service';
import { AnalysisSegment } from './analysis.entity';
import { AddAnalysisInput, SwitchBotInput } from './analysis.input';
import { AnalysisResult, SwitchResult } from './analysis.result';

const pubSub = new PubSub();

@Resolver(() => AnalysisSegment)
export class AnalysisResolver {
  constructor(private readonly analysisService: AnalysisService) {}

  @Query(() => [AnalysisSegment])
  async analysisSegments(
    @Args('userId') userId: string,
    @Context() context: any,
  ): Promise<AnalysisSegment[]> {
    // In production, verify user can access this data
    return this.analysisService.findByUserId(userId);
  }

  @Mutation(() => AnalysisResult)
  async addAnalysis(
    @Args('input') input: AddAnalysisInput,
    @Context() context: any,
  ): Promise<AnalysisResult> {
    const userId = context.userId;
    if (!userId) {
      throw new Error('User not authenticated');
    }

    const result = await this.analysisService.addAnalysis(userId, input);
    
    // Publish event for analytics collector
    await this.analysisService.publishAnalysisUpdated(userId, input.app, input.bot, input.segment, input.score);
    
    return result;
  }

  @Mutation(() => SwitchResult)
  async switchBot(
    @Args('input') input: SwitchBotInput,
    @Context() context: any,
  ): Promise<SwitchResult> {
    const userId = context.userId;
    if (!userId) {
      throw new Error('User not authenticated');
    }

    return this.analysisService.switchBot(userId, input);
  }

  @Subscription(() => String, {
    filter: (payload, variables) => {
      return payload.analysisProgress.userId === variables.userId && 
             payload.analysisProgress.app === variables.app;
    },
  })
  analysisProgress(
    @Args('userId') userId: string,
    @Args('app') app: string,
  ) {
    return pubSub.asyncIterator('analysisProgress');
  }
}
