import { createServerSupabaseClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDuration } from "@/lib/utils";
import { Play } from "lucide-react";
import Link from "next/link";

interface PublicGalleryPageProps {
  params: { userId: string };
}

export default async function PublicGalleryPage({ params }: PublicGalleryPageProps) {
  const supabase = await createServerSupabaseClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url")
    .eq("id", params.userId)
    .single();

  if (!profile) {
    notFound();
  }

  const { data: clips } = await supabase
    .from("clips")
    .select("*, episodes(title)")
    .eq("user_id", params.userId)
    .eq("is_public", true)
    .order("created_at", { ascending: false });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white text-2xl font-bold">
              {profile.full_name?.[0] || "U"}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{profile.full_name || "Creator"}&apos;s Gallery</h1>
              <p className="text-muted-foreground">{clips?.length || 0} public clips</p>
            </div>
          </div>
        </div>
      </header>

      {/* Clips Grid */}
      <main className="container mx-auto px-4 py-8">
        {clips && clips.length > 0 ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {clips.map((clip) => (
              <Card key={clip.id} className="overflow-hidden group cursor-pointer hover:border-primary/50 transition">
                <div className="aspect-[9/16] bg-gradient-to-br from-purple-900/50 to-pink-900/50 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center group-hover:bg-primary/80 transition">
                      <Play className="w-8 h-8 text-white fill-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2">
                    <Badge variant="secondary" className="bg-black/70 text-white">
                      {formatDuration(clip.duration)}
                    </Badge>
                  </div>
                  <div className="absolute top-2 left-2 right-2">
                    <Badge className={`bg-black/70 text-white`}>
                      {clip.score}% viral
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-3">
                  <p className="font-medium line-clamp-2">{clip.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {clip.view_count} views
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">No public clips yet</p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Made with{" "}
            <Link href="/" className="text-primary hover:underline">
              ClipCast
            </Link>
          </p>
        </div>
      </footer>
    </div>
  );
}
