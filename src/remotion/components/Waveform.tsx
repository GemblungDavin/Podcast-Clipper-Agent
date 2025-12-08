import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

interface WaveformProps {
  color: string;
}

export const Waveform: React.FC<WaveformProps> = ({ color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const barCount = 40;
  const bars = [];
  
  for (let i = 0; i < barCount; i++) {
    // Create pseudo-random but consistent animation for each bar
    const seed = i * 17 + 7;
    const frequency = 0.5 + (seed % 10) / 10;
    const phase = (seed % 20) / 20 * Math.PI * 2;
    
    // Animate height based on frame
    const animatedHeight = interpolate(
      Math.sin(frame * frequency * 0.1 + phase),
      [-1, 1],
      [15, 100]
    );
    
    bars.push(
      <div
        key={i}
        style={{
          width: `${100 / barCount - 1}%`,
          height: `${animatedHeight}%`,
          backgroundColor: color,
          borderRadius: 4,
          opacity: 0.8,
          transition: "height 0.05s ease",
        }}
      />
    );
  }
  
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 2,
      }}
    >
      {bars}
    </div>
  );
};
