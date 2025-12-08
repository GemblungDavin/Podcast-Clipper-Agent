import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { title, sourceType, sourceUrl, youtubeId, thumbnailUrl, filePath } = body;

    const { data: episode, error } = await supabase
      .from("episodes")
      .insert({
        user_id: user.id,
        title,
        source_type: sourceType,
        source_url: sourceUrl,
        youtube_id: youtubeId,
        thumbnail_url: thumbnailUrl,
        file_path: filePath,
        status: "pending",
      })
      .select()
      .single();

    if (error) throw error;

    // Trigger processing job (would be a background job in production)
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/episodes/${episode.id}/process`, {
      method: "POST",
    }).catch(() => {
      // Ignore errors - processing will be picked up by cron
    });

    return NextResponse.json({ episode });
  } catch (error: any) {
    console.error("Error creating episode:", error);
    return NextResponse.json(
      { error: error.message || "Failed to create episode" },
      { status: 500 }
    );
  }
}
