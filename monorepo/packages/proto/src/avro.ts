import * as avro from 'avsc';

// Avro schemas for Kafka message serialization
export const AIAnalysisUpdatedAvroSchema = {
  type: 'record',
  name: 'AIAnalysisUpdated',
  namespace: 'com.petrosapp.events',
  fields: [
    { name: 'eventId', type: 'string' },
    { name: 'eventType', type: 'string' },
    { name: 'timestamp', type: 'long', logicalType: 'timestamp-millis' },
    { name: 'version', type: 'string', default: '1.0' },
    { name: 'source', type: 'string' },
    {
      name: 'data',
      type: {
        type: 'record',
        name: 'AIAnalysisUpdatedData',
        fields: [
          { name: 'userId', type: 'string' },
          { name: 'app', type: { type: 'enum', name: 'App', symbols: ['aigameria', 'drvetify', 'adventurease'] } },
          { name: 'bot', type: { type: 'enum', name: 'Bot', symbols: ['bot1', 'bot2', 'bot3', 'bot4'] } },
          { name: 'segment', type: { type: 'enum', name: 'Segment', symbols: ['seg1', 'seg2', 'seg3', 'seg4'] } },
          { name: 'score', type: 'float' },
          { name: 'previousScore', type: ['null', 'float'], default: null },
        ],
      },
    },
  ],
};

export const UserCreatedAvroSchema = {
  type: 'record',
  name: 'UserCreated',
  namespace: 'com.petrosapp.events',
  fields: [
    { name: 'eventId', type: 'string' },
    { name: 'eventType', type: 'string' },
    { name: 'timestamp', type: 'long', logicalType: 'timestamp-millis' },
    { name: 'version', type: 'string', default: '1.0' },
    { name: 'source', type: 'string' },
    {
      name: 'data',
      type: {
        type: 'record',
        name: 'UserCreatedData',
        fields: [
          { name: 'userId', type: 'string' },
          { name: 'email', type: 'string' },
          { name: 'username', type: 'string' },
          { name: 'firstName', type: ['null', 'string'], default: null },
          { name: 'lastName', type: ['null', 'string'], default: null },
        ],
      },
    },
  ],
};

export const WalletTransactionCreatedAvroSchema = {
  type: 'record',
  name: 'WalletTransactionCreated',
  namespace: 'com.petrosapp.events',
  fields: [
    { name: 'eventId', type: 'string' },
    { name: 'eventType', type: 'string' },
    { name: 'timestamp', type: 'long', logicalType: 'timestamp-millis' },
    { name: 'version', type: 'string', default: '1.0' },
    { name: 'source', type: 'string' },
    {
      name: 'data',
      type: {
        type: 'record',
        name: 'WalletTransactionCreatedData',
        fields: [
          { name: 'userId', type: 'string' },
          { name: 'transactionId', type: 'string' },
          { name: 'amount', type: 'double' },
          { name: 'type', type: { type: 'enum', name: 'TransactionType', symbols: ['credit', 'debit'] } },
          { name: 'description', type: 'string' },
          { name: 'balance', type: 'double' },
          { name: 'metadata', type: ['null', { type: 'map', values: 'string' }], default: null },
        ],
      },
    },
  ],
};

export const MediaUploadedAvroSchema = {
  type: 'record',
  name: 'MediaUploaded',
  namespace: 'com.petrosapp.events',
  fields: [
    { name: 'eventId', type: 'string' },
    { name: 'eventType', type: 'string' },
    { name: 'timestamp', type: 'long', logicalType: 'timestamp-millis' },
    { name: 'version', type: 'string', default: '1.0' },
    { name: 'source', type: 'string' },
    {
      name: 'data',
      type: {
        type: 'record',
        name: 'MediaUploadedData',
        fields: [
          { name: 'userId', type: 'string' },
          { name: 'mediaId', type: 'string' },
          { name: 'filename', type: 'string' },
          { name: 'originalFilename', type: 'string' },
          { name: 'size', type: 'long' },
          { name: 'mimeType', type: 'string' },
          { name: 'bucket', type: 'string' },
          { name: 'key', type: 'string' },
          { name: 'metadata', type: ['null', { type: 'map', values: 'string' }], default: null },
        ],
      },
    },
  ],
};

export const NotificationSendAvroSchema = {
  type: 'record',
  name: 'NotificationSend',
  namespace: 'com.petrosapp.events',
  fields: [
    { name: 'eventId', type: 'string' },
    { name: 'eventType', type: 'string' },
    { name: 'timestamp', type: 'long', logicalType: 'timestamp-millis' },
    { name: 'version', type: 'string', default: '1.0' },
    { name: 'source', type: 'string' },
    {
      name: 'data',
      type: {
        type: 'record',
        name: 'NotificationSendData',
        fields: [
          { name: 'userId', type: 'string' },
          { name: 'type', type: { type: 'enum', name: 'NotificationType', symbols: ['email', 'push', 'sms', 'in_app'] } },
          { name: 'title', type: 'string' },
          { name: 'message', type: 'string' },
          { name: 'priority', type: { type: 'enum', name: 'Priority', symbols: ['low', 'normal', 'high', 'urgent'] }, default: 'normal' },
          { name: 'scheduledAt', type: ['null', 'long'], logicalType: 'timestamp-millis', default: null },
          { name: 'data', type: ['null', { type: 'map', values: 'string' }], default: null },
        ],
      },
    },
  ],
};

// Schema registry
export const SCHEMAS = {
  'ai.analysis.updated': AIAnalysisUpdatedAvroSchema,
  'user.created': UserCreatedAvroSchema,
  'wallet.tx.created': WalletTransactionCreatedAvroSchema,
  'media.uploaded': MediaUploadedAvroSchema,
  'notification.send': NotificationSendAvroSchema,
} as const;

export function getAvroType(eventType: string): avro.Type | null {
  const schema = SCHEMAS[eventType as keyof typeof SCHEMAS];
  if (!schema) return null;
  
  try {
    return avro.Type.forSchema(schema);
  } catch (error) {
    console.error(`Failed to create Avro type for ${eventType}:`, error);
    return null;
  }
}

export function serializeEvent(event: any): Buffer | null {
  const type = getAvroType(event.eventType);
  if (!type) return null;
  
  try {
    return type.toBuffer(event);
  } catch (error) {
    console.error('Failed to serialize event:', error);
    return null;
  }
}

export function deserializeEvent(buffer: Buffer, eventType: string): any | null {
  const type = getAvroType(eventType);
  if (!type) return null;
  
  try {
    return type.fromBuffer(buffer);
  } catch (error) {
    console.error('Failed to deserialize event:', error);
    return null;
  }
}
