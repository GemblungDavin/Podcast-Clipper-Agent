import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { UploadDialog } from "@/components/dashboard/upload-dialog";
import { EpisodeCard } from "@/components/dashboard/episode-card";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { Plus, Video, Zap, TrendingUp } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  
  const { data: episodes } = await supabase
    .from("episodes")
    .select("*, clips(count)")
    .eq("user_id", user?.id || "")
    .order("created_at", { ascending: false })
    .limit(6);

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user?.id || "")
    .single();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}!</h1>
          <p className="text-muted-foreground">
            Create viral clips from your podcasts and videos
          </p>
        </div>
        <UploadDialog>
          <Button variant="gradient" size="lg">
            <Plus className="w-5 h-5 mr-2" />
            New Episode
          </Button>
        </UploadDialog>
      </div>

      {/* Stats */}
      <Suspense fallback={<StatsCardsSkeleton />}>
        <StatsCards userId={user?.id || ""} />
      </Suspense>

      {/* Recent Episodes */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Recent Episodes</h2>
          <Link href="/dashboard/episodes">
            <Button variant="ghost" size="sm">
              View All
            </Button>
          </Link>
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
                Upload a video or paste a YouTube link to get started with creating viral clips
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

      {/* Quick Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-yellow-500" />
            Quick Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-medium mb-1">Best Video Length</h4>
              <p className="text-sm text-muted-foreground">
                30-60 minute podcasts work best for generating 8-12 viral clips
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-medium mb-1">Optimize Captions</h4>
              <p className="text-sm text-muted-foreground">
                Large, centered captions get 40% more engagement on social media
              </p>
            </div>
            <div className="p-4 rounded-lg bg-muted/50">
              <h4 className="font-medium mb-1">Post Timing</h4>
              <p className="text-sm text-muted-foreground">
                Schedule clips for peak hours: 7-9 AM and 7-10 PM in your timezone
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCardsSkeleton() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <Card key={i}>
          <CardContent className="pt-6">
            <Skeleton className="h-4 w-24 mb-2" />
            <Skeleton className="h-8 w-16" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
