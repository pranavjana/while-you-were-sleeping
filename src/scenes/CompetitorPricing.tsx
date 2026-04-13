import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const AGENTS = [
  { name: "tavily.com/pricing", steps: 14, note: "toggled annual/monthly" },
  { name: "browserbase.com/pricing", steps: 11, note: "" },
  { name: "firecrawl.dev/pricing", steps: 18, note: "expanded feature comparison" },
  { name: "exa.ai/pricing", steps: 8, note: "" },
  { name: "browseruse.com/pricing", steps: 9, note: "" },
  { name: "agentql.com/pricing", steps: 12, note: "" },
  { name: "apify.com/pricing", steps: 16, note: "scrolled to hidden tiers" },
];

const PRICING = [
  { name: "Tavily", starter: "$0/mo (1k)", pro: "$100/mo", enterprise: "Custom", flag: false },
  { name: "Firecrawl", starter: "$19/mo", pro: "$99/mo", enterprise: "Custom", flag: true },
  { name: "Browserbase", starter: "$29/mo", pro: "$149/mo", enterprise: "Custom", flag: true },
  { name: "Exa", starter: "Free (1k)", pro: "$100/mo", enterprise: "Custom", flag: false },
  { name: "Apify", starter: "$49/mo", pro: "$149/mo", enterprise: "Custom", flag: false },
];

export const CompetitorPricing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const agentStart = fps * 1.2;
  const tableStart = fps * 5;

  return (
    <TerminalLayout
      timestamp="4:30 AM"
      steps={getStorySteps(2)}
      stats={[
        { label: "Competitors", value: frame >= tableStart ? "15" : "..." },
        { label: "Tiers extracted", value: frame >= tableStart ? "47" : "..." },
        { label: "Undercut alerts", value: frame >= tableStart + fps * 2 ? "3" : "—", color: frame >= tableStart + fps * 2 ? T.red : undefined },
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
            Now let me pull the pricing pages from our 15 closest competitors. I'll extract
            every tier and price, and flag anything that undercuts us by more than 20%.
          </span>
        </div>
      </FadeIn>

      {/* Subagent list — Claude Code style */}
      <div style={{ paddingLeft: 4, display: "flex", flexDirection: "column", gap: 0, marginBottom: 16 }}>
        {AGENTS.map((a, i) => {
          const d = agentStart + i * 16;
          const op = interpolate(frame, [d, d + 8], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.exp),
          });

          // Each agent "completes" after appearing + its step count
          const completeFrame = d + 12 + a.steps;
          const isComplete = frame >= completeFrame;
          const isRunning = op > 0 && !isComplete;

          // Spinner for running agents
          const spinChars = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
          const spinChar = spinChars[Math.floor(frame / 3) % spinChars.length];

          return (
            <div key={i} style={{ opacity: op, marginBottom: 8 }}>
              {/* Agent header line */}
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ color: isComplete ? T.green : T.accent, fontSize: 19, display: "inline-flex", alignItems: "center", justifyContent: "center", width: 19, height: 19 }}>
                  {isComplete ? "✓" : isRunning ? spinChar : "·"}
                </span>
                <span style={{ color: T.text, fontSize: 18, fontWeight: 600 }}>
                  Agent(competitor-{i + 1} — {a.name})
                </span>
              </div>
              {/* Indented output */}
              <div style={{ paddingLeft: 28, display: "flex", alignItems: "flex-start", gap: 8, marginTop: 2 }}>
                <span style={{ color: T.dimmer, fontSize: 17 }}>└</span>
                <span style={{ color: T.dim, fontSize: 17 }}>
                  {isComplete ? (
                    <>
                      {a.steps} steps
                      {a.note && <span style={{ color: T.dim }}> · {a.note}</span>}
                    </>
                  ) : (
                    "Extracting pricing data..."
                  )}
                </span>
              </div>
            </div>
          );
        })}
        {/* +8 more collapsed */}
        {frame >= agentStart + AGENTS.length * 16 + 10 && (
          <FadeIn delay={agentStart + AGENTS.length * 16 + 10}>
            <div style={{ paddingLeft: 28, color: T.dim, fontSize: 17 }}>
              ... +8 more agents completed
            </div>
          </FadeIn>
        )}
      </div>

      {/* Pricing table */}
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
              {["Competitor", "Starter", "Pro", "Enterprise", ""].map((h, i) => (
                <span
                  key={i}
                  style={{
                    width: i === 0 ? 180 : i === 4 ? 140 : 150,
                    fontSize: 17,
                    fontWeight: 700,
                    color: T.bold,
                  }}
                >
                  {h}
                </span>
              ))}
            </div>
            {PRICING.map((p, i) => {
              const rd = tableStart + 8 + i * 10;
              const op = interpolate(frame, [rd, rd + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    opacity: op,
                    marginBottom: 6,
                    backgroundColor: p.flag ? "rgba(220, 38, 38, 0.06)" : "transparent",
                    padding: "4px 0",
                    borderRadius: 4,
                  }}
                >
                  <span style={{ width: 180, fontSize: 18, color: T.text }}>{p.name}</span>
                  <span style={{ width: 150, fontSize: 18, color: T.subtle }}>{p.starter}</span>
                  <span style={{ width: 150, fontSize: 18, color: T.subtle }}>{p.pro}</span>
                  <span style={{ width: 150, fontSize: 18, color: T.subtle }}>{p.enterprise}</span>
                  <span style={{ width: 140, fontSize: 17, color: T.red, fontWeight: 600 }}>
                    {p.flag ? "⚠️ Undercut" : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      )}

      {/* Summary */}
      {frame >= tableStart + fps * 2.5 && (
        <FadeIn delay={tableStart + fps * 2.5}>
          <div style={{ marginTop: 16 }}>
            <span style={{ fontSize: 19, color: T.text }}>
              15 competitors analyzed. 47 pricing tiers extracted. 3 undercut alerts flagged.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
  );
};
