import {
  AbsoluteFill,
  Audio,
  Video,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
} from "remotion";
import { z } from "zod";
import { AnimatedCaption } from "./components/AnimatedCaption";
import { Waveform } from "./components/Waveform";
import { TranscriptSegment, CaptionStyle } from "@/types";

export const clipSchema = z.object({
  transcriptSegments: z.array(
    z.object({
      text: z.string(),
      start: z.number(),
      end: z.number(),
      words: z.array(
        z.object({
          word: z.string(),
          start: z.number(),
          end: z.number(),
          confidence: z.number(),
        })
      ),
    })
  ),
  brandColor: z.string(),
  captionStyle: z.object({
    fontFamily: z.string(),
    fontSize: z.number(),
    fontWeight: z.number(),
    color: z.string(),
    backgroundColor: z.string(),
    position: z.enum(["top", "center", "bottom"]),
    animation: z.enum(["none", "bounce", "fade", "typewriter"]),
    showEmoji: z.boolean(),
    emojiPosition: z.enum(["inline", "above", "below"]),
  }),
  showWaveform: z.boolean(),
  audioUrl: z.string(),
  videoUrl: z.string(),
});

type ClipProps = z.infer<typeof clipSchema>;

export const ClipComposition: React.FC<ClipProps> = ({
  transcriptSegments,
  brandColor,
  captionStyle,
  showWaveform,
  audioUrl,
  videoUrl,
}) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const currentTime = frame / fps;

  // Find current segment based on time
  const currentSegment = transcriptSegments.find(
    (segment) => currentTime >= segment.start && currentTime <= segment.end
  );

  // Calculate position based on captionStyle.position
  const getPositionStyle = () => {
    switch (captionStyle.position) {
      case "top":
        return { top: "15%" };
      case "bottom":
        return { bottom: "20%" };
      default:
        return { top: "50%", transform: "translateY(-50%)" };
    }
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000",
      }}
    >
      {/* Video Background */}
      {videoUrl && (
        <Video
          src={videoUrl}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Audio */}
      {audioUrl && <Audio src={audioUrl} />}

      {/* Gradient Overlay for better text readability */}
      <AbsoluteFill
        style={{
          background: `linear-gradient(to bottom, 
            rgba(0,0,0,0.3) 0%, 
            rgba(0,0,0,0) 30%, 
            rgba(0,0,0,0) 70%, 
            rgba(0,0,0,0.5) 100%)`,
        }}
      />

      {/* Animated Caption */}
      <div
        style={{
          position: "absolute",
          left: "5%",
          right: "5%",
          ...getPositionStyle(),
          display: "flex",
          justifyContent: "center",
        }}
      >
        {currentSegment && (
          <AnimatedCaption
            segment={currentSegment}
            currentTime={currentTime}
            style={captionStyle}
            brandColor={brandColor}
          />
        )}
      </div>

      {/* Waveform */}
      {showWaveform && (
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            left: "10%",
            right: "10%",
            height: 60,
          }}
        >
          <Waveform color={brandColor} />
        </div>
      )}

      {/* Brand Accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${brandColor}, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};
