import { Kafka, Producer, Consumer, KafkaConfig } from 'kafkajs';
import { logger } from './logger';
import { env } from './env';

const kafkaConfig: KafkaConfig = {
  clientId: env.KAFKA_CLIENT_ID,
  brokers: env.KAFKA_BROKERS.split(','),
  retry: {
    initialRetryTime: 100,
    retries: 8,
  },
  requestTimeout: 30000,
  connectionTimeout: 3000,
};

export const kafka = new Kafka(kafkaConfig);

export class KafkaProducer {
  private producer: Producer;

  constructor() {
    this.producer = kafka.producer({
      maxInFlightRequests: 1,
      idempotent: true,
      transactionTimeout: 30000,
    });
  }

  async connect(): Promise<void> {
    try {
      await this.producer.connect();
      logger.info('Kafka producer connected');
    } catch (error) {
      logger.error({ error }, 'Failed to connect Kafka producer');
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.producer.disconnect();
      logger.info('Kafka producer disconnected');
    } catch (error) {
      logger.error({ error }, 'Failed to disconnect Kafka producer');
    }
  }

  async publish(topic: string, message: any, key?: string): Promise<void> {
    try {
      await this.producer.send({
        topic,
        messages: [
          {
            key,
            value: JSON.stringify(message),
            timestamp: Date.now().toString(),
          },
        ],
      });
      logger.debug({ topic, key }, 'Message published to Kafka');
    } catch (error) {
      logger.error({ error, topic, key }, 'Failed to publish message to Kafka');
      throw error;
    }
  }
}

export class KafkaConsumer {
  private consumer: Consumer;

  constructor(groupId: string, topics: string[]) {
    this.consumer = kafka.consumer({ groupId });
    this.topics = topics;
  }

  private topics: string[];

  async connect(): Promise<void> {
    try {
      await this.consumer.connect();
      await this.consumer.subscribe({ topics: this.topics });
      logger.info({ topics: this.topics }, 'Kafka consumer connected and subscribed');
    } catch (error) {
      logger.error({ error }, 'Failed to connect Kafka consumer');
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.consumer.disconnect();
      logger.info('Kafka consumer disconnected');
    } catch (error) {
      logger.error({ error }, 'Failed to disconnect Kafka consumer');
    }
  }

  async run(messageHandler: (topic: string, message: any) => Promise<void>): Promise<void> {
    try {
      await this.consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
          try {
            const value = message.value?.toString();
            if (!value) {
              logger.warn({ topic, partition }, 'Received empty message');
              return;
            }

            const parsedMessage = JSON.parse(value);
            await messageHandler(topic, parsedMessage);
          } catch (error) {
            logger.error({ error, topic, partition }, 'Failed to process message');
          }
        },
      });
    } catch (error) {
      logger.error({ error }, 'Failed to run Kafka consumer');
      throw error;
    }
  }
}

// Topic names as constants
export const TOPICS = {
  AI_ANALYSIS_UPDATED: 'ai.analysis.updated',
  USER_CREATED: 'user.created',
  WALLET_TX_CREATED: 'wallet.tx.created',
  MEDIA_UPLOADED: 'media.uploaded',
  NOTIFICATION_SEND: 'notification.send',
} as const;

export type TopicName = typeof TOPICS[keyof typeof TOPICS];
