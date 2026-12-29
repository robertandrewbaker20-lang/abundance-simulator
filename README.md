# Abundance Simulator

An optimistic, honest picture of a future with abundant AI, solar, batteries, autonomous vehicles, robots, and orbital data centers. Visitors make choices, and a city morphs between a 2026 street, a sunlit abundant city, and a dark dystopia.

**Illustration Model — Not a Forecast.**

The score, the gauges, and the funding lines are a teaching tool. Year 10 of the model is 2036. It is not a prediction.

## Why it exists

People hear two stories at once: that technology will make life abundant, and that it will leave most people behind. Both can be true. Abundance shows up when the gains are shared and when housing and the power grid are actually built. This site lets someone feel that tradeoff in one city, instead of in a spreadsheet.

## How it works

```mermaid
flowchart TD
  A["Hero: full-bleed abundant city"] -->|Start the seven decisions| B["Backdrop becomes a 2026 cityscape"]
  A -->|Jump straight to Free Play| E["Free-Play Sandbox"]
  A -.->|nav| L["Dream Wall, What's New, Claims, Explore, How It Works"]
  B --> C["Guided Mode: 7 decisions"]
  C -->|each choice morphs city and gauges| C
  C --> E
  E -->|presets and all sliders| F["Live results"]
```

1. The hero is a full-bleed abundant city with a frosted welcome card. A short video slot stays empty until a source is configured, so it never shows a broken player.
2. Starting the decisions fades in the present-day photograph: the same spire skyline, elevated rail, and highway as the abundant city and the dystopia.
3. Seven guided choices set one lever at a time, including health. Each choice updates the city and the gauges. Back is allowed. The floor step also chooses Cash, Services and tools, or Mix.
4. Free Play unlocks all seven sliders, the floor type, and five presets.
5. The Abundance Score, from -100 to +100, sets a single CSS variable, `--morph = (score + 100) / 200`. The city crossfades between dystopia, the 2026 present, and abundance. Reduced motion switches without the animation.
6. Results show the score and band, four gauges, a day-in-the-life card, warning pills, and how the plan is paid for in year 10.

Settings can be shared with a query string. Nothing personal is stored.

## Stack

- Next.js App Router and strict TypeScript
- Plain CSS
- Vitest for the model
- Playwright for smoke tests
- Fully client-side. No backend, database, accounts, analytics, or paid services

## Run it locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

`npm run build` writes a static site in `out/`. The end-to-end script serves that folder.

## Add a What's New post

The owner writes these notes. The live site ships with none until a post is added.

1. Copy [`content/whats-new/_template.md`](content/whats-new/_template.md) to `content/whats-new/your-slug.md`. The file name becomes the page address `/whats-new/your-slug/`.
2. Fill in the header: `title`, `date` as `YYYY-MM-DD`, `status`, `try`, and `checked`.
3. Write the four sections. Put each source in the text as a Markdown link, for example `[source](https://example.com)`.
4. Run `npm run build`. The build checks the date and the source link, writes `public/feed.xml`, and creates the post page. The welcome card and Free Play then link to the newest post.

Do not name a post file with a leading underscore. Those files are templates and stay unpublished.

## Tune the model

All ranges, weights, thresholds, presets, guided choices, bands, and warning rules live in [`src/model/config.ts`](src/model/config.ts). [`src/model/compute.ts`](src/model/compute.ts) only reads that file.

Cost of Basics starts from the BLS 2025 essentials basket of $42,321 a year. GDP starts from $33.06 trillion. The score penalties and the cost drops are the calibration that reproduces the published scenario table. Edit the named constants, then run `npm test`. The unit tests lock the preset scores:

| Scenario | Score |
| --- | --- |
| Present Day 2026 | 0 |
| Golden Abundance 2036 | +87 |
| High-Tech Dystopia | -100 |
| Stagnation & Bottlenecks | -100 |
| Services-First Future | +46 |
| All guided choices Stagnate | -67 |
| All guided choices Balanced | -4 |
| All guided choices Bold Abundance | +80 |

## Screenshots

Screenshots of the hero, a guided step, and Free Play in the Golden and Dystopia presets — on desktop and on a phone — are attached to the pull request.

## License

[MIT](LICENSE).
