import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ClipCard } from "@/components/dashboard/clip-card";
import { Film, Share2 } from "lucide-react";

export default async function ClipsPage() {
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: clips } = await supabase
    .from("clips")
    .select("*, episodes(title)")
    .eq("user_id", user?.id || "")
    .order("created_at", { ascending: false });

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clips</h1>
          <p className="text-muted-foreground">
            All your generated viral clips
          </p>
        </div>
        {clips && clips.length > 0 && (
          <Button variant="gradient">
            <Share2 className="w-4 h-4 mr-2" />
            Post All Clips
          </Button>
        )}
      </div>

      {clips && clips.length > 0 ? (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {clips.map((clip) => (
            <ClipCard key={clip.id} clip={clip} />
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Film className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No clips yet</h3>
            <p className="text-muted-foreground text-center max-w-sm">
              Upload an episode to start generating viral clips automatically
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
