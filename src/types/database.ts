export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          brand_color: string;
          subscription_tier: 'free' | 'starter' | 'pro';
          subscription_status: 'active' | 'cancelled' | 'past_due' | null;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          clips_remaining: number;
          referral_code: string;
          referred_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          brand_color?: string;
          subscription_tier?: 'free' | 'starter' | 'pro';
          subscription_status?: 'active' | 'cancelled' | 'past_due' | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          clips_remaining?: number;
          referral_code?: string;
          referred_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          brand_color?: string;
          subscription_tier?: 'free' | 'starter' | 'pro';
          subscription_status?: 'active' | 'cancelled' | 'past_due' | null;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          clips_remaining?: number;
          referral_code?: string;
          referred_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      episodes: {
        Row: {
          id: string;
          user_id: string;
          title: string;
          description: string | null;
          source_type: 'youtube' | 'upload';
          source_url: string | null;
          youtube_id: string | null;
          thumbnail_url: string | null;
          duration: number | null;
          file_path: string | null;
          transcript: Json | null;
          status: 'pending' | 'processing' | 'transcribing' | 'analyzing' | 'completed' | 'failed';
          error_message: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          title: string;
          description?: string | null;
          source_type: 'youtube' | 'upload';
          source_url?: string | null;
          youtube_id?: string | null;
          thumbnail_url?: string | null;
          duration?: number | null;
          file_path?: string | null;
          transcript?: Json | null;
          status?: 'pending' | 'processing' | 'transcribing' | 'analyzing' | 'completed' | 'failed';
          error_message?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          title?: string;
          description?: string | null;
          source_type?: 'youtube' | 'upload';
          source_url?: string | null;
          youtube_id?: string | null;
          thumbnail_url?: string | null;
          duration?: number | null;
          file_path?: string | null;
          transcript?: Json | null;
          status?: 'pending' | 'processing' | 'transcribing' | 'analyzing' | 'completed' | 'failed';
          error_message?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      clips: {
        Row: {
          id: string;
          episode_id: string;
          user_id: string;
          title: string;
          start_time: number;
          end_time: number;
          duration: number;
          score: number;
          viral_reason: string | null;
          transcript_segment: Json | null;
          video_path: string | null;
          thumbnail_path: string | null;
          caption_style: Json;
          status: 'pending' | 'rendering' | 'completed' | 'failed';
          published_platforms: string[];
          is_public: boolean;
          view_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          episode_id: string;
          user_id: string;
          title: string;
          start_time: number;
          end_time: number;
          duration: number;
          score: number;
          viral_reason?: string | null;
          transcript_segment?: Json | null;
          video_path?: string | null;
          thumbnail_path?: string | null;
          caption_style?: Json;
          status?: 'pending' | 'rendering' | 'completed' | 'failed';
          published_platforms?: string[];
          is_public?: boolean;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          episode_id?: string;
          user_id?: string;
          title?: string;
          start_time?: number;
          end_time?: number;
          duration?: number;
          score?: number;
          viral_reason?: string | null;
          transcript_segment?: Json | null;
          video_path?: string | null;
          thumbnail_path?: string | null;
          caption_style?: Json;
          status?: 'pending' | 'rendering' | 'completed' | 'failed';
          published_platforms?: string[];
          is_public?: boolean;
          view_count?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      social_connections: {
        Row: {
          id: string;
          user_id: string;
          platform: 'tiktok' | 'youtube' | 'instagram' | 'twitter';
          account_name: string | null;
          access_token: string;
          refresh_token: string | null;
          expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          platform: 'tiktok' | 'youtube' | 'instagram' | 'twitter';
          account_name?: string | null;
          access_token: string;
          refresh_token?: string | null;
          expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          platform?: 'tiktok' | 'youtube' | 'instagram' | 'twitter';
          account_name?: string | null;
          access_token?: string;
          refresh_token?: string | null;
          expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      processing_logs: {
        Row: {
          id: string;
          episode_id: string;
          level: 'info' | 'warning' | 'error';
          message: string;
          metadata: Json | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          episode_id: string;
          level: 'info' | 'warning' | 'error';
          message: string;
          metadata?: Json | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          episode_id?: string;
          level?: 'info' | 'warning' | 'error';
          message?: string;
          metadata?: Json | null;
          created_at?: string;
        };
      };
      waitlist: {
        Row: {
          id: string;
          email: string;
          referral_code: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          referral_code?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          referral_code?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Episode = Database['public']['Tables']['episodes']['Row'];
export type Clip = Database['public']['Tables']['clips']['Row'];
export type SocialConnection = Database['public']['Tables']['social_connections']['Row'];
export type ProcessingLog = Database['public']['Tables']['processing_logs']['Row'];
