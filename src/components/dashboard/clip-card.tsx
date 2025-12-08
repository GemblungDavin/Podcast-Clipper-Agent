"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDuration } from "@/lib/utils";
import {
  Play,
  MoreVertical,
  Download,
  Share2,
  Trash2,
  RefreshCw,
  Edit,
  Loader2,
} from "lucide-react";
import type { Clip } from "@/types";

interface ClipCardProps {
  clip: Clip;
}

export function ClipCard({ clip }: ClipCardProps) {
  const [loading, setLoading] = useState(false);

  const handleRegenerate = async () => {
    setLoading(true);
    // Call API to regenerate clip
    setTimeout(() => setLoading(false), 2000);
  };

  const handleDelete = async () => {
    // Call API to delete clip
  };

  const scoreColor =
    clip.score >= 80
      ? "text-green-500"
      : clip.score >= 60
      ? "text-yellow-500"
      : "text-orange-500";

  return (
    <Card className="overflow-hidden group">
      <div className="aspect-[9/16] bg-gradient-to-br from-purple-900/50 to-pink-900/50 relative">
        {/* Clip Preview */}
        <div className="absolute inset-0 flex items-center justify-center">
          {clip.status === "rendering" ? (
            <Loader2 className="w-8 h-8 text-white animate-spin" />
          ) : (
            <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 transition" />
          )}
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-2 right-2">
          <Badge variant="secondary" className="bg-black/70 text-white">
            {formatDuration(clip.duration)}
          </Badge>
        </div>

        {/* Score badge */}
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className={`bg-black/70 ${scoreColor}`}>
            {clip.score}% viral
          </Badge>
        </div>

        {/* Actions overlay */}
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 bg-black/50 hover:bg-black/70">
                <MoreVertical className="w-4 h-4 text-white" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>
                <Edit className="w-4 h-4 mr-2" />
                Edit Caption Style
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleRegenerate} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                Regenerate
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Download className="w-4 h-4 mr-2" />
                Download
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </DropdownMenuItem>
              <DropdownMenuItem onClick={handleDelete} className="text-red-500 focus:text-red-500">
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Caption preview */}
        <div className="absolute bottom-12 left-2 right-2 text-center">
          <p className="text-white text-sm font-bold drop-shadow-lg line-clamp-2 font-rubik">
            {clip.title}
          </p>
        </div>
      </div>
      <CardContent className="p-3">
        <p className="text-xs text-muted-foreground line-clamp-1">
          {clip.viral_reason}
        </p>
        <div className="flex gap-2 mt-2">
          {clip.published_platforms.map((platform) => (
            <Badge key={platform} variant="outline" className="text-xs">
              {platform}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
