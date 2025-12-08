export * from './database';

export interface TranscriptWord {
  word: string;
  start: number;
  end: number;
  confidence: number;
}

export interface TranscriptSegment {
  text: string;
  start: number;
  end: number;
  words: TranscriptWord[];
}

export interface ViralMoment {
  startTime: number;
  endTime: number;
  score: number;
  reason: string;
  keywords: string[];
  transcript: TranscriptSegment[];
  loudnessScore: number;
  sentimentScore: number;
  laughterScore: number;
  keywordScore: number;
}

export interface CaptionStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  color: string;
  backgroundColor: string;
  position: 'top' | 'center' | 'bottom';
  animation: 'none' | 'bounce' | 'fade' | 'typewriter';
  showEmoji: boolean;
  emojiPosition: 'inline' | 'above' | 'below';
}

export interface ClipTemplate {
  id: string;
  name: string;
  captionStyle: CaptionStyle;
  showWaveform: boolean;
  waveformColor: string;
  backgroundColor: string;
  aspectRatio: '9:16' | '16:9' | '1:1';
}

export interface ProcessingProgress {
  stage: 'downloading' | 'transcribing' | 'analyzing' | 'rendering';
  progress: number;
  message: string;
}

export interface SocialPlatform {
  id: 'tiktok' | 'youtube' | 'instagram' | 'twitter';
  name: string;
  icon: string;
  connected: boolean;
  accountName?: string;
}

export interface UploadResult {
  platform: string;
  success: boolean;
  url?: string;
  error?: string;
}

export type SubscriptionTier = 'free' | 'starter' | 'pro';

export interface PricingPlan {
  id: SubscriptionTier;
  name: string;
  price: number;
  priceId: string;
  features: string[];
  clipsPerMonth: number;
  maxDuration: number;
  socialPlatforms: number;
}
