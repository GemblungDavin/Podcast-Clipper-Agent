import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { EpisodeCard } from "@/components/dashboard/episode-card";
import { UploadDialog } from "@/components/dashboard/upload-dialog";
import { Plus, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default async function EpisodesPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: episodes } = await supabase
    .from("episodes")
    .select("*, clips(count)")
    .eq("user_id", user?.id || "")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Episodes</h1>
          <p className="text-muted-foreground">
            Manage all your uploaded podcasts and videos
          </p>
        </div>
        <UploadDialog>
          <Button variant="gradient">
            <Plus className="w-4 h-4 mr-2" />
            New Episode
          </Button>
        </UploadDialog>
      </div>

      {episodes && episodes.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {episodes.map((episode) => (
            <EpisodeCard key={episode.id} episode={episode} />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Video className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No episodes yet</h3>
            <p className="text-muted-foreground text-center mb-6 max-w-sm">
              Upload a video or paste a YouTube link to get started
            </p>
            <UploadDialog>
              <Button variant="gradient">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Episode
              </Button>
            </UploadDialog>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
