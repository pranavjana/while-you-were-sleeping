import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { T } from "./shared/theme";
import { MarketScrape } from "./scenes/MarketScrape";
import { FounderIntel } from "./scenes/FounderIntel";
import { CompetitorPricing } from "./scenes/CompetitorPricing";
import { ProductHunt } from "./scenes/ProductHunt";
import { JournalistDiscovery } from "./scenes/JournalistDiscovery";
import { PressOutreach } from "./scenes/PressOutreach";
import { Monitoring } from "./scenes/Monitoring";
import { Report } from "./scenes/Report";

// 30fps timeline (durations include transition overlap where applicable)
// Transition between Scene 0→1 is a spatial slide-push (15 frames overlap)

export const WhileYouWereSleeping: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={210}>
          <MarketScrape />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={120}>
          <FounderIntel />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={120}>
          <CompetitorPricing />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={150}>
          <ProductHunt />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={120}>
          <JournalistDiscovery />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={120}>
          <PressOutreach />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={120}>
          <Monitoring />
        </TransitionSeries.Sequence>

        <TransitionSeries.Sequence durationInFrames={180}>
          <Report />
        </TransitionSeries.Sequence>


      </TransitionSeries>
    </AbsoluteFill>
  );
};
