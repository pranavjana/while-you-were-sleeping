import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from "remotion";
import { BottomBar } from "../shared/BottomBar";
import { FadeIn } from "../shared/FadeIn";
import { T } from "../shared/theme";
import { getStorySteps } from "../shared/storySteps";
import { ThinkingIcon } from "../shared/ThinkingIcon";

const STEPS = [
  { text: "Navigate to product submission page", target: "nav" },
  { text: 'Click "New Product"', target: "nav" },
  { text: 'Input product name: "Big Fish"', target: "name" },
  { text: 'Input tagline: "Ship faster than your competitors can copy you"', target: "tagline" },
  { text: "Paste description from landing page", target: "desc" },
  { text: "Select topics: Developer Tools, AI, Productivity", target: "tags" },
  { text: "Set launch date — open date picker", target: "nav" },
  { text: "Select April 15", target: "nav" },
  { text: "Set time to 12:01 AM PST", target: "nav" },
  { text: null, target: "nav" }, // error
  { text: "Re-submit with correct timezone", target: "nav" },
  { text: 'Click "Schedule Launch"', target: "nav" },
  { text: "Verify confirmation page", target: "nav" },
];

// Fish cursor positions for each step (x%, y% within the PH form)
const FISH_POSITIONS: Record<string, { x: number; y: number }> = {
  nav: { x: 70, y: 8 },
  name: { x: 55, y: 22 },
  tagline: { x: 55, y: 32 },
  desc: { x: 55, y: 58 },
  tags: { x: 55, y: 72 },
};

// Form field fill state based on current step
const getFormState = (stepIndex: number) => ({
  name: stepIndex >= 2 ? "Big Fish" : "",
  tagline: stepIndex >= 3 ? "Ship faster than your competitors can copy you" : "",
  link: stepIndex >= 4 ? "https://bigfish.dev" : "",
  desc: stepIndex >= 4 ? "Big Fish is web infrastructure for AI agents. We give agents a browser foundation to operate 100% of the web — not just the 8% with APIs." : "",
  tags: stepIndex >= 5 ? ["Developer Tools", "AI", "Productivity"] : [],
});

export const ProductHunt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepSpacing = 16;
  const stepsStart = 25;

  // Current step index
  const currentStep = Math.min(
    Math.floor(
      interpolate(frame, [stepsStart, stepsStart + STEPS.length * stepSpacing], [0, STEPS.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    ),
    STEPS.length - 1
  );

  const formState = getFormState(currentStep);
  const currentTarget = STEPS[Math.min(currentStep, STEPS.length - 1)]?.target || "nav";
  const fishPos = FISH_POSITIONS[currentTarget] || FISH_POSITIONS.nav;

  // Smooth fish movement
  const fishX = interpolate(frame % (stepSpacing * 2), [0, stepSpacing], [fishPos.x - 2, fishPos.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });
  const fishY = interpolate(frame % (stepSpacing * 2), [0, stepSpacing], [fishPos.y - 3, fishPos.y], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.exp),
  });

  // Fish bob animation
  const fishBob = Math.sin(frame * 0.12) * 3;

  // PH panel slides in after step 1 completes (step 0 = "Navigate to submission page")
  const phPanelStart = stepsStart + stepSpacing * 1 + 10; // after first step done
  const phPanelEnd = phPanelStart + fps * 0.8;
  const showPH = frame >= phPanelStart;

  // Terminal width shrinks from full to 40% as PH slides in
  const terminalWidth = interpolate(
    frame,
    [phPanelStart, phPanelEnd],
    [100, 40],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
  );

  // PH panel slides from right
  const phSlideX = interpolate(
    frame,
    [phPanelStart, phPanelEnd],
    [100, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.exp) }
  );
  const phOpacity = interpolate(
    frame,
    [phPanelStart, phPanelStart + 15],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#e8e5e0", fontFamily: T.font }}>
      <div style={{ width: "100%", height: "100%", display: "flex", padding: "32px 40px", gap: 20 }}>

        {/* Left column — timestamp + steps + stats */}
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
          <span style={{ fontSize: 42, fontWeight: 700, color: T.sidebarText, letterSpacing: -1, whiteSpace: "nowrap" }}>
            4{Math.floor(frame / 20) % 2 === 0 ? ":" : "\u00A0"}55{"\u00A0"}AM
          </span>

          {/* Step progress */}
          <div style={{ display: "flex", flexDirection: "column", gap: 0, width: "100%", paddingLeft: 10 }}>
            {getStorySteps(3).map((step, i) => {
              const isDone = step.status === "done";
              const isActive = step.status === "active";
              const isLast = i === 7;
              return (
                <div key={i} style={{ display: "flex", gap: 12, position: "relative" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 20, flexShrink: 0 }}>
                    <div
                      style={{
                        width: isDone ? 14 : isActive ? 16 : 10,
                        height: isDone ? 14 : isActive ? 16 : 10,
                        borderRadius: "50%",
                        backgroundColor: isDone ? T.green : isActive ? T.accent : T.sidebarDimmer,
                        border: isActive ? `2px solid ${T.accent}` : "none",
                        marginTop: 4,
                        flexShrink: 0,
                      }}
                    />
                    {!isLast && (
                      <div style={{ width: 2.5, flex: 1, minHeight: 20, backgroundColor: isDone ? T.green : T.sidebarDimmer }} />
                    )}
                  </div>
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: isActive ? 700 : 400,
                      color: isDone ? T.sidebarDim : isActive ? T.sidebarText : T.sidebarDimmer,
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

          {/* Stats */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", paddingLeft: 12, borderTop: `1px solid ${T.sidebarBorder}`, paddingTop: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ fontSize: 11, color: T.sidebarDim, textTransform: "uppercase", letterSpacing: 0.5 }}>Steps</span>
              <span style={{ fontSize: 20, fontWeight: 700, color: T.sidebarText, fontFamily: T.font }}>
                {Math.min(currentStep + 1, 14)}/14
              </span>
            </div>
          </div>
        </div>

        {/* Middle — terminal with agent steps */}
        <div
          style={{
            width: `${terminalWidth}%`,
            display: "flex",
            flexDirection: "column",
            backgroundColor: T.bg,
            borderRadius: 16,
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
            transition: "width 0.01s",
          }}
        >
          {/* Title bar */}
          <div style={{ display: "flex", alignItems: "center", padding: "12px 18px", backgroundColor: "#333", borderBottom: `1px solid ${T.border}`, gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#666" }} />
            <span style={{ marginLeft: 12, color: T.dim, fontSize: 16 }}>tinyfish agent</span>
          </div>

          {/* Steps */}
          <div style={{ flex: 1, padding: "20px 20px 0 20px", overflow: "hidden" }}>
            {frame < 20 && (
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <ThinkingIcon size={16} />
                <span style={{ fontSize: 15, color: T.dim }}>Thinking...</span>
              </div>
            )}

            <FadeIn delay={0}>
              <div style={{ marginBottom: 14 }}>
                <span style={{ fontSize: 17, color: T.text, lineHeight: 1.5 }}>
                  Time to get the Product Hunt submission ready.
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={15}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                <span style={{ color: T.accent, fontSize: 16 }}>▶</span>
                <span style={{ color: T.accent, fontSize: 16, fontWeight: 600 }}>tinyfish.agent</span>
                <span style={{ color: T.dim, fontSize: 16 }}>producthunt.com (stealth)</span>
              </div>
            </FadeIn>

            <div style={{ paddingLeft: 4, display: "flex", flexDirection: "column", gap: 3 }}>
              {STEPS.map((step, i) => {
                const d = stepsStart + i * stepSpacing;
                const op = interpolate(frame, [d, d + 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.exp),
                });

                const isComplete = frame >= d + stepSpacing;
                const isRunning = op > 0 && !isComplete;
                const spinChars = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
                const spin = spinChars[Math.floor(frame / 3) % spinChars.length];

                if (step.text === null) {
                  return (
                    <div key={i} style={{ opacity: op, display: "flex", gap: 8, fontSize: 16, lineHeight: 1.8 }}>
                      <span style={{ color: T.red, width: 18, textAlign: "center", flexShrink: 0 }}>✗</span>
                      <span style={{ color: T.red }}>Date format rejected — reselecting</span>
                    </div>
                  );
                }

                return (
                  <div key={i} style={{ opacity: op, display: "flex", gap: 8, fontSize: 16, lineHeight: 1.8 }}>
                    <span style={{ color: isComplete ? T.green : T.accent, width: 18, textAlign: "center", flexShrink: 0, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                      {isComplete ? "✓" : isRunning ? spin : "·"}
                    </span>
                    <span style={{ color: isComplete ? T.dim : T.text }}>
                      Step {i < 10 ? i + 1 : i} — {step.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <BottomBar />
        </div>

        {/* Right — Product Hunt form mockup with fish cursor (slides in after step 1) */}
        {showPH && (
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#ffffff",
            borderRadius: 16,
            border: `1px solid ${T.border}`,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.06)",
            position: "relative",
            opacity: phOpacity,
            transform: `translateX(${phSlideX}%)`,
          }}
        >
          {/* PH nav bar */}
          <div style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: "1px solid #eee", gap: 16 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, backgroundColor: "#ff6154", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 19, fontWeight: 800 }}>P</span>
            </div>
            <span style={{ color: "#999", fontSize: 16 }}>Search ( ⌘ + k )</span>
            <div style={{ flex: 1 }} />
            {["Best Products", "Launches", "News", "Forums"].map((t) => (
              <span key={t} style={{ color: "#444", fontSize: 16, fontFamily: T.display }}>{t}</span>
            ))}
            <div style={{ padding: "6px 14px", border: "1px solid #ddd", borderRadius: 8, fontSize: 16, color: "#444" }}>
              + Submit
            </div>
          </div>

          {/* PH form body */}
          <div style={{ flex: 1, padding: "28px 32px", overflow: "hidden" }}>
            <div style={{ fontFamily: T.display }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, color: "#1a1a1a", marginBottom: 4 }}>
                Tell us more about this launch
              </h2>
              <p style={{ fontSize: 16, color: "#888", marginBottom: 24 }}>
                We'll need its name, tagline, links, launch tags, and description.
              </p>

              {/* Name field */}
              <PHField
                label="Name of the launch"
                value={formState.name}
                placeholder="Products"
                charCount={`${formState.name.length}/40`}
                isActive={currentTarget === "name"}
              />

              {/* Tagline field */}
              <PHField
                label="Tagline"
                value={formState.tagline}
                placeholder="Concise and descriptive tagline for the launch"
                charCount={`${formState.tagline.length}/60`}
                isActive={currentTarget === "tagline"}
              />

              {/* Link */}
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>Links</span>
                <div style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 16, color: formState.link ? "#1a1a1a" : "#bbb" }}>
                  {formState.link || "https://"}
                </div>
              </div>

              {/* Description */}
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>Description</span>
                <div
                  style={{
                    padding: "10px 12px",
                    border: `1px solid ${currentTarget === "desc" ? T.accent : "#ddd"}`,
                    borderRadius: 8,
                    fontSize: 16,
                    color: formState.desc ? "#1a1a1a" : "#bbb",
                    minHeight: 60,
                    lineHeight: 1.5,
                  }}
                >
                  {formState.desc || "Highlight what's new or unique about your launch."}
                </div>
              </div>

              {/* Tags */}
              <div style={{ marginBottom: 20 }}>
                <span style={{ fontSize: 16, fontWeight: 600, color: "#333", display: "block", marginBottom: 6 }}>Launch tags</span>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {formState.tags.length > 0
                    ? formState.tags.map((tag) => (
                        <span
                          key={tag}
                          style={{
                            padding: "4px 10px",
                            backgroundColor: "#f0f0f0",
                            borderRadius: 6,
                            fontSize: 12,
                            color: "#444",
                          }}
                        >
                          {tag}
                        </span>
                      ))
                    : (
                      <div style={{ padding: "8px 12px", border: "1px solid #ddd", borderRadius: 8, fontSize: 16, color: "#bbb", width: "100%" }}>
                        Select a launch tag
                      </div>
                    )}
                </div>
              </div>
            </div>
          </div>

          {/* Fish cursor — floating around clicking things */}
          <Img
            src={staticFile("tiny8.svg")}
            style={{
              position: "absolute",
              width: 36,
              height: 36,
              left: `${fishX}%`,
              top: `calc(${fishY}% + ${fishBob}px)`,
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.15))",
              pointerEvents: "none",
              transition: "left 0.3s ease, top 0.3s ease",
            }}
          />
        </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

const PHField: React.FC<{
  label: string;
  value: string;
  placeholder: string;
  charCount: string;
  isActive: boolean;
}> = ({ label, value, placeholder, charCount, isActive }) => (
  <div style={{ marginBottom: 20 }}>
    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
      <span style={{ fontSize: 16, fontWeight: 600, color: "#333" }}>{label}</span>
      <span style={{ fontSize: 12, color: "#bbb" }}>{charCount}</span>
    </div>
    <div
      style={{
        padding: "8px 12px",
        border: `1px solid ${isActive ? T.accent : "#ddd"}`,
        borderRadius: 8,
        fontSize: 17,
        color: value ? "#1a1a1a" : "#bbb",
        backgroundColor: isActive ? "#fff8f5" : "white",
      }}
    >
      {value || placeholder}
    </div>
  </div>
);
