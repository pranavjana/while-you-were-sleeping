import { StoryStep } from "./TerminalLayout";

const ALL_STEPS = [
  "Map the market",
  "Founder research",
  "Competitor pricing",
  "Product Hunt",
  "Find press",
  "Press outreach",
  "Monitor mentions",
  "Launch report",
];

export function getStorySteps(activeIndex: number): StoryStep[] {
  return ALL_STEPS.map((label, i) => ({
    label,
    status: i < activeIndex ? "done" : i === activeIndex ? "active" : "upcoming",
  }));
}
