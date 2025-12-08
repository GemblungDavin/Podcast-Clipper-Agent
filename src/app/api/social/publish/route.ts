import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { clipIds, platforms } = await request.json();

    if (!clipIds || !platforms || clipIds.length === 0 || platforms.length === 0) {
      return NextResponse.json(
        { error: "Clip IDs and platforms are required" },
        { status: 400 }
      );
    }

    // Get user's social connections
    const { data: connections } = await supabase
      .from("social_connections")
      .select("*")
      .eq("user_id", user.id)
      .in("platform", platforms);

    const connectedPlatforms = connections?.map((c) => c.platform) || [];
    const missingPlatforms = platforms.filter(
      (p: string) => !connectedPlatforms.includes(p)
    );

    if (missingPlatforms.length > 0) {
      return NextResponse.json(
        {
          error: `Not connected to: ${missingPlatforms.join(", ")}`,
          missingPlatforms,
        },
        { status: 400 }
      );
    }

    // Get clips
    const { data: clips } = await supabase
      .from("clips")
      .select("*")
      .in("id", clipIds)
      .eq("user_id", user.id)
      .eq("status", "completed");

    if (!clips || clips.length === 0) {
      return NextResponse.json(
        { error: "No completed clips found" },
        { status: 400 }
      );
    }

    const results = [];

    // In production, this would actually publish to each platform
    for (const clip of clips) {
      for (const platform of platforms) {
        try {
          // Simulate publishing
          await new Promise((resolve) => setTimeout(resolve, 500));

          // Update clip with published platform
          await supabase
            .from("clips")
            .update({
              published_platforms: [...clip.published_platforms, platform],
            })
            .eq("id", clip.id);

          results.push({
            clipId: clip.id,
            platform,
            success: true,
            url: `https://${platform}.com/video/${clip.id}`,
          });
        } catch (error: any) {
          results.push({
            clipId: clip.id,
            platform,
            success: false,
            error: error.message,
          });
        }
      }
    }

    return NextResponse.json({ results });
  } catch (error: any) {
    console.error("Error publishing clips:", error);
    return NextResponse.json(
      { error: error.message || "Publishing failed" },
      { status: 500 }
    );
  }
}
