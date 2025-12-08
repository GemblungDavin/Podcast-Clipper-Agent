import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`;
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15);
}

export function extractYouTubeId(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/shorts\/([^&\n?#]+)/,
  ];
  
  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) return match[1];
  }
  return null;
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
}

export const VIRAL_KEYWORDS = [
  'crazy', 'insane', 'secret', 'truth', 'never', 'million', 'billion',
  'unbelievable', 'shocking', 'exclusive', 'breaking', 'first time',
  'no one knows', 'revealed', 'hidden', 'banned', 'controversial',
  'life-changing', 'mind-blowing', 'game changer', 'hack', 'trick',
  'finally', 'actually', 'literally', 'honestly', 'seriously',
];

export const EMOJI_MAP: Record<string, string> = {
  'crazy': '🤯',
  'insane': '😱',
  'love': '❤️',
  'hate': '😤',
  'money': '💰',
  'million': '💵',
  'billion': '💎',
  'secret': '🤫',
  'truth': '💯',
  'laugh': '😂',
  'wow': '😮',
  'fire': '🔥',
  'win': '🏆',
  'lose': '😢',
  'think': '🤔',
  'idea': '💡',
  'warning': '⚠️',
  'stop': '🛑',
  'go': '🚀',
  'heart': '💖',
};
