import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { T } from "./shared/theme";
import { Intro } from "./scenes/Intro";
import { DevPrompt } from "./scenes/DevPrompt";
import { MarketScrape } from "./scenes/MarketScrape";
import { FounderIntel } from "./scenes/FounderIntel";
import { CompetitorPricing } from "./scenes/CompetitorPricing";
import { ProductHunt } from "./scenes/ProductHunt";
import { JournalistDiscovery } from "./scenes/JournalistDiscovery";
import { PressOutreach } from "./scenes/PressOutreach";
import { Monitoring } from "./scenes/Monitoring";
import { Report } from "./scenes/Report";
import { GoodMorning } from "./scenes/GoodMorning";
import { Outro } from "./scenes/Outro";

// 30fps timeline (durations include transition overlap where applicable)
// Transition between Scene 0→1 is a spatial slide-push (15 frames overlap)

export const WhileYouWereSleeping: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={150}>
          <Intro />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={210}>
          <DevPrompt />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        <TransitionSeries.Sequence durationInFrames={390}>
          <MarketScrape />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <FounderIntel />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <CompetitorPricing />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <ProductHunt />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <JournalistDiscovery />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <PressOutreach />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={300}>
          <Monitoring />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={360}>
          <Report />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={150}>
          <GoodMorning />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={150}>
          <Outro />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
