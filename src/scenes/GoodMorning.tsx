import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { T } from "../shared/theme";

export const GoodMorning: React.FC = () => {
  const frame = useCurrentFrame();

  // Phone slides up from bottom
  const phoneY = interpolate(frame, [5, 40], [300, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.2)),
  });
  const phoneOpacity = interpolate(frame, [5, 30], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Message bubble pops in
  const msgY = interpolate(frame, [55, 75], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.back(1.3)),
  });
  const msgOpacity = interpolate(frame, [55, 70], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Blue ticks
  const ticksOpacity = interpolate(frame, [95, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#e8e5e0",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* Phone frame */}
      <div
        style={{
          opacity: phoneOpacity,
          transform: `translateY(${phoneY}px)`,
          width: 380,
          height: 780,
          borderRadius: 44,
          backgroundColor: "#1a1a1a",
          border: "3px solid #333",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 30px 80px rgba(0,0,0,0.25), 0 8px 20px rgba(0,0,0,0.15)",
          position: "relative",
        }}
      >
        {/* Notch / dynamic island */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 120,
            height: 32,
            borderRadius: 20,
            backgroundColor: "#000",
            zIndex: 10,
          }}
        />

        {/* Status bar */}
        <div
          style={{
            padding: "16px 24px 0 24px",
            display: "flex",
            justifyContent: "flex-start",
            alignItems: "center",
            height: 52,
          }}
        >
          <span style={{ color: "#fff", fontSize: 14, fontWeight: 600, fontFamily: T.display }}>
            7:00
          </span>
        </div>

        {/* WhatsApp header */}
        <div
          style={{
            backgroundColor: "#1f2c34",
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ color: "#aebac1", fontSize: 18 }}>←</span>
          {/* Avatar */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              backgroundColor: T.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <span style={{ color: "#fff", fontSize: 13, fontWeight: 800, fontFamily: T.font }}>
              tf
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span style={{ color: "#e9edef", fontSize: 15, fontWeight: 500, fontFamily: T.display }}>
              TinyFish Agent
            </span>
            <span style={{ color: "#8696a0", fontSize: 12, fontFamily: T.display }}>
              online
            </span>
          </div>
          <span style={{ color: "#aebac1", fontSize: 18 }}>⋮</span>
        </div>

        {/* Chat body */}
        <div
          style={{
            flex: 1,
            backgroundColor: "#0b141a",
            padding: "20px 14px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            position: "relative",
          }}
        >
          {/* Subtle wallpaper pattern */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.04,
              backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />

          {/* Message bubble — right aligned (agent sending) */}
          <div
            style={{
              opacity: msgOpacity,
              transform: `translateY(${msgY}px)`,
              alignSelf: "flex-end",
              maxWidth: 300,
              marginTop: 12,
            }}
          >
            <div
              style={{
                backgroundColor: "#005c4b",
                borderRadius: "12px 12px 4px 12px",
                padding: "10px 12px 6px 12px",
              }}
            >
              <span
                style={{
                  fontSize: 15,
                  color: "#e9edef",
                  fontFamily: T.display,
                  fontWeight: 400,
                  lineHeight: 1.5,
                  display: "block",
                }}
              >
                Good morning. You're ready to launch.
              </span>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 4,
                  marginTop: 4,
                }}
              >
                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", fontFamily: T.display }}>
                  7:00 AM
                </span>
                <span style={{ opacity: ticksOpacity, fontSize: 12, color: "#53bdeb" }}>
                  ✓✓
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Message input bar */}
        <div
          style={{
            backgroundColor: "#1f2c34",
            padding: "8px 10px",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              flex: 1,
              backgroundColor: "#2a3942",
              borderRadius: 20,
              padding: "8px 14px",
              fontSize: 14,
              color: "#8696a0",
              fontFamily: T.display,
            }}
          >
            Message
          </div>
        </div>

        {/* Home indicator */}
        <div
          style={{
            height: 28,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#0b141a",
          }}
        >
          <div style={{ width: 120, height: 4, borderRadius: 2, backgroundColor: "#fff", opacity: 0.3 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
