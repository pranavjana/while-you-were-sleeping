import React from "react";
import { useCurrentFrame } from "remotion";
import { T } from "./theme";

export const BottomBar: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        padding: "12px 32px",
        borderTop: `1px solid ${T.border}`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ color: T.dim, fontSize: 18, fontFamily: T.font }}>{">"}</span>
        <span
          style={{
            display: "inline-block",
            width: 10,
            height: 20,
            backgroundColor: T.text,
            borderRadius: 2,
            opacity: Math.floor(frame / 15) % 2 === 0 ? 0.6 : 0,
          }}
        />
      </div>
      <span style={{ color: T.dimmer, fontSize: 14, fontFamily: T.font }}>esc to interrupt</span>
      <span style={{ fontSize: 24, fontWeight: 800, color: T.dimmer, fontFamily: T.font }}>tf</span>
    </div>
  );
};
