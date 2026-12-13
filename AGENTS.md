# Building a Plot game

Start with the creator’s idea. This template defines no genre, visual style,
player count, roles, pacing or game loop. The text, layout, CSS and player
count are disposable diagnostics. Replace them when building the game.

React, TypeScript, npm and Vite are examples. Use any browser-compatible
technology or architecture, including a game engine with a web export. You can
replace every starter file. Keep the game playable in Plot’s browser iframe.

## Start here

1. Read the [docs map](docs/README.md) and [agent guide](docs/agents/README.md).
   Check for game-specific decisions already recorded in this project.
2. Follow [the session walkthrough](docs/plot-integration.md) alongside
   [`src/plot.ts`](src/plot.ts). [`src/main.tsx`](src/main.tsx) starts one
   session per page and [`src/App.tsx`](src/App.tsx) renders the result.
3. Consult the [official guides](https://docs.plot.game/) and
   [live SDK reference](https://docs.plot.game/reference/) for the feature
   you’re implementing. Check the installed package’s types. Resolve version
   differences explicitly. Keep API reference material out of this repo.

## Preserve the integration

- Let Plot manage parties and identity. Use the public SDK for Plot services.
- Register the listeners you need, then `await Plot.ready()` before normal
  play. Rebuild from current state after reload or recovery. Keep standalone
  preview useful without a Plot session.
- Keep secrets out of source, browser bundles, launch URLs and synchronized data.
- Document the creator’s decisions and update commands and paths here when the
  stack changes. Avoid imposing unrequested design constraints on future work.

## Verify changes

In this starter, run `npm ci` on a fresh checkout, `npm run dev` for live edits
and `npm run build` for type checking and bundling. Use the
[two-player test](docs/local-development.md) at [plot.game/dev](https://plot.game/dev)
for multiplayer changes. Report what you tested and any checks still outstanding.
