import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { logger } from '@petrosapp/common';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {
    try {
      await this.$connect();
      logger.info('Aigameria database connected');
    } catch (error) {
      logger.error({ error }, 'Failed to connect to Aigameria database');
      throw error;
    }
  }

  async onModuleDestroy() {
    try {
      await this.$disconnect();
      logger.info('Aigameria database disconnected');
    } catch (error) {
      logger.error({ error }, 'Failed to disconnect from Aigameria database');
    }
  }
}
