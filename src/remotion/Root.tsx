import { Composition } from "remotion";
import { ClipComposition, clipSchema } from "./ClipComposition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ClipComposition"
        component={ClipComposition}
        durationInFrames={30 * 60} // 60 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
        schema={clipSchema}
        defaultProps={{
          transcriptSegments: [],
          brandColor: "#9333ea",
          captionStyle: {
            fontFamily: "Rubik",
            fontSize: 48,
            fontWeight: 700,
            color: "#FFFFFF",
            backgroundColor: "rgba(0,0,0,0.7)",
            position: "center" as const,
            animation: "bounce" as const,
            showEmoji: true,
            emojiPosition: "inline" as const,
          },
          showWaveform: true,
          audioUrl: "",
          videoUrl: "",
        }}
      />
    </>
  );
};
