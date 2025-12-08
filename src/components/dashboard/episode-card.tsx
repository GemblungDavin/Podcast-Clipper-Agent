"use client";

import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration, formatDate } from "@/lib/utils";
import { Clock, Film, Loader2, AlertCircle, CheckCircle } from "lucide-react";
import type { Episode } from "@/types";

interface EpisodeCardProps {
  episode: Episode & { clips?: { count: number }[] };
}

const statusConfig = {
  pending: { label: "Pending", icon: Clock, variant: "secondary" as const },
  processing: { label: "Processing", icon: Loader2, variant: "secondary" as const, animate: true },
  transcribing: { label: "Transcribing", icon: Loader2, variant: "secondary" as const, animate: true },
  analyzing: { label: "Analyzing", icon: Loader2, variant: "secondary" as const, animate: true },
  completed: { label: "Completed", icon: CheckCircle, variant: "success" as const },
  failed: { label: "Failed", icon: AlertCircle, variant: "destructive" as const },
};

export function EpisodeCard({ episode }: EpisodeCardProps) {
  const status = statusConfig[episode.status];
  const StatusIcon = status.icon;
  const clipCount = episode.clips?.[0]?.count || 0;

  return (
    <Link href={`/dashboard/episodes/${episode.id}`}>
      <Card className="overflow-hidden hover:border-primary/50 transition-colors group">
        <div className="relative aspect-video bg-muted">
          {episode.thumbnail_url ? (
            <Image
              src={episode.thumbnail_url}
              alt={episode.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <Film className="w-12 h-12 text-muted-foreground" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          {episode.duration && (
            <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/70 text-white text-xs font-medium">
              {formatDuration(episode.duration)}
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">
              {episode.title}
            </h3>
            <Badge variant={status.variant} className="shrink-0">
              <StatusIcon className={`w-3 h-3 mr-1 ${status.animate ? 'animate-spin' : ''}`} />
              {status.label}
            </Badge>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>{formatDate(episode.created_at)}</span>
            {episode.status === 'completed' && (
              <span className="flex items-center gap-1">
                <Film className="w-4 h-4" />
                {clipCount} clips
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
