import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Film, Eye, Share2 } from "lucide-react";

interface StatsCardsProps {
  userId: string;
}

export async function StatsCards({ userId }: StatsCardsProps) {
  const supabase = await createServerSupabaseClient();

  const [
    { count: episodeCount },
    { count: clipCount },
    { data: viewData },
    { data: publishedData },
  ] = await Promise.all([
    supabase
      .from("episodes")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId),
    supabase
      .from("clips")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId),
    supabase
      .from("clips")
      .select("view_count")
      .eq("user_id", userId),
    supabase
      .from("clips")
      .select("published_platforms")
      .eq("user_id", userId)
      .not("published_platforms", "eq", "{}"),
  ]);

  const totalViews = viewData?.reduce((sum, clip) => sum + (clip.view_count || 0), 0) || 0;
  const publishedCount = publishedData?.length || 0;

  const stats = [
    {
      label: "Total Episodes",
      value: episodeCount || 0,
      icon: Video,
      color: "text-blue-500",
    },
    {
      label: "Total Clips",
      value: clipCount || 0,
      icon: Film,
      color: "text-purple-500",
    },
    {
      label: "Total Views",
      value: totalViews,
      icon: Eye,
      color: "text-green-500",
    },
    {
      label: "Published",
      value: publishedCount,
      icon: Share2,
      color: "text-pink-500",
    },
  ];

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
