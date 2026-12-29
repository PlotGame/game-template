# Building a Plot game

For first-party Plot work, read and follow `../Plot.SharedPrivateDocs/AGENTS.md`,
`../Plot.SharedPrivateDocs/docs/Principles.md`, `../Plot.SharedPrivateDocs/docs/Games.md`
and `../Plot.SharedPrivateDocs/docs/Deployment.md`.
If the sibling path is missing, look for the attached Plot.SharedPrivateDocs folder.
Report unavailable guidance or unresolved conflicts. External creators can use this starter without the private checkout.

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
- For avatars or map markers, see [Player icons](https://docs.plot.game/manual/player-icons).
  Key slots by `playerId` and render the latest `icon` and `color` together.
- Register the listeners you need, then `await Plot.ready()` before normal
  play. Rebuild from current state after reload or recovery. Keep standalone
  preview in development only. Preserve the [production launch checks](docs/building-and-deployment.md#check-the-production-build).
- Read [Plot preferences](https://docs.plot.game/manual/game-storage#use-the-players-preferences)
  for volume and, if the game supports both modes, theme. Write only the field
  the player deliberately changes.
- Use [`Plot.gameStorage`](https://docs.plot.game/manual/game-storage) for
  private progress or settings specific to this game. Keep shared round data
  in Game State or Player Data. See the [tutorial example](docs/plot-integration.md#remember-progress-for-this-game).
- Use [`Plot.toolkit.audio()`](docs/plot-integration.md#play-game-audio) for
  reliable browser playback, even for a sound only one player hears. Use the
  same object with a shared start time when players should hear it together.
- Check the [SDK version and fallback guidance](docs/plot-integration.md#speech-to-text-and-ai-generation)
  before adding speech to text or LLM features. Keep the game playable when a player declines recording.
  Check web search and public page access independently after Plot is ready.
  Enable only what the request needs and keep both off for personal information.
- Keep secrets out of source, browser bundles, launch URLs and synchronized data.
- Document the creator’s decisions and update commands and paths here when the
  stack changes. Avoid imposing unrequested design constraints on future work.

## Verify changes

For new first-party games, choose a unique Worker name in [wrangler.jsonc](wrangler.jsonc),
keep the production launch checks, and document the assigned domain and
[Workers Builds settings](docs/building-and-deployment.md#cloudflare-workers-builds).
Run `npm run deploy:check` before handoff. A push to a connected `main` deploys the game.

In this starter, run `npm ci` on a fresh checkout, `npm run dev` for live edits
and `npm run build` for type checking and bundling.

Keep the local dev server bound to a LAN-accessible socket (`server.host: true`
in [`vite.config.ts`](vite.config.ts), or `0.0.0.0` if you switch stacks) so
phones and other computers on the same network can load the game when they join
the Plot party.

To make playtesting effortless, run the dev server, find this machine’s local
LAN IP address (preferring a LAN IP or HTTPS tunnel URL over `localhost`, since
`plot.game/dev` accepts any valid HTTP or HTTPS URL and every device in the
party loads the same address), and give the creator a prefilled
`https://plot.game/dev?...` link with GET parameters set for the game’s URL,
metadata and permissions so they can jump straight in and launch. Consult
[Plot’s local development guide](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters)
for the current GET parameter reference (do not duplicate it here), and follow
[the agent guide](docs/agents/README.md).

Because `https://plot.game` runs over HTTPS, Firefox and Safari (including iOS)
block plain HTTP LAN iframes as mixed content while Chrome, Edge and Brave
allow them after approving Local Network Access. Let the creator know if they
hit this—or ask preemptively when they plan to test on Firefox, Safari or
phones—and offer to set up an optional HTTPS Cloudflare Quick Tunnel for them
using [Plot’s local development guide](https://docs.plot.game/manual/local-development#fixing-mixed-content-blocks-on-lan-http-urls).
Report what you tested and any checks still outstanding.
