import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const JOURNALISTS = [
  { name: "Sarah Perez", email: "s.perez@tc.com", pub: "TechCrunch", article: "The rise of autonomous web agents" },
  { name: "James Vincent", email: "j.vincent@verge.com", pub: "The Verge", article: "AI agents are coming for the browser" },
  { name: "Kyle Wiggers", email: "k.wiggers@tc.com", pub: "TechCrunch", article: "Web automation startups raise $200M" },
  { name: "Devin Coldewey", email: "d.coldewey@tc.com", pub: "TechCrunch", article: "Browser Use vs Operator: a comparison" },
];

export const JournalistDiscovery: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Search phase
  const searchEnd = fps * 2;

  // Agent scrape phase
  const agentStart = fps * 2.5;
  const agentCount = Math.floor(
    interpolate(frame, [agentStart, agentStart + fps * 3], [0, 84], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    })
  );

  const tableStart = agentStart + fps * 4;

  return (
    <TerminalLayout
      timestamp="5:20 AM"
      steps={getStorySteps(4)}
      stats={[
        { label: "Contacts found", value: frame >= tableStart ? "112" : `${agentCount}` },
        { label: "Publications", value: frame >= tableStart ? "34" : "..." },
        { label: "Emails extracted", value: frame >= tableStart ? "89" : "..." },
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
            Now let me build a press list. I'll find every tech journalist who wrote about
            AI agents or web automation in the last 90 days — name, email, and publication.
          </span>
        </div>
      </FadeIn>

      {/* Search phase */}
      <FadeIn delay={15}>
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
            <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.search</span>
            <span style={{ color: T.dim, fontSize: 19 }}>x3 queries</span>
          </div>
          <div style={{ paddingLeft: 30, display: "flex", flexDirection: "column", gap: 4 }}>
            {[
              '"tech journalist AI agents article 2026"',
              '"web automation reporter email contact"',
              '"AI infrastructure journalist TechCrunch Verge"',
            ].map((q, i) => {
              const d = 25 + i * 12;
              const op = interpolate(frame, [d, d + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div key={i} style={{ opacity: op, fontSize: 17, color: T.subtle }}>
                  {q}
                </div>
              );
            })}
            <FadeIn delay={searchEnd}>
              <div style={{ color: T.dim, fontSize: 17, marginTop: 6 }}>
                → 84 article URLs surfaced
              </div>
            </FadeIn>
          </div>
        </div>
      </FadeIn>

      {/* Agent phase */}
      {frame >= agentStart && (
        <FadeIn delay={agentStart}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
              <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
              <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.agent</span>
              <span style={{ color: T.dim, fontSize: 19 }}>x84 in parallel (stealth + US proxy)</span>
            </div>
            <div style={{ paddingLeft: 30, display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 17, color: T.dim }}>
                Scraping journalist profiles from bylines and author pages...
              </span>
              <span style={{ fontSize: 18, color: agentCount >= 84 ? T.green : T.subtle }}>
                {agentCount}/84 complete{agentCount >= 84 ? " ✅" : "..."}
              </span>
              {agentCount >= 60 && (
                <span style={{ fontSize: 16, color: T.dim }}>
                  6 agents hit paywalls — extracted public data only
                </span>
              )}
            </div>
          </div>
        </FadeIn>
      )}

      {/* Results table */}
      {frame >= tableStart && (
        <FadeIn delay={tableStart}>
          <div>
            <div style={{ display: "flex", borderBottom: `1px solid ${T.border}`, paddingBottom: 8, marginBottom: 8 }}>
              {["Name", "Email", "Publication", "Recent Article"].map((h, i) => (
                <span
                  key={i}
                  style={{ width: i === 3 ? 400 : i === 1 ? 220 : 180, fontSize: 17, fontWeight: 700, color: T.bold }}
                >
                  {h}
                </span>
              ))}
            </div>
            {JOURNALISTS.map((j, i) => {
              const rd = tableStart + 8 + i * 10;
              const op = interpolate(frame, [rd, rd + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div key={i} style={{ display: "flex", opacity: op, marginBottom: 6 }}>
                  <span style={{ width: 180, fontSize: 17, color: T.text }}>{j.name}</span>
                  <span style={{ width: 220, fontSize: 17, color: T.dim }}>{j.email}</span>
                  <span style={{ width: 180, fontSize: 17, color: T.subtle }}>{j.pub}</span>
                  <span style={{ width: 400, fontSize: 17, color: T.dim }}>"{j.article}"</span>
                </div>
              );
            })}
            {(() => {
              const moreDelay = tableStart + 8 + JOURNALISTS.length * 10 + 10;
              const moreOp = interpolate(frame, [moreDelay, moreDelay + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div style={{ color: T.dim, fontSize: 17, marginTop: 4, opacity: moreOp }}>... +108 more</div>
              );
            })()}
          </div>
        </FadeIn>
      )}

      {/* Summary */}
      {frame >= tableStart + fps * 2 && (
        <FadeIn delay={tableStart + fps * 2}>
          <div style={{ marginTop: 16 }}>
            <span style={{ fontSize: 19, color: T.text }}>
              Contacts found: 112. Publications covered: 34. Emails extracted: 89.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
  );
};
