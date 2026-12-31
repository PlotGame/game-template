# Building a Plot game

Start with the creator's idea. Choose one action a player can take, what changes
and what each screen should show. The starter's profile and player count are
diagnostics. Replace them with the game. Any stack that runs in Plot's browser
iframe works. First-party contributors should also read the guidance below.

## Before coding

1. Check the [project notes](docs/README.md) for decisions already made. See
   [Your first game](https://docs.plot.game/manual/your-first-game) for setup.
2. Read [how Plot works](https://docs.plot.game/manual/how-plot-games-work).
   Plot owns identity, parties and connectivity. Your game owns the rules.
   Decide who writes each fact and how a late joiner will see it.
3. Use the [feature guide](docs/agents/README.md) to open the relevant pages
   on [docs.plot.game](https://docs.plot.game/). Check signatures in the
   [SDK reference](https://docs.plot.game/reference/) and the installed
   `@plot.game/sdk` types. Flag version differences. Keep API details upstream.

## Build the first interaction

- [`src/main.tsx`](src/main.tsx) starts [one session](src/plot.ts) per page,
  outside the render loop. Replace [`src/App.tsx`](src/App.tsx) and its styles.
  Register listeners before `await Plot.ready()`. Start play after it resolves.
- A solo player can already be connected. Render from current snapshots at
  startup, after recovery and when a friend joins. Never reset a round on join.
- Keep lasting round facts in shared state and private progress in game storage.
  See the [starter walkthrough](docs/plot-integration.md). Keep secrets out of
  the browser, launch URL and synchronized data.
- Keep standalone preview development-only. Preserve the
  [production launch checks](docs/building-and-deployment.md#check-the-production-build)
  even if you change stacks.

## Verify and hand off

Use Node 24 and `npm ci` on a fresh checkout. Run `npm run dev` for live edits.
For a playtest, keep LAN access working and give the creator a
[prefilled workbench link](docs/agents/README.md#play-it-back). Ask before
opening a public tunnel. Run `npm run build` for types, tests and bundling.
Record game-specific decisions, commands, results and any untested paths.

## First-party Plot work only

External creators need only this checkout. For first-party work, first follow
`../Plot.SharedPrivateDocs/AGENTS.md` and its `docs/Principles.md`, `docs/Games.md`
and `docs/Deployment.md`. Check the attached Plot.SharedPrivateDocs folder if
the sibling is missing. Report unavailable guidance or unresolved conflicts.

For a new game, choose a unique [Worker name](wrangler.jsonc), document the
domain and [Workers Builds settings](docs/building-and-deployment.md#cloudflare-workers-builds),
and run `npm run deploy:check` before handoff. Pushing a connected `main` deploys it.
