import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const CYCLES = [
  { time: "5:00 AM", cycle: 2, mentions: 0 },
  { time: "5:15 AM", cycle: 3, mentions: 0 },
  { time: "5:30 AM", cycle: 4, mentions: 0 },
  { time: "5:45 AM", cycle: 5, mentions: 1 },
  { time: "6:00 AM", cycle: 6, mentions: 1 },
  { time: "6:15 AM", cycle: 7, mentions: 2 },
];

const MENTIONS = [
  { time: "5:45 AM", sentiment: "🟢", source: "r/SaaS", text: '"Big Fish looks interesting, anyone tried it?"' },
  { time: "6:00 AM", sentiment: "🟢", source: "HN /newest", text: '"Show HN: Big Fish — ship faster than competitors can copy"' },
  { time: "6:15 AM", sentiment: "🟢", source: "Twitter", text: '@devtools_daily: "keeping an eye on Big Fish launch tmrw"' },
  { time: "6:15 AM", sentiment: "🟡", source: "Reddit", text: '"another AI dev tool?" (neutral)' },
];

export const Monitoring: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <TerminalLayout
      timestamp="6:10 AM"
      steps={getStorySteps(6)}
      stats={[
        { label: "Sources", value: "7" },
        { label: "Mentions", value: frame >= fps * 2.5 ? "4" : frame >= fps * 2 ? "1" : "0" },
        { label: "Sentiment", value: frame >= fps * 3 ? "3+ 1~" : "..." },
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
            Everything's submitted. I'll monitor HN, Reddit, Twitter, and Product Hunt
            every 15 minutes until morning. I'll flag any mentions of "Big Fish" or competitors.
          </span>
        </div>
      </FadeIn>

      {/* Search calls */}
      <FadeIn delay={20}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span style={{ color: T.accent, fontSize: 19 }}>▶</span>
            <span style={{ color: T.accent, fontSize: 19, fontWeight: 600 }}>tinyfish.search</span>
            <span style={{ color: T.dim, fontSize: 19 }}>monitoring loop — cycle 1</span>
          </div>
          <div style={{ paddingLeft: 30, display: "flex", flexDirection: "column", gap: 3 }}>
            {[
              '"Big Fish" site:news.ycombinator.com',
              '"Big Fish" site:reddit.com/r/programming',
              '"Big Fish" site:x.com',
              '"Big Fish" site:producthunt.com',
            ].map((q, i) => (
              <div key={i} style={{ fontSize: 17, color: T.dim }}>{q}</div>
            ))}
            <div style={{ color: T.dim, fontSize: 17, marginTop: 4 }}>→ No mentions yet.</div>
          </div>
        </div>
      </FadeIn>

      {/* Time cycles */}
      <div style={{ paddingLeft: 0, display: "flex", flexDirection: "column", gap: 4, marginBottom: 20 }}>
        {CYCLES.map((c, i) => {
          const d = fps * 0.8 + i * 8;
          const op = interpolate(frame, [d, d + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.exp),
          });
          return (
            <div key={i} style={{ opacity: op, display: "flex", gap: 12, fontSize: 17 }}>
              <span style={{ color: T.dim, width: 80 }}>{c.time}</span>
              <span style={{ color: T.dim }}>cycle {c.cycle}</span>
              <span style={{ color: c.mentions > 0 ? T.green : T.dim }}>
                {c.mentions > 0 ? `${c.mentions} mention${c.mentions > 1 ? "s" : ""} found` : "no mentions"}
                {c.mentions > 0 ? " 🟢" : ""}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mention feed */}
      {frame >= fps * 2 && (
        <FadeIn delay={fps * 2}>
          <div
            style={{
              borderTop: `1px solid ${T.border}`,
              paddingTop: 14,
            }}
          >
            <div style={{ color: T.bold, fontSize: 18, fontWeight: 600, marginBottom: 10 }}>
              Mention Feed
            </div>
            {MENTIONS.map((m, i) => {
              const d = fps * 2.3 + i * 6;
              const op = interpolate(frame, [d, d + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.out(Easing.exp),
              });
              return (
                <div key={i} style={{ opacity: op, display: "flex", gap: 10, fontSize: 17, marginBottom: 8 }}>
                  <span style={{ color: T.dim, width: 80, flexShrink: 0 }}>{m.time}</span>
                  <span style={{ fontSize: 19 }}>{m.sentiment}</span>
                  <span style={{ color: T.accent, fontWeight: 600, width: 100, flexShrink: 0 }}>{m.source}</span>
                  <span style={{ color: T.subtle }}>{m.text}</span>
                </div>
              );
            })}
          </div>
        </FadeIn>
      )}

      {/* Summary */}
      {frame >= fps * 3.5 && (
        <FadeIn delay={fps * 3.5}>
          <div style={{ marginTop: 16 }}>
            <span style={{ fontSize: 19, color: T.text }}>
              Monitoring active. 7 sources. 4 mentions found. Sentiment: 3 positive, 1 neutral.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
  );
};
