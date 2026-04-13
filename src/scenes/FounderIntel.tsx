import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const FOUNDERS = [
  { company: "Browserbase", founder: "Paul Klein", prev: "Vercel", followers: "4,200" },
  { company: "Firecrawl", founder: "Eric Ciarla", prev: "Mendable", followers: "8,100" },
  { company: "Tavily", founder: "Assaf Elovic", prev: "—", followers: "2,900" },
  { company: "Exa", founder: "Will Bryk", prev: "MIT", followers: "3,400" },
  { company: "AgentQL", founder: "Sudheesh Nair", prev: "ThoughtSpot", followers: "5,600" },
];

const SUBAGENTS = [
  { label: "founder-1 — linkedin.com/in/paulklein", steps: 6, note: "" },
  { label: "founder-2 — linkedin.com/in/ericciarla", steps: 5, note: "" },
  { label: "founder-3 — linkedin.com/in/assefelovic", steps: 12, note: "hit login wall, extracted public data" },
  { label: "founder-4 — linkedin.com/in/willbryk", steps: 7, note: "" },
  { label: "founder-5 — linkedin.com/in/sudheeshnair", steps: 5, note: "" },
];

export const FounderIntel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const agentStart = fps * 1.5;
  const tableStart = fps * 5.5;

  return (
    <TerminalLayout
      timestamp="4:10 AM"
      steps={getStorySteps(1)}
      stats={[
        { label: "Founders profiled", value: frame >= tableStart ? "35" : "..." },
        { label: "Stealth blocks", value: "0", color: T.green },
      ]}
    >
      {/* Thinking */}
      {frame < 20 && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <ThinkingIcon size={20} />
          <span style={{ fontSize: 18, color: T.dim }}>Thinking...</span>
        </div>
      )}

      {/* Query */}
      <FadeIn delay={0}>
        <div style={{ marginBottom: 20 }}>
          <span style={{ fontSize: 22, color: T.text, lineHeight: 1.6 }}>
            Let me filter to AI infra companies and find each founder on LinkedIn.
            I'll grab their name, role, previous company, and followers. Using stealth mode.
          </span>
        </div>
      </FadeIn>

      {/* Filtering */}
      <FadeIn delay={20}>
        <div style={{ color: T.dim, fontSize: 18, marginBottom: 16, paddingLeft: 30 }}>
          Filtering 200 companies → 35 match "AI infrastructure"
        </div>
      </FadeIn>

      {/* Agent header */}
      <FadeIn delay={35}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
          <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.agent</span>
          <span style={{ color: T.dim, fontSize: 18 }}>x35 in parallel (stealth + US proxy)</span>
        </div>
      </FadeIn>

      {/* Subagent list */}
      <div style={{ paddingLeft: 4, display: "flex", flexDirection: "column", gap: 0, marginBottom: 16 }}>
        {SUBAGENTS.map((a, i) => {
          const d = agentStart + i * 16;
          const op = interpolate(frame, [d, d + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.exp),
          });

          const completeFrame = d + 12 + a.steps * 2;
          const isComplete = frame >= completeFrame;
          const isRunning = op > 0 && !isComplete;
          const spinChars = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
          const spin = spinChars[Math.floor(frame / 3) % spinChars.length];

          return (
            <div key={i} style={{ opacity: op, marginBottom: 8 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: isComplete ? T.green : T.accent, fontSize: 18, display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18 }}>
                  {isComplete ? "✓" : isRunning ? spin : "·"}
                </span>
                <span style={{ color: T.text, fontSize: 17, fontWeight: 600 }}>
                  Agent({a.label})
                </span>
              </div>
              <div style={{ paddingLeft: 28, display: "flex", alignItems: "flex-start", gap: 8, marginTop: 2 }}>
                <span style={{ color: T.dimmer, fontSize: 17 }}>└</span>
                <span style={{ color: T.dim, fontSize: 17 }}>
                  {isComplete ? (
                    <>
                      {a.steps} steps
                      {a.note && ` · ${a.note}`}
                    </>
                  ) : (
                    "Scraping LinkedIn profile..."
                  )}
                </span>
              </div>
            </div>
          );
        })}
        <FadeIn delay={agentStart + SUBAGENTS.length * 16 + 10}>
          <div style={{ paddingLeft: 28, color: T.dim, fontSize: 17 }}>
            ... +30 more agents completed
          </div>
        </FadeIn>
      </div>

      {/* Results table */}
      {frame >= tableStart && (
        <FadeIn delay={tableStart}>
          <div>
            <div
              style={{
                display: "flex",
                borderBottom: `1px solid ${T.border}`,
                paddingBottom: 8,
                marginBottom: 8,
              }}
            >
              {["Company", "Founder", "Previous", "Followers"].map((h) => (
                <span
                  key={h}
                  style={{
                    width: h === "Company" ? 200 : h === "Founder" ? 220 : h === "Previous" ? 200 : 120,
                    fontSize: 17,
                    fontWeight: 700,
                    color: T.bold,
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
            {FOUNDERS.map((f, i) => {
              const rowDelay = tableStart + 8 + i * 10;
              const rowOpacity = interpolate(frame, [rowDelay, rowDelay + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div key={i} style={{ display: "flex", opacity: rowOpacity, marginBottom: 6 }}>
                  <span style={{ width: 200, fontSize: 18, color: T.text }}>{f.company}</span>
                  <span style={{ width: 220, fontSize: 18, color: T.text }}>{f.founder}</span>
                  <span style={{ width: 200, fontSize: 18, color: T.dim }}>{f.prev}</span>
                  <span style={{ width: 120, fontSize: 18, color: T.dim }}>{f.followers}</span>
                </div>
              );
            })}
            <div style={{ color: T.dim, fontSize: 17, marginTop: 4 }}>... +30 more</div>
          </div>
        </FadeIn>
      )}

      {/* Summary */}
      {frame >= tableStart + fps * 2.5 && (
        <FadeIn delay={tableStart + fps * 2.5}>
          <div style={{ marginTop: 16 }}>
            <span style={{ fontSize: 19, color: T.text }}>
              35 AI infra founders profiled. Stealth mode, zero blocks.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
  );
};
