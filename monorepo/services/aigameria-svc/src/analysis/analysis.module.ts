import { Module } from '@nestjs/common';
import { AnalysisResolver } from './analysis.resolver';
import { AnalysisService } from './analysis.service';

@Module({
  providers: [AnalysisResolver, AnalysisService],
})
export class AnalysisModule {}
