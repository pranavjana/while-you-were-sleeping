import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TerminalLayout } from "../shared/TerminalLayout";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const SUBAGENTS = [
  { label: "press-1 — techcrunch.com/tips", steps: 12, note: "" },
  { label: "press-2 — theverge.com/contact", steps: 8, note: "" },
  { label: "press-3 — arstechnica.com/tips", steps: 15, note: "" },
  { label: "press-4 — venturebeat.com/contact", steps: 9, note: "" },
  { label: "press-5 — wired.com/tips", steps: 11, note: "" },
  { label: "press-6 — theinformation.com/tips", steps: 18, note: "hit CAPTCHA, retried" },
  { label: "press-7 — mashable.com/contact", steps: 7, note: "" },
];

export const PressOutreach: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const agentStart = fps * 0.5;
  const pitchStart = fps * 2;
  const counterStart = fps * 0.8;
  const formCount = Math.floor(
    interpolate(frame, [counterStart, counterStart + fps * 2.5], [0, 30], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.exp),
    })
  );

  return (
    <TerminalLayout
      timestamp="5:45 AM"
      steps={getStorySteps(5)}
      stats={[
        { label: "Forms submitted", value: `${formCount}/30`, color: formCount >= 30 ? T.green : undefined },
        { label: "Personalized", value: `${formCount}/30` },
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
            Let me reach out to the top 30 journalists. I'll find each publication's tip
            form and fill it with a personalized pitch referencing their latest article.
          </span>
        </div>
      </FadeIn>

      {/* Subagent list */}
      <div style={{ paddingLeft: 4, display: "flex", flexDirection: "column", gap: 0, marginBottom: 12 }}>
        {SUBAGENTS.map((a, i) => {
          const d = agentStart + i * 5;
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
                      {a.steps} steps · form submitted
                      {a.note && ` · ${a.note}`}
                    </>
                  ) : (
                    "Filling tip form with personalized pitch..."
                  )}
                </span>
              </div>
            </div>
          );
        })}
        <FadeIn delay={agentStart + SUBAGENTS.length * 5 + 5}>
          <div style={{ paddingLeft: 28, color: T.dim, fontSize: 17 }}>
            ... +23 more agents completed
          </div>
        </FadeIn>

      </div>

      {/* Sample pitch — plain terminal text, no highlight */}
      {frame >= pitchStart && (
        <FadeIn delay={pitchStart}>
          <div style={{ paddingLeft: 28, marginBottom: 16 }}>
            <div style={{ color: T.dim, fontSize: 16, marginBottom: 4 }}>
              Sample pitch (Agent 1 → techcrunch.com/tips):
            </div>
            <div style={{ fontSize: 17, color: T.subtle, lineHeight: 1.7 }}>
              Hi Sarah — I read your piece "The rise of autonomous web agents"
            </div>
            <div style={{ fontSize: 17, color: T.subtle, lineHeight: 1.7 }}>
              and wanted to share Big Fish, launching April 15 on Product Hunt.
            </div>
            <div style={{ fontSize: 17, color: T.subtle, lineHeight: 1.7 }}>
              We built infrastructure that lets agents use the entire web.
            </div>
            <div style={{ fontSize: 17, color: T.subtle, lineHeight: 1.7 }}>
              Would love to get on your radar for the launch.
            </div>
          </div>
        </FadeIn>
      )}

      {/* Summary */}
      {formCount >= 30 && (
        <FadeIn delay={counterStart + fps * 2.5 + 5}>
          <div>
            <span style={{ fontSize: 19, color: T.text }}>
              30 tip forms submitted. 30 personalized pitches. 12 minutes total.
            </span>
          </div>
        </FadeIn>
      )}
    </TerminalLayout>
  );
};
