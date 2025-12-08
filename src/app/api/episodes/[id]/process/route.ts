import { NextResponse } from "next/server";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { VIRAL_KEYWORDS } from "@/lib/utils";

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = await createServerSupabaseClient();
    const episodeId = params.id;

    // Get episode details
    const { data: episode, error: episodeError } = await supabase
      .from("episodes")
      .select("*")
      .eq("id", episodeId)
      .single();

    if (episodeError || !episode) {
      return NextResponse.json({ error: "Episode not found" }, { status: 404 });
    }

    // Update status to processing
    await supabase
      .from("episodes")
      .update({ status: "processing" })
      .eq("id", episodeId);

    await logProgress(supabase, episodeId, "info", "Starting processing...");

    // In production, this would be a background job
    // For MVP, we'll simulate the process and use OpenAI for transcription

    try {
      // Step 1: Download/Extract audio
      await logProgress(supabase, episodeId, "info", "Downloading media...");
      await supabase
        .from("episodes")
        .update({ status: "processing" })
        .eq("id", episodeId);

      // Step 2: Transcription
      await logProgress(supabase, episodeId, "info", "Transcribing audio with Whisper...");
      await supabase
        .from("episodes")
        .update({ status: "transcribing" })
        .eq("id", episodeId);

      // Simulate transcription (in production, use OpenAI Whisper API)
      const mockTranscript = generateMockTranscript();

      await supabase
        .from("episodes")
        .update({ transcript: mockTranscript })
        .eq("id", episodeId);

      // Step 3: Analyze for viral moments
      await logProgress(supabase, episodeId, "info", "Analyzing for viral moments...");
      await supabase
        .from("episodes")
        .update({ status: "analyzing" })
        .eq("id", episodeId);

      const viralMoments = detectViralMoments(mockTranscript);
      await logProgress(supabase, episodeId, "info", `Found ${viralMoments.length} viral moments`);

      // Step 4: Create clips
      for (const moment of viralMoments) {
        const { error: clipError } = await supabase.from("clips").insert({
          episode_id: episodeId,
          user_id: episode.user_id,
          title: moment.title,
          start_time: moment.startTime,
          end_time: moment.endTime,
          duration: moment.endTime - moment.startTime,
          score: moment.score,
          viral_reason: moment.reason,
          transcript_segment: moment.segments,
          status: "pending",
          caption_style: {
            fontFamily: "Rubik",
            fontSize: 48,
            fontWeight: 700,
            color: "#FFFFFF",
            backgroundColor: "rgba(0,0,0,0.7)",
            position: "center",
            animation: "bounce",
            showEmoji: true,
            emojiPosition: "inline",
          },
        });

        if (clipError) {
          console.error("Error creating clip:", clipError);
        }
      }

      // Update episode as completed
      await supabase
        .from("episodes")
        .update({ 
          status: "completed",
          duration: mockTranscript.duration || 3600,
        })
        .eq("id", episodeId);

      await logProgress(supabase, episodeId, "info", "Processing completed!");

      return NextResponse.json({ success: true, clips: viralMoments.length });
    } catch (processError: any) {
      await supabase
        .from("episodes")
        .update({ status: "failed", error_message: processError.message })
        .eq("id", episodeId);
      
      await logProgress(supabase, episodeId, "error", `Processing failed: ${processError.message}`);
      
      throw processError;
    }
  } catch (error: any) {
    console.error("Error processing episode:", error);
    return NextResponse.json(
      { error: error.message || "Processing failed" },
      { status: 500 }
    );
  }
}

async function logProgress(
  supabase: any,
  episodeId: string,
  level: "info" | "warning" | "error",
  message: string
) {
  await supabase.from("processing_logs").insert({
    episode_id: episodeId,
    level,
    message,
  });
}

function generateMockTranscript() {
  const segments = [];
  let currentTime = 0;
  
  const sampleTexts = [
    "This is absolutely crazy, I've never seen anything like this before",
    "The secret that nobody tells you about success is consistency",
    "When I made my first million dollars, everything changed",
    "The truth is, most people give up way too early",
    "I'm going to share something that will blow your mind",
    "This hack literally changed my entire business",
    "Let me tell you the real story behind this",
    "Here's what nobody is talking about",
    "This is the most important thing I've ever learned",
    "I was completely wrong about everything",
  ];

  for (let i = 0; i < 50; i++) {
    const text = sampleTexts[i % sampleTexts.length];
    const duration = Math.random() * 30 + 10;
    
    segments.push({
      text,
      start: currentTime,
      end: currentTime + duration,
      words: text.split(" ").map((word, idx) => ({
        word,
        start: currentTime + idx * 0.5,
        end: currentTime + (idx + 1) * 0.5,
        confidence: 0.95 + Math.random() * 0.05,
      })),
    });
    
    currentTime += duration;
  }

  return {
    segments,
    duration: currentTime,
  };
}

function detectViralMoments(transcript: any) {
  const moments = [];
  const segments = transcript.segments || [];

  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i];
    const text = segment.text.toLowerCase();
    
    let score = 0;
    const matchedKeywords: string[] = [];

    for (const keyword of VIRAL_KEYWORDS) {
      if (text.includes(keyword)) {
        score += 15;
        matchedKeywords.push(keyword);
      }
    }

    // Add some randomness for demo
    score += Math.random() * 30;

    if (score > 30 && moments.length < 12) {
      const startTime = Math.max(0, segment.start - 5);
      const endTime = Math.min(transcript.duration, segment.end + 25);

      moments.push({
        title: generateClipTitle(segment.text),
        startTime,
        endTime,
        score: Math.min(100, Math.round(score)),
        reason: matchedKeywords.length > 0 
          ? `Contains viral keywords: ${matchedKeywords.join(", ")}`
          : "High engagement potential",
        segments: segments.slice(Math.max(0, i - 1), i + 3),
      });

      i += 2; // Skip ahead to avoid overlapping clips
    }
  }

  return moments.sort((a, b) => b.score - a.score).slice(0, 10);
}

function generateClipTitle(text: string) {
  const words = text.split(" ").slice(0, 6);
  return words.join(" ") + "...";
}
