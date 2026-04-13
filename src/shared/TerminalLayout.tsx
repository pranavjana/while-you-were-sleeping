import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { T } from "./theme";
import { BottomBar } from "./BottomBar";

export interface StoryStep {
  label: string;
  status: "done" | "active" | "upcoming";
}

export interface SidebarStat {
  label: string;
  value: string | number;
  color?: string;
}

export const TerminalLayout: React.FC<{
  children: React.ReactNode;
  timestamp?: string;
  steps?: StoryStep[];
  stats?: SidebarStat[];
}> = ({ children, timestamp, steps, stats }) => {
  const frame = useCurrentFrame();
  const colonVisible = Math.floor(frame / 20) % 2 === 0;

  // Zoom into terminal at start, hold for 1s, then zoom out to reveal sidebar
  const zoomOutStart = 75; // ~2.5 second hold
  const zoomOutEnd = 95;   // fast ~0.7s transition
  const ease = Easing.out(Easing.cubic);
  const scale = interpolate(frame, [zoomOutStart, zoomOutEnd], [1.15, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const panX = interpolate(frame, [zoomOutStart, zoomOutEnd], [3.5, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const panY = interpolate(frame, [zoomOutStart, zoomOutEnd], [10, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill style={{ backgroundColor: T.outerBg, fontFamily: T.font }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          padding: "32px 40px",
          gap: 32,
          transform: `scale(${scale}) translate(${panX}%, ${panY}%)`,
          transformOrigin: "120% 85%",
        }}
      >
        {/* Left column — timestamp + step progress */}
        {timestamp && (
          <div
            style={{
              width: 200,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 80,
              gap: 32,
            }}
          >
            <span
              style={{
                fontSize: 42,
                fontWeight: 700,
                color: T.sidebarText,
                fontFamily: T.font,
                letterSpacing: -1,
                whiteSpace: "nowrap",
              }}
            >
              {timestamp.split(":")[0]}
              <span style={{ opacity: colonVisible ? 1 : 0 }}>:</span>
              {timestamp.split(":").slice(1).join(":")}
            </span>

            {/* Vertical step progress */}
            {steps && steps.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: 0, width: "100%", paddingLeft: 10 }}>
                {steps.map((step, i) => {
                  const isDone = step.status === "done";
                  const isActive = step.status === "active";
                  const isLast = i === steps.length - 1;

                  return (
                    <div key={i} style={{ display: "flex", gap: 12, position: "relative" }}>
                      {/* Vertical line + dot */}
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          width: 20,
                          flexShrink: 0,
                        }}
                      >
                        {/* Dot */}
                        <div
                          style={{
                            width: isDone ? 14 : isActive ? 16 : 10,
                            height: isDone ? 14 : isActive ? 16 : 10,
                            borderRadius: "50%",
                            backgroundColor: isDone
                              ? T.green
                              : isActive
                              ? T.accent
                              : T.sidebarDimmer,
                            border: isActive ? `2px solid ${T.accent}` : "none",
                            marginTop: 4,
                            flexShrink: 0,
                          }}
                        />
                        {/* Line connecting to next */}
                        {!isLast && (
                          <div
                            style={{
                              width: 2.5,
                              flex: 1,
                              minHeight: 20,
                              backgroundColor: isDone ? T.green : T.sidebarDimmer,
                            }}
                          />
                        )}
                      </div>

                      {/* Label */}
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: isActive ? 700 : 400,
                          color: isDone
                            ? T.sidebarDim
                            : isActive
                            ? T.sidebarText
                            : T.sidebarDimmer,
                          lineHeight: 1.3,
                          paddingBottom: 14,
                        }}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Live stats */}
            {stats && stats.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  width: "100%",
                  paddingLeft: 12,
                  marginTop: 8,
                  borderTop: `1px solid ${T.sidebarBorder}`,
                  paddingTop: 16,
                }}
              >
                {stats.map((stat, i) => (
                  <div key={i} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 11, color: T.sidebarDim, textTransform: "uppercase", letterSpacing: 0.5 }}>
                      {stat.label}
                    </span>
                    <span
                      style={{
                        fontSize: 20,
                        fontWeight: 700,
                        color: stat.color || T.sidebarText,
                        fontFamily: T.font,
                      }}
                    >
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Right column — terminal window */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: T.bg,
            borderRadius: 16,
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            boxShadow: "0 12px 50px rgba(0,0,0,0.3), 0 4px 12px rgba(0,0,0,0.2)",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "14px 18px",
              backgroundColor: "#333",
              borderBottom: `1px solid ${T.border}`,
              gap: 8,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <span
              style={{
                marginLeft: 12,
                color: "#777",
                fontSize: 13,
                fontFamily: T.font,
              }}
            >
              tinyfish agent
            </span>
          </div>

          {/* Terminal body */}
          <div style={{ flex: 1, padding: "28px 32px", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            {children}
          </div>

          <BottomBar />
        </div>
      </div>
    </AbsoluteFill>
  );
};
