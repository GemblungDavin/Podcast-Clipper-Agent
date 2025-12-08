import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import { CaptionStyle, TranscriptSegment } from "@/types";
import { EMOJI_MAP } from "@/lib/utils";

interface AnimatedCaptionProps {
  segment: TranscriptSegment;
  currentTime: number;
  style: CaptionStyle;
  brandColor: string;
}

export const AnimatedCaption: React.FC<AnimatedCaptionProps> = ({
  segment,
  currentTime,
  style,
  brandColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Find emoji for the text
  const getEmoji = (text: string): string | null => {
    if (!style.showEmoji) return null;
    const lowerText = text.toLowerCase();
    for (const [keyword, emoji] of Object.entries(EMOJI_MAP)) {
      if (lowerText.includes(keyword)) {
        return emoji;
      }
    }
    return null;
  };

  // Animation based on style
  const getAnimation = () => {
    const progress = spring({
      frame,
      fps,
      config: {
        damping: 200,
        stiffness: 100,
        mass: 0.5,
      },
    });

    switch (style.animation) {
      case "bounce":
        return {
          transform: `scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
          opacity: progress,
        };
      case "fade":
        return {
          opacity: progress,
        };
      case "typewriter":
        return {
          clipPath: `inset(0 ${interpolate(progress, [0, 1], [100, 0])}% 0 0)`,
        };
      default:
        return {};
    }
  };

  // Highlight current word
  const renderWords = () => {
    const emoji = getEmoji(segment.text);
    
    return (
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px" }}>
        {style.showEmoji && emoji && style.emojiPosition === "above" && (
          <div style={{ width: "100%", textAlign: "center", fontSize: style.fontSize * 1.5, marginBottom: 8 }}>
            {emoji}
          </div>
        )}
        
        {segment.words.map((word, index) => {
          const isCurrentWord = currentTime >= word.start && currentTime <= word.end;
          const isPastWord = currentTime > word.end;
          
          return (
            <span
              key={index}
              style={{
                fontFamily: style.fontFamily,
                fontSize: style.fontSize,
                fontWeight: style.fontWeight,
                color: isCurrentWord ? brandColor : style.color,
                textShadow: "0 2px 8px rgba(0,0,0,0.8)",
                transition: "color 0.1s ease",
                transform: isCurrentWord ? "scale(1.1)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {word.word}
              {style.showEmoji && emoji && style.emojiPosition === "inline" && index === segment.words.length - 1 && (
                <span style={{ marginLeft: 8 }}>{emoji}</span>
              )}
            </span>
          );
        })}
        
        {style.showEmoji && emoji && style.emojiPosition === "below" && (
          <div style={{ width: "100%", textAlign: "center", fontSize: style.fontSize * 1.5, marginTop: 8 }}>
            {emoji}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      style={{
        padding: "16px 24px",
        borderRadius: 12,
        backgroundColor: style.backgroundColor,
        ...getAnimation(),
      }}
    >
      {renderWords()}
    </div>
  );
};
