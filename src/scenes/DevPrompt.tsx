import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { BottomBar } from "../shared/BottomBar";
import { T } from "../shared/theme";

const PROMPT =
  "have my entire launch prep ready by morning. i'm going to sleep.";

const RESPONSE = "Got it. Starting now.";

export const DevPrompt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const typingDuration = fps * 2.5;
  const charsVisible = Math.floor(
    interpolate(frame, [15, 15 + typingDuration], [0, PROMPT.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    })
  );

  const responseStart = 15 + typingDuration + 20;
  const responseChars = Math.floor(
    interpolate(frame, [responseStart, responseStart + fps * 0.6], [0, RESPONSE.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  const zoomStart = responseStart + fps * 0.8;
  const zoomEnd = zoomStart + fps * 1.2;
  const scale = interpolate(frame, [zoomStart, zoomEnd], [1, 2.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const panX = interpolate(frame, [zoomStart, zoomEnd], [0, -20], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });
  const panY = interpolate(frame, [zoomStart, zoomEnd], [0, -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  const fadeOut = 1;
  const cursorBlink = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill style={{ backgroundColor: "#e8e5e0", fontFamily: T.font }}>
      <div style={{ width: "100%", height: "100%", padding: "32px 40px" }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            backgroundColor: T.bg,
            borderRadius: 16,
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            boxShadow: "0 12px 50px rgba(0,0,0,0.3)",
            opacity: fadeOut,
            transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
            transformOrigin: "-40% -15%",
          }}
        >
          {/* Title bar */}
          <div style={{ display: "flex", alignItems: "center", padding: "14px 18px", backgroundColor: "#333", borderBottom: `1px solid ${T.border}`, gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <span style={{ marginLeft: 12, color: "#777", fontSize: 13 }}>tinyfish agent</span>
          </div>

          <div style={{ flex: 1, padding: "28px 32px 0 32px", overflow: "hidden" }}>
            {/* User prompt */}
            <div style={{ display: "flex", alignItems: "flex-start", marginBottom: 28 }}>
              <span style={{ color: T.dim, fontSize: 22, fontWeight: 700, marginRight: 14, lineHeight: 1.6, flexShrink: 0 }}>
                {">"}
              </span>
              <span style={{ fontSize: 22, color: T.text, lineHeight: 1.6 }}>
                {PROMPT.slice(0, charsVisible)}
                {charsVisible < PROMPT.length && cursorBlink && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 12,
                      height: 24,
                      backgroundColor: T.text,
                      marginLeft: 2,
                      verticalAlign: "text-bottom",
                      borderRadius: 2,
                    }}
                  />
                )}
              </span>
            </div>

            {/* Agent response */}
            {responseChars > 0 && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <span style={{ color: T.accent, fontSize: 18 }}>{"*"}</span>
                <span style={{ fontSize: 20, color: T.accent, lineHeight: 1.6 }}>
                  {RESPONSE.slice(0, responseChars)}
                </span>
              </div>
            )}
          </div>

          <BottomBar />
        </div>
      </div>
    </AbsoluteFill>
  );
};
