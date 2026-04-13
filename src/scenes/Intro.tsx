import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { T } from "../shared/theme";

export const Intro: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [20, 50, 110, 140], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0a",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <span
        style={{
          fontFamily: T.display,
          fontSize: 48,
          fontWeight: 300,
          color: "#e0ddd9",
          letterSpacing: -0.5,
          opacity,
        }}
      >
        The night before launch.
      </span>
    </AbsoluteFill>
  );
};
