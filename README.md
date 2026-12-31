# Abundance Simulator

## The problem

People hear two stories at once: that technology will make life abundant, and that it will leave most people behind. Those stories are hard to compare in a spreadsheet. This project turns the tradeoff into one city a visitor can change.

## What I built

Abundance Simulator is a client-side illustration. A visitor makes choices about energy, housing and grid buildout, a household floor, robots, health, public investment, and the workweek. The city morphs among a dark strained scene, a 2026 present, and a sunlit abundant city. Year 10 of the model is 2036.

**Illustration Model — Not a Forecast.**

The score, the gauges, and the funding lines are a teaching tool. They are not a prediction.

## How it works

```mermaid
flowchart TD
  A["Hero: full-bleed abundant city"] -->|Start the seven decisions| B["Backdrop becomes a 2026 cityscape"]
  A -->|Jump straight to Free Play| E["Free-Play Sandbox"]
  A -.->|nav| L["Dream Wall, What's New, Claims, Explore, How It Works, Corrections"]
  B --> C["Guided Mode: 7 decisions"]
  C -->|each choice morphs city and gauges| C
  C --> E
  E -->|presets and all sliders| F["Live results"]
```

1. The hero is a full-bleed abundant city with a welcome card.
2. Starting the decisions shows the present-day city. Seven guided choices set one lever at a time. Back is allowed. The floor step also chooses Cash, Services and tools, or Mix.
3. Free Play unlocks the seven sliders, the floor type, and the presets.
4. The Abundance Score runs from -100 to +100. The city crossfades with `--morph = (score + 100) / 200`. Reduced motion switches without the animation.
5. Results show the score and band, gauges, a day-in-the-life card, warning pills, and how the plan is paid for in year 10. The funding gap is shown and does not lower the score.
6. Other pages cover the Dream Wall, Claims, Explore, How It Works, Corrections, Compare, Objections, and About. What's New stays empty until Robert adds a post.

Settings can be shared with a query string. Challenge this stores a submission for review. The raw IP is not stored.

## Stack

- Next.js App Router and strict TypeScript
- Plain CSS
- Vitest for the model
- Playwright for smoke tests
- Pages stay static. One server route accepts Challenge this submissions into Neon Postgres
- No accounts, analytics, or paid captcha

## What I learned

A single score can make a tradeoff visible, but only if the page also shows what the score leaves out. Cost of Basics, the funding gap, and the Dream Wall sit beside the score so a bright city is not mistaken for a finished plan. The model choices are listed separately from the sourced starting figures.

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

`npm run build` writes a Next.js production build. The end-to-end script starts that server.

## Add a What's New post

Robert Baker writes these notes. The live site ships with none until a post is added.

1. Copy [`content/whats-new/_template.md`](content/whats-new/_template.md) to `content/whats-new/your-slug.md`. The file name becomes the page address `/whats-new/your-slug/`.
2. Fill in the header: `title`, `date` as `YYYY-MM-DD`, `status`, `try`, and `checked`.
3. Write the four sections. Put each source in the text as a Markdown link, for example `[source](https://example.com)`.
4. Run `npm run build`. The build checks the date and the source link, writes `public/feed.xml`, and creates the post page. The welcome card and Free Play then link to the newest post.

Do not name a post file with a leading underscore. Those files are templates and stay unpublished.

## Review a visitor challenge

See [`docs/REVIEWING.md`](docs/REVIEWING.md). Accepted changes go in the same pull request as a file under `content/changelog/`.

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

These compressed images live in [`docs/screenshots`](docs/screenshots). The static export copies `public/` and the built pages, so these files stay out of the deployed site.

![Home page](docs/screenshots/home.jpg)

![Dream Wall](docs/screenshots/dream-wall.jpg)

![Claims](docs/screenshots/claims.jpg)

![Phone ending card](docs/screenshots/phone-ending.jpg)

## Live demo

[https://abundance-simulator.vercel.app/](https://abundance-simulator.vercel.app/)

## License

[MIT](LICENSE).
