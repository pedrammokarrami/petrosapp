// Common types shared across services

export enum App {
  AIGAMERIA = 'aigameria',
  DRVETIFY = 'drvetify',
  ADVENTUREASE = 'adventurease',
}

export enum Bot {
  BOT1 = 'bot1',
  BOT2 = 'bot2',
  BOT3 = 'bot3',
  BOT4 = 'bot4',
}

export enum Segment {
  SEG1 = 'seg1',
  SEG2 = 'seg2',
  SEG3 = 'seg3',
  SEG4 = 'seg4',
}

export interface AnalysisSegment {
  id: string;
  app: App;
  userId: string;
  bot: Bot;
  segment: Segment;
  score: number;
  updatedAt: Date;
}

export interface AnalysisSummary {
  userId: string;
  app: App;
  segments: AnalysisSegment[];
  overallScore: number;
  lastUpdated: Date;
}

export interface ProgressEvent {
  userId: string;
  app: App;
  progress: number; // 0-100
  currentSegment: Segment;
  message: string;
}

export interface SwitchResult {
  success: boolean;
  message: string;
  newBot: Bot;
}

export interface AnalysisInput {
  app: App;
  userId: string;
  data: Record<string, any>;
}

export interface AnalysisResult {
  success: boolean;
  message: string;
  analysisId: string;
}

// Event types
export interface AIAnalysisUpdatedEvent {
  userId: string;
  app: App;
  bot: Bot;
  segment: Segment;
  score: number;
  timestamp: Date;
}

export interface UserCreatedEvent {
  userId: string;
  email: string;
  username: string;
  timestamp: Date;
}

export interface WalletTransactionCreatedEvent {
  userId: string;
  transactionId: string;
  amount: number;
  type: 'credit' | 'debit';
  description: string;
  timestamp: Date;
}

export interface MediaUploadedEvent {
  userId: string;
  mediaId: string;
  filename: string;
  size: number;
  mimeType: string;
  timestamp: Date;
}

export interface NotificationSendEvent {
  userId: string;
  type: 'email' | 'push' | 'sms';
  title: string;
  message: string;
  data?: Record<string, any>;
  timestamp: Date;
}

// Service-specific profile types
export interface AigameriaProfile {
  userId: string;
  mmr: number;
  playstyle: string;
  createdAt: Date;
}

export interface DrvetifyProfile {
  userId: string;
  petCount: number;
  routine: Record<string, any>;
  createdAt: Date;
}

export interface AdventureaseProfile {
  userId: string;
  terrainPrefs: string[];
  lastTripAt: Date | null;
  createdAt: Date;
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  code?: string;
}

export interface PaginatedResponse<T = any> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Database entity types
export interface UserEntity {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AigameriaProfileEntity {
  id: string;
  userId: string;
  mmr: number;
  playstyle: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DrvetifyProfileEntity {
  id: string;
  userId: string;
  petCount: number;
  routine: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface AdventureaseProfileEntity {
  id: string;
  userId: string;
  terrainPrefs: string[];
  lastTripAt: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface AIAnalysisSegmentEntity {
  id: string;
  app: App;
  userId: string;
  bot: Bot;
  segment: Segment;
  score: number;
  createdAt: Date;
  updatedAt: Date;
}
