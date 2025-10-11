import { Injectable } from '@nestjs/common';
import { RateLimiter } from '@petrosapp/common';

@Injectable()
export class RateLimitService {
  private rateLimiter = new RateLimiter();

  async checkRateLimit(identifier: string, limit: number = 60, windowSeconds: number = 60): Promise<boolean> {
    return this.rateLimiter.isAllowed(identifier, limit, windowSeconds);
  }

  async getRemainingRequests(identifier: string, limit: number = 60): Promise<number> {
    return this.rateLimiter.getRemaining(identifier, limit);
  }
}
