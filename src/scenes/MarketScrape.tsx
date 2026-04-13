import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const FETCH_BATCHES = [
  { label: "Batch 1", count: "10/200", note: "" },
  { label: "Batch 2", count: "20/200", note: "" },
  { label: "Batch 3", count: "30/200", note: "(2 failed — JS heavy)" },
  { label: "...", count: "", note: "" },
  { label: "Batch 20", count: "200/200", note: "" },
];

const JSON_ROWS = [
  '{ "name": "Vanta", "desc": "Automated security compliance", "pricing": "enterprise", "api": true }',
  '{ "name": "Retool", "desc": "Internal tools builder", "pricing": "usage based", "api": true }',
  '{ "name": "Baseten", "desc": "ML model deployment", "pricing": "usage based", "api": true }',
  '{ "name": "Browserbase", "desc": "Headless browser infra", "pricing": "credit based", "api": true }',
  '{ "name": "Firecrawl", "desc": "Web scraping for LLMs", "pricing": "credit based", "api": true }',
];


export const MarketScrape: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const batchSpacing = 18;
  const fetchStart = 30;
  const fetchEnd = fetchStart + FETCH_BATCHES.length * batchSpacing;
  const summaryStart = fetchEnd + 15;
  const agentReasonStart = summaryStart + fps * 1;
  const agentStart = agentReasonStart + fps * 1;
  const agentEnd = agentStart + fps * 2.5;
  const jsonStart = agentEnd + 20;
  const doneStart = jsonStart + JSON_ROWS.length * 10 + 20;

  // Zoom into the JSON + done area (global frame 625 = local 265)
  const fetchDone = frame >= fetchEnd;
  const allDone = frame >= doneStart;
  const pageCount = Math.min(
    Math.floor(interpolate(frame, [fps * 0.8, fetchEnd], [0, 200], {
      extrapolateLeft: "clamp", extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    })),
    200
  );

  const zoomStart = 265;
  const zoomEnd = zoomStart + fps * 1.2;
  const scale = interpolate(frame, [zoomStart, zoomEnd], [1, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          width: "100%",
          height: "100%",
          transform: `scale(${scale})`,
          transformOrigin: "55% 80%",
        }}
      >
    <TerminalLayout
      timestamp="3:52 AM"
      steps={getStorySteps(0)}
      stats={[
        { label: "Pages scraped", value: pageCount },
        ...(allDone ? [{ label: "Time elapsed", value: "47s", color: T.green }] : []),
      ]}
    >
      {/* Thinking */}
      {frame < 20 && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <ThinkingIcon size={20} />
          <span style={{ fontSize: 18, color: T.dim }}>Thinking...</span>
        </div>
      )}

      {/* Agent output */}
      <FadeIn delay={0}>
        <div style={{ marginBottom: 20 }}>
          <span style={{ fontSize: 22, color: T.text, lineHeight: 1.6 }}>
            Let me find companies in the AI web agent field. I'll extract company name,
            description, pricing model, and public API status.
          </span>
        </div>
      </FadeIn>

      {/* Fetch tool call header */}
      <FadeIn delay={20}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
          <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.fetch</span>
          <span style={{ color: T.dim, fontSize: 18 }}>x20 batches (10 URLs per batch)</span>
        </div>
      </FadeIn>

      {/* Batch lines with mini progress bars */}
      <div style={{ paddingLeft: 30, marginBottom: 6 }}>
        {FETCH_BATCHES.map((b, i) => {
          const d = fetchStart + i * batchSpacing;
          const op = interpolate(frame, [d, d + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.exp),
          });

          if (b.label === "...") {
            return (
              <div key={i} style={{ opacity: op, fontSize: 18, color: T.dim, lineHeight: 2, paddingLeft: 8 }}>
                ...
              </div>
            );
          }

          return (
            <div key={i} style={{ opacity: op, display: "flex", alignItems: "center", gap: 14, fontSize: 18, lineHeight: 2 }}>
              <span style={{ color: T.subtle, width: 80 }}>{b.label}</span>
              <span style={{ color: T.text, width: 70 }}>{b.count}</span>
              <span style={{ color: T.green }}>✅</span>
              {b.note && <span style={{ color: T.dim, fontSize: 17 }}>{b.note}</span>}
            </div>
          );
        })}
      </div>

      {/* Fetch summary */}
      {frame >= summaryStart && (
        <FadeIn delay={summaryStart}>
          <div style={{ paddingLeft: 30, marginBottom: 20, display: "flex", flexDirection: "column", gap: 2 }}>
            <div style={{ display: "flex", gap: 8, fontSize: 18 }}>
              <span style={{ color: T.green }}>✅</span>
              <span style={{ color: T.green }}>162 pages returned clean data</span>
            </div>
            <div style={{ display: "flex", gap: 8, fontSize: 18 }}>
              <span style={{ color: T.red }}>✗</span>
              <span style={{ color: T.dim }}>38 pages failed (JS rendering required)</span>
            </div>
          </div>
        </FadeIn>
      )}

      {/* Agent reasoning */}
      {frame >= agentReasonStart && (
        <FadeIn delay={agentReasonStart}>
          <div style={{ marginBottom: 16 }}>
            <span style={{ fontSize: 19, color: T.text, lineHeight: 1.6 }}>
              38 pages have heavy JS rendering. Let me spin up TinyFish agents to handle those.
            </span>
          </div>
        </FadeIn>
      )}

      {/* Agent tool call */}
      {frame >= agentStart - 5 && (
        <FadeIn delay={agentStart}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
              <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.agent</span>
              <span style={{ color: T.dim, fontSize: 18 }}>x38 in parallel</span>
            </div>
            <div style={{ paddingLeft: 30, display: "flex", flexDirection: "column", gap: 4 }}>
              <FadeIn delay={agentStart + 8}>
                <span style={{ fontSize: 18, color: T.dim }}>Spinning up 38 agents in parallel...</span>
              </FadeIn>
              <FadeIn delay={agentStart + 25}>
                <span style={{ fontSize: 18, color: T.subtle }}>
                  12/38 complete... 27/38... 38/38 <span style={{ color: T.green }}>✅</span>
                </span>
              </FadeIn>
            </div>
          </div>
        </FadeIn>
      )}

      {/* JSON results */}
      {frame >= jsonStart && (
        <FadeIn delay={jsonStart}>
          <div style={{ marginBottom: 16 }}>
            {JSON_ROWS.map((row, i) => {
              const rd = jsonStart + i * 10;
              const op = interpolate(frame, [rd, rd + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div key={i} style={{ opacity: op, fontSize: 17, color: T.subtle, lineHeight: 1.8 }}>
                  {row}
                </div>
              );
            })}
            <div style={{ color: T.dim, fontSize: 17, marginTop: 4 }}>...</div>
          </div>
        </FadeIn>
      )}

      {/* Done */}
      {frame >= doneStart && (
        <FadeIn delay={doneStart}>
          <div>
            <span style={{ fontSize: 19, color: T.text, lineHeight: 1.6 }}>
              Done. 200 companies mapped in 47 seconds. Moving on to founder research.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
      </div>
    </AbsoluteFill>
  );
};
