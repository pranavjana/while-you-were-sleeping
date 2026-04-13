# While You Were Sleeping

## The Concept

A developer is about to launch their product tomorrow. At 11:45 PM, they type one message: "I'm launching tomorrow. Do my entire launch prep tonight. I'm going to sleep." Then the laptop closes. The video follows their TinyFish agent working through the night — autonomously breaking down the task, scraping, comparing, filling forms, monitoring — all told through timestamped queries on a near-white terminal screen. The developer never types another word.

The audience pieces together what's happening: this agent is doing a week of launch prep in a single night. Each scene shows a different TinyFish capability at a scale no human could match. By 7 AM, everything is ready.

No voiceover. No explanation. Just timestamps, queries, and results.

## The Vibe

Quiet. Relentless. Inhuman in the best way.

The screen is minimal — off-white background, monospace text, timestamps in the corner. The pacing starts slow (the developer is still awake) and accelerates through the night as the agent takes over. By 3 AM the queries are firing faster than any person could type them. The agent doesn't sleep, doesn't pause, doesn't get tired.

The emotional weight comes from the sheer accumulation. The audience watches the numbers climb: 200 pages scraped, 47 competitors mapped, 112 contacts found, 30 forms submitted. By morning it's undeniable — this is what agents are for.

## What This Demonstrates

Without ever saying it directly, the video shows all four TinyFish APIs and every key advantage:

1. **Fetch API** (Scene 1, 3): Batch URL extraction, 10+ pages in one call, clean structured output
2. **Agent API** (Scene 2, 4, 5, 6): Natural language goals on real websites, form filling, multi-step workflows
3. **Search API** (Scene 5, 6): Finding URLs programmatically, feeding results into agents
4. **Browser API** (Scene 4): Direct browser control for complex interactions

And the advantages the boss asked for:
- **Scale**: 200 pages, 50 competitors, 30 forms — not one at a time, all at once
- **API chaining**: Search finds URLs → Fetch pulls content → Agent acts on it
- **Things humans can't do**: overnight monitoring, 30 personalized form fills, real-time multi-site tracking
- **Stealth + proxy**: bot-protected sites (LinkedIn, Product Hunt) handled seamlessly

---

## The Script

### Intro (6 seconds)

Black screen. Text fades in, centered:

> The night before launch.

Holds for 3 seconds. Fades to the terminal screen.

---

### Scene 0: "The prompt" — 11:45 PM

The developer types one message before bed. This is the only thing they type in the entire video. Everything after this is the agent working autonomously.

**Query:**
```
I'm launching my company Argon tomorrow. I need you to do my entire launch prep tonight. Map the competitive landscape, figure out our pricing position, get the Product Hunt submission ready, build a press list and pitch them, and monitor everything once we go live. I'm going to sleep — have it all ready by 7 AM.
```

The cursor blinks. Then the agent responds:

```
Got it. Starting now. I'll have a full report by morning.
```

The developer closes the laptop. Screen goes dark for a beat. Then the timestamp appears: **11:47 PM** — and the agent gets to work.

---

### Scene 1: "Map the market" — 11:47 PM

The agent breaks down the first task on its own. No human input from here on.

**Query (agent's internal reasoning):**
```
Starting with competitive landscape. Scraping every company in the YC W25 batch — extracting company name, one-line description, pricing model, and whether they have a public API. Return as JSON.
```

**What we see:**
- The query being typed
- A Fetch API call firing — `POST api.fetch.tinyfish.ai` with 10 URLs at a time
- Results streaming in: structured JSON rows appearing one by one
- A counter in the corner: `12/200... 48/200... 127/200...`

**Result preview:**
```json
[
  { "name": "AcmeCo", "description": "AI code review", "pricing": "freemium", "public_api": true },
  { "name": "Beacon", "description": "Sales intelligence", "pricing": "enterprise", "public_api": false },
  ...
]
```

**What it shows:** Fetch API batch processing. 200+ pages. Structured extraction at scale.

**APIs used:** Fetch (batch 10 URLs per call, 20 sequential batches)

---

### Scene 2: "Go deeper" — 11:52 PM

The agent chains into the next task without being asked — the developer set up a pipeline.

**Query:**
```
For each company in the AI infrastructure segment, find the founders' LinkedIn profiles. Extract: name, current role, previous company, and follower count. Use stealth mode.
```

**What we see:**
- The agent filtering the 200 results down to ~35 AI infra companies
- Stealth browser sessions spinning up
- LinkedIn profiles being scraped, data appearing in a clean table
- `browser_profile: "stealth"` and `proxy_config: { country_code: "US" }` visible in the call

**What it shows:** Agent API with stealth mode on bot-protected sites. Search → Agent chain. The agent made a filtering decision on its own.

**APIs used:** Agent (stealth + proxy), chained from Scene 1 output

---

### Scene 3: "Know the enemy" — 12:30 AM

**Query:**
```
Pull the pricing page from our 15 closest competitors. Extract every tier: name, monthly price, annual price, and feature list. Flag any tier that undercuts us by more than 20%.
```

**What we see:**
- 15 agent runs launching in parallel (visible as concurrent progress streams)
- Results populating a comparison table
- Red flags appearing next to 3 competitors who undercut on price
- Clean structured output

**Result preview:**
```json
{
  "competitors_analyzed": 15,
  "pricing_tiers_extracted": 47,
  "undercut_alerts": [
    { "competitor": "RivalCo", "their_price": 29, "our_price": 49, "delta": "-40%" },
    { "competitor": "CheapBot", "their_price": 19, "our_price": 49, "delta": "-61%" }
  ]
}
```

**What it shows:** 15 concurrent Agent runs. Structured comparison with business logic. Batch async endpoint.

**APIs used:** Agent (15 concurrent via `/run-async`), Fetch for pricing pages

---

### Scene 4: "Prepare the launch" — 1:15 AM

**Query:**
```
Go to producthunt.com. Fill out the product submission form:
- Name: "Argon"  
- Tagline: "Ship faster than your competitors can copy you"
- Description: [first 300 chars from our landing page]
- Topics: Developer Tools, AI, Productivity
- Schedule launch for April 15 at 12:01 AM PST.
```

**What we see:**
- A browser session opening Product Hunt
- The agent navigating the submission flow
- Form fields being filled automatically
- The schedule date picker being set
- Confirmation screen

**What it shows:** Browser API / Agent on a real authenticated site. Multi-step form workflow. The agent handles dynamic UI elements (date pickers, dropdowns, file uploads).

**APIs used:** Agent (stealth — Product Hunt has bot detection)

---

### Scene 5: "Find the press" — 2:00 AM

**Query:**
```
Search for every tech journalist who published an article about "AI infrastructure" or "web automation" or "AI agents" in the last 90 days. For each, extract: full name, email, publication, article title, and date. Return max 100 results.
```

**What we see:**
- Search API firing: `GET api.search.tinyfish.ai?query=...`
- Results feeding into Agent runs that scrape each journalist's profile
- A contact list building in real-time
- Counter: `23/100... 67/100... 100/100`

**Result preview:**
```
Contacts found: 112
Publications covered: 34
Emails extracted: 89
Most active: TechCrunch (12 articles), The Verge (8), Ars Technica (7)
```

**What it shows:** Search → Agent pipeline. Scale (100 journalist profiles scraped). The agent found 112 even though we asked for 100 — it found multiple contacts at some publications.

**APIs used:** Search API → Agent API (100 concurrent runs)

---

### Scene 6: "Make first contact" — 3:20 AM

This is the scene where the scale becomes undeniable.

**Query:**
```
For the top 30 journalists by relevance, find their publication's tip submission form or contact page. Fill out each form with a personalized pitch that references their most recent article. Mention our launch date: April 15.
```

**What we see:**
- 30 browser sessions launching simultaneously
- Each one navigating to a different publication's contact form
- Forms being filled with different text (personalized per journalist)
- Confirmation screens stacking up
- Counter: `Forms submitted: 8... 17... 24... 30 ✓`

**What it shows:** 30 concurrent Agent runs with personalization. Each form is different (different sites, different fields, different layouts). The agent adapts to each one. This would take a human a full day. The agent did it in 12 minutes.

**APIs used:** Agent (30 concurrent, stealth + proxy), chained from Scene 5 output

---

### Scene 7: "Watch everything" — 4:45 AM

**Query:**
```
Monitor these sources every 15 minutes until 9 AM:
- Hacker News front page and /new
- Reddit r/programming, r/artificial, r/SaaS
- Twitter/X search for "Argon" OR "argon.dev"
- Product Hunt upcoming page

Flag any mention of our product name or direct competitors. Classify sentiment as positive, neutral, or negative.
```

**What we see:**
- Multiple agent runs on a loop
- A live feed of mentions appearing (mostly empty at 4 AM, building by 6 AM)
- Sentiment tags: 🟢 positive, 🟡 neutral, 🔴 negative
- The monitoring feels alive — the agent is awake while the world sleeps

**What it shows:** Scheduled/recurring agent runs. Multi-site monitoring. Sentiment classification. Always-on capability. The agent doesn't sleep.

**APIs used:** Agent (recurring runs), Search API, Fetch API

---

### Scene 8: "The report" — 6:30 AM

The agent compiles everything it did overnight. No new query — just the output appearing.

**What we see (the text scrolls up slowly):**

```
── Launch Readiness Report ──────────────────────

Market Analysis
  Companies scraped:     217
  AI infra competitors:   35
  Pricing tiers mapped:   47
  Undercut alerts:         3

Press Outreach
  Journalists found:     112
  Emails extracted:       89
  Tip forms submitted:    30
  Personalized pitches:   30

Product Hunt
  Submission:        Complete
  Scheduled:         April 15, 12:01 AM PST

Monitoring (active)
  Sources watched:     7
  Mentions found:      4
  Sentiment:           3 positive, 1 neutral

Time elapsed: 6h 43m
Agent runs completed: 312
Pages processed: 4,847

Ready to launch.
```

**What it shows:** The payoff. Every number is earned — the audience watched it happen. The scale is undeniable. One agent. One night. 4,847 pages. 312 runs.

---

### Scene 9: "Good morning" — 7:00 AM

The terminal is gone. We see a phone on a nightstand. Morning light.

A notification slides in:

> **TinyFish Agent** — 7:00 AM  
> Good morning. You're ready to launch.

Holds for 3 seconds.

---

### Outro (5 seconds)

TinyFish logo fades in. Below it:

> The web, wired for agents.

---

## Recording Guide

### What to record in the Playground (visual browser preview)
- **Scene 4** (Product Hunt form fill) — watching the agent navigate and fill the form is the visual hero moment
- **Scene 6** (30 journalist forms) — the simultaneous browser sessions are visually overwhelming in the best way

### What to record in the CLI (shows speed and scale)
- **Scene 1** (YC batch scrape) — streaming JSON output, counter climbing
- **Scene 3** (competitor pricing) — 15 concurrent streams
- **Scene 5** (journalist search) — Search → Agent pipeline visible

### What to build as motion graphics
- **Scene 8** (the report) — this is the Remotion scene, text scrolling up with the numbers
- **Scene 9** (phone notification) — simple, clean
- **Timestamps** — the clock in the corner advancing through the night
- **Counters** — the running totals (pages scraped, forms filled) accumulating

### Recording tips
- Bump terminal font to 20pt
- Use `--pretty` flag on all CLI recordings
- Dismiss cookie banners before recording
- Record each scene separately — editors will cut between them
- For the playground, show the browser preview panel prominently
- The clock/timestamps will be added in post — just record the raw queries and outputs

---

## Scene-by-Scene API Usage

| Scene | Time | Primary API | Secondary API | Concurrent Runs |
|-------|------|-------------|---------------|-----------------|
| 1 | 11:47 PM | Fetch | — | 20 batches of 10 |
| 2 | 11:52 PM | Agent (stealth) | Search | 35 |
| 3 | 12:30 AM | Agent | Fetch | 15 |
| 4 | 1:15 AM | Agent (stealth) | Browser | 1 |
| 5 | 2:00 AM | Search | Agent | 100 |
| 6 | 3:20 AM | Agent (stealth) | — | 30 |
| 7 | 4:45 AM | Agent | Search, Fetch | recurring |
| 8 | 6:30 AM | — (summary) | — | — |

**Total across all scenes:** ~312 agent runs, ~4,847 pages processed, 4 APIs used.
