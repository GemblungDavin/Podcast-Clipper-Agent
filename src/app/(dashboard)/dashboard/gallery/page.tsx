import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/utils";
import { Play, Share2, Globe, Lock } from "lucide-react";
import Link from "next/link";

export default async function GalleryPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: clips } = await supabase
    .from("clips")
    .select("*, episodes(title)")
    .eq("user_id", user?.id || "")
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  const publicUrl = `${process.env.NEXT_PUBLIC_APP_URL}/gallery/${user?.id}`;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Public Gallery</h1>
          <p className="text-muted-foreground">
            Clips you&apos;ve made public are shown here
          </p>
        </div>
        <Button variant="outline" onClick={() => navigator.clipboard.writeText(publicUrl)}>
          <Share2 className="w-4 h-4 mr-2" />
          Copy Gallery Link
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4">
            <Globe className="w-8 h-8 text-primary" />
            <div className="flex-1">
              <h3 className="font-semibold">Your Public Gallery</h3>
              <p className="text-sm text-muted-foreground truncate">{publicUrl}</p>
            </div>
            <Badge variant="secondary">
              {clips?.length || 0} public clips
            </Badge>
          </div>
        </CardContent>
      </Card>

      {clips && clips.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {clips.map((clip) => (
            <Card key={clip.id} className="overflow-hidden group">
              <div className="aspect-[9/16] bg-gradient-to-br from-purple-900/50 to-pink-900/50 relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-12 h-12 text-white opacity-80" />
                </div>
                <div className="absolute bottom-2 right-2">
                  <Badge variant="secondary" className="bg-black/70 text-white">
                    {formatDuration(clip.duration)}
                  </Badge>
                </div>
                <div className="absolute top-2 left-2">
                  <Badge variant="success">
                    <Globe className="w-3 h-3 mr-1" />
                    Public
                  </Badge>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="font-medium line-clamp-1">{clip.title}</p>
                <p className="text-xs text-muted-foreground">
                  {clip.view_count} views
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Lock className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No public clips yet</h3>
            <p className="text-muted-foreground text-center max-w-sm">
              Make clips public from the clips page to show them in your gallery
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
