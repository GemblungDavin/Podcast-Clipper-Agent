import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const clipId = params.id;

    // Get clip details
    const { data: clip, error: clipError } = await supabase
      .from("clips")
      .select("*, episodes(*)")
      .eq("id", clipId)
      .eq("user_id", user.id)
      .single();

    if (clipError || !clip) {
      return NextResponse.json({ error: "Clip not found" }, { status: 404 });
    }

    // Update status to rendering
    await supabase
      .from("clips")
      .update({ status: "rendering" })
      .eq("id", clipId);

    // In production, this would trigger a Remotion render job
    // For MVP, we'll simulate the rendering process

    // Simulate rendering delay
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Update clip as completed
    await supabase
      .from("clips")
      .update({
        status: "completed",
        video_path: `clips/${user.id}/${clipId}.mp4`,
        thumbnail_path: `clips/${user.id}/${clipId}_thumb.jpg`,
      })
      .eq("id", clipId);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error rendering clip:", error);
    return NextResponse.json(
      { error: error.message || "Rendering failed" },
      { status: 500 }
    );
  }
}
