import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, Easing } from "remotion";
import { T } from "../shared/theme";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();

  const logoOpacity = interpolate(frame, [10, 35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoScale = interpolate(frame, [10, 35], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.5)),
  });

  const taglineOpacity = interpolate(frame, [45, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: T.outerBg,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Logo */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          <Img src={staticFile("tiny8.svg")} style={{ height: 80 }} />
        </div>

        {/* Tagline */}
        <div style={{ opacity: taglineOpacity, textAlign: "center" }}>
          <span
            style={{
              fontFamily: T.display,
              fontSize: 28,
              fontWeight: 400,
              color: T.sidebarText,
              letterSpacing: -0.3,
            }}
          >
            The web, wired for agents.
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
