import React from "react";
import { useCurrentFrame } from "remotion";
import { T } from "./theme";

const THINKING_CHARS = ["·", "✻", "✽", "✶", "✳", "✢"];

export const ThinkingIcon: React.FC<{
  size?: number;
  color?: string;
  static?: boolean;
}> = ({ size = 22, color = T.accent, static: isStatic = false }) => {
  const frame = useCurrentFrame();
  const char = isStatic
    ? THINKING_CHARS[0]
    : THINKING_CHARS[Math.floor(frame / 6) % THINKING_CHARS.length];

  return (
    <span
      style={{
        color,
        fontSize: size,
        lineHeight: 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      {char}
    </span>
  );
};
