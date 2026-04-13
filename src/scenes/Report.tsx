import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";

const REPORT_LINES: { text: string; bold?: boolean; dim?: boolean; accent?: boolean; indent?: number }[] = [
  { text: "── Launch Readiness Report ──────────────────────", bold: true },
  { text: "" },
  { text: "Market Analysis", bold: true },
  { text: "Companies scraped:       217", indent: 2 },
  { text: "AI infra competitors:     35", indent: 2 },
  { text: "Founder profiles:         35", indent: 2 },
  { text: "Pricing tiers mapped:     47", indent: 2 },
  { text: "Undercut alerts:           3", indent: 2, accent: true },
  { text: "" },
  { text: "Press Outreach", bold: true },
  { text: "Journalists found:       112", indent: 2 },
  { text: "Emails extracted:         89", indent: 2 },
  { text: "Tip forms submitted:      30", indent: 2 },
  { text: "Personalized pitches:     30", indent: 2 },
  { text: "" },
  { text: "Product Hunt", bold: true },
  { text: "Submission:          Complete", indent: 2 },
  { text: "Scheduled:           April 15, 12:01 AM PST", indent: 2 },
  { text: "" },
  { text: "Monitoring (active)", bold: true },
  { text: "Sources watched:       7", indent: 2 },
  { text: "Mentions found:        4", indent: 2 },
  { text: "Sentiment:             3 positive, 1 neutral", indent: 2 },
  { text: "" },
  { text: "──────────────────────────────────────────────────", dim: true },
  { text: "" },
  { text: "Time elapsed:            6h 43m", bold: true },
  { text: "Agent runs completed:    312", bold: true },
  { text: "Pages processed:       4,847", bold: true },
  { text: "" },
  { text: "Ready to launch.", accent: true },
];

export const Report: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scroll up slowly
  const scrollY = interpolate(
    frame,
    [fps * 1.5, fps * 10],
    [0, -450],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  return (
    <TerminalLayout timestamp="6:40 AM" steps={getStorySteps(7)}>
      <div style={{ transform: `translateY(${scrollY}px)` }}>
        {REPORT_LINES.map((line, index) => {
          const lineDelay = index * 3;
          const lineOpacity = interpolate(
            frame,
            [lineDelay, lineDelay + 10],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) }
          );

          if (line.text === "") {
            return <div key={index} style={{ height: 18 }} />;
          }

          let color = T.text;
          let fontWeight: number | string = 400;
          if (line.bold) {
            color = T.bold;
            fontWeight = 700;
          }
          if (line.dim) {
            color = T.dim;
          }
          if (line.accent) {
            color = T.accent;
            fontWeight = 700;
          }

          return (
            <div
              key={index}
              style={{
                opacity: lineOpacity,
                fontSize: 22,
                color,
                fontWeight,
                lineHeight: 1.8,
                paddingLeft: (line.indent || 0) * 16,
              }}
            >
              {line.text}
            </div>
          );
        })}
      </div>
    </TerminalLayout>
  );
};
