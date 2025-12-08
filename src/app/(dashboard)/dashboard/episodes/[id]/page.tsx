import { createServerSupabaseClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ClipCard } from "@/components/dashboard/clip-card";
import { ProcessingLogs } from "@/components/dashboard/processing-logs";
import { formatDuration, formatDate } from "@/lib/utils";
import { ArrowLeft, Clock, Film, Share2, Loader2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface EpisodePageProps {
  params: { id: string };
}

export default async function EpisodePage({ params }: EpisodePageProps) {
  const supabase = await createServerSupabaseClient();

  const { data: episode } = await supabase
    .from("episodes")
    .select("*")
    .eq("id", params.id)
    .single();

  if (!episode) {
    notFound();
  }

  const { data: clips } = await supabase
    .from("clips")
    .select("*")
    .eq("episode_id", params.id)
    .order("score", { ascending: false });

  const isProcessing = ["pending", "processing", "transcribing", "analyzing"].includes(episode.status);

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/episodes">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{episode.title}</h1>
          <p className="text-muted-foreground">{formatDate(episode.created_at)}</p>
        </div>
        <Badge
          variant={
            episode.status === "completed"
              ? "success"
              : episode.status === "failed"
              ? "destructive"
              : "secondary"
          }
        >
          {isProcessing && <Loader2 className="w-3 h-3 mr-1 animate-spin" />}
          {episode.status}
        </Badge>
      </div>

      {/* Episode Info */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <div className="aspect-video relative bg-muted rounded-t-lg overflow-hidden">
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
          </div>
          <CardContent className="pt-4 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <p className="font-medium">
                  {episode.duration ? formatDuration(episode.duration) : "N/A"}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Source</p>
                <p className="font-medium capitalize">{episode.source_type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Clips</p>
                <p className="font-medium">{clips?.length || 0}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Status</p>
                <p className="font-medium capitalize">{episode.status}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <Tabs defaultValue={isProcessing ? "logs" : "clips"}>
            <CardHeader className="pb-0">
              <div className="flex items-center justify-between">
                <CardTitle>
                  {isProcessing ? "Processing" : `Clips (${clips?.length || 0})`}
                </CardTitle>
                <TabsList>
                  <TabsTrigger value="clips" disabled={isProcessing}>
                    <Film className="w-4 h-4 mr-2" />
                    Clips
                  </TabsTrigger>
                  <TabsTrigger value="logs">
                    <Clock className="w-4 h-4 mr-2" />
                    Logs
                  </TabsTrigger>
                </TabsList>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <TabsContent value="clips" className="mt-0">
                {clips && clips.length > 0 ? (
                  <>
                    <div className="flex justify-end mb-4">
                      <Button variant="gradient">
                        <Share2 className="w-4 h-4 mr-2" />
                        Post All Clips
                      </Button>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {clips.map((clip) => (
                        <ClipCard key={clip.id} clip={clip} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Film className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">
                      {isProcessing
                        ? "Clips will appear here once processing is complete"
                        : "No clips generated for this episode"}
                    </p>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="logs" className="mt-0">
                <ProcessingLogs episodeId={params.id} />
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
