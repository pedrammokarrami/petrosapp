import { z } from 'zod';

// Base event schema
export const BaseEventSchema = z.object({
  eventId: z.string().uuid(),
  eventType: z.string(),
  timestamp: z.date(),
  version: z.string().default('1.0'),
  source: z.string(),
});

// AI Analysis Updated Event
export const AIAnalysisUpdatedEventSchema = BaseEventSchema.extend({
  eventType: z.literal('ai.analysis.updated'),
  data: z.object({
    userId: z.string().uuid(),
    app: z.enum(['aigameria', 'drvetify', 'adventurease']),
    bot: z.enum(['bot1', 'bot2', 'bot3', 'bot4']),
    segment: z.enum(['seg1', 'seg2', 'seg3', 'seg4']),
    score: z.number().min(0).max(100),
    previousScore: z.number().min(0).max(100).optional(),
  }),
});

// User Created Event
export const UserCreatedEventSchema = BaseEventSchema.extend({
  eventType: z.literal('user.created'),
  data: z.object({
    userId: z.string().uuid(),
    email: z.string().email(),
    username: z.string().min(1).max(100),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
  }),
});

// Wallet Transaction Created Event
export const WalletTransactionCreatedEventSchema = BaseEventSchema.extend({
  eventType: z.literal('wallet.tx.created'),
  data: z.object({
    userId: z.string().uuid(),
    transactionId: z.string().uuid(),
    amount: z.number().positive(),
    type: z.enum(['credit', 'debit']),
    description: z.string().min(1).max(255),
    balance: z.number().min(0),
    metadata: z.record(z.any()).optional(),
  }),
});

// Media Uploaded Event
export const MediaUploadedEventSchema = BaseEventSchema.extend({
  eventType: z.literal('media.uploaded'),
  data: z.object({
    userId: z.string().uuid(),
    mediaId: z.string().uuid(),
    filename: z.string().min(1),
    originalFilename: z.string().min(1),
    size: z.number().positive(),
    mimeType: z.string().min(1),
    bucket: z.string().min(1),
    key: z.string().min(1),
    metadata: z.record(z.any()).optional(),
  }),
});

// Notification Send Event
export const NotificationSendEventSchema = BaseEventSchema.extend({
  eventType: z.literal('notification.send'),
  data: z.object({
    userId: z.string().uuid(),
    type: z.enum(['email', 'push', 'sms', 'in_app']),
    title: z.string().min(1).max(255),
    message: z.string().min(1).max(1000),
    priority: z.enum(['low', 'normal', 'high', 'urgent']).default('normal'),
    scheduledAt: z.date().optional(),
    data: z.record(z.any()).optional(),
  }),
});

// Union of all event schemas
export const EventSchema = z.discriminatedUnion('eventType', [
  AIAnalysisUpdatedEventSchema,
  UserCreatedEventSchema,
  WalletTransactionCreatedEventSchema,
  MediaUploadedEventSchema,
  NotificationSendEventSchema,
]);

// Type exports
export type BaseEvent = z.infer<typeof BaseEventSchema>;
export type AIAnalysisUpdatedEvent = z.infer<typeof AIAnalysisUpdatedEventSchema>;
export type UserCreatedEvent = z.infer<typeof UserCreatedEventSchema>;
export type WalletTransactionCreatedEvent = z.infer<typeof WalletTransactionCreatedEventSchema>;
export type MediaUploadedEvent = z.infer<typeof MediaUploadedEventSchema>;
export type NotificationSendEvent = z.infer<typeof NotificationSendEventSchema>;
export type Event = z.infer<typeof EventSchema>;

// Event type names
export const EVENT_TYPES = {
  AI_ANALYSIS_UPDATED: 'ai.analysis.updated',
  USER_CREATED: 'user.created',
  WALLET_TX_CREATED: 'wallet.tx.created',
  MEDIA_UPLOADED: 'media.uploaded',
  NOTIFICATION_SEND: 'notification.send',
} as const;

export type EventType = typeof EVENT_TYPES[keyof typeof EVENT_TYPES];
