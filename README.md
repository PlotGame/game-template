# Build a multiplayer game on Plot

Got an idea for a game friends can play together from their phones or computers? [Plot](https://plot.game/) handles the multiplayer plumbing so you can skip straight to the fun part — and it's free to build, test, and play.

This template gives you a live, connected Plot game out of the box. Vibe code a playable prototype with an AI coding agent in minutes, or clone it locally and start building immediately.

- 🔗 **Instant multiplayer with a link.** Share a link and friends can play as guests right in their browser. No download or email sign-in needed.
- ⚡ **Skip the multiplayer backend.** The Plot SDK gives you parties, player identities, shared state, per-player data, realtime messaging, and a synchronized clock. Reconnects and late joins work automatically. You just build the game.
- 📱 **Every screen can be different.** Everyone plays on their own device, so you can give each player their own view, private info, or controls while keeping the whole group in sync.
- 🚀 **Go from zero to live playtest in minutes.** Point [plot.game/dev](https://plot.game/dev) at your local dev server and test real multiplayer with hot reload. No servers to spin up and no deploy required.
- 🛠️ **Build with whatever you like.** React, TypeScript, and Vite are here as a quick working example, not a requirement. Swap in plain JS, Svelte, Phaser, Three.js, Godot, a Unity web export, or anything else that runs in a browser.

**[Use this template](https://github.com/PlotGame/game-template/generate)** · **[Launch a local game](https://plot.game/dev)** · **[Developer guides](https://docs.plot.game/)** · **[SDK reference](https://docs.plot.game/reference/)**

## Start with a coding agent

This repo is already set up for vibe coding. [`AGENTS.md`](AGENTS.md) and the [agent guide](docs/agents/README.md) show your coding agent how the starter connects to Plot, point it to the live SDK docs at [docs.plot.game](https://docs.plot.game/), and tell it how to spin up a LAN-accessible dev server and hand you a prefilled `plot.game/dev` link so you can jump straight in and play.

Copy this prompt, drop in your idea, and hand it to your agent:

```text
Clone https://github.com/PlotGame/game-template into a new folder for my game.
Read AGENTS.md and docs/README.md. Build a first playable version of my idea.
Run it locally and walk me through testing it with two players on Plot.

My game idea: [describe what players see and do]
```

Already clicked **Use this template** to create your own repo? Open it in your agent and skip the first line.

## Start from the terminal

Prefer to jump into the code yourself? With Git and Node.js 22.12+ installed, clone the starter and spin it up:

```sh
git clone https://github.com/PlotGame/game-template.git my-game
cd my-game
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) to check out the standalone preview, then connect it to a real party below.

## Try live multiplayer in a minute

You don't need to deploy anything or grab a friend just to see Plot in action. You can run a live two-player session in about a minute:

1. Keep your dev server running, open [plot.game/dev](https://plot.game/dev), and paste your `Network` LAN URL (e.g. `http://192.168.x.x:5173`, so phones on your Wi-Fi can join too) or `http://localhost:5173` into **Game URL**.
2. Select **Open Party** → **Start a party**. If **Who’s playing?** appears, confirm your guest profile with **Start party**. Copy the invite link and open it on your phone or in an Incognito window. Select **Join party** if prompted.
3. Close the party panel in the host window and select **Start development game**. Both screens should show **Connected to Plot · 2 players**.
4. Edit [`src/App.tsx`](src/App.tsx) and save. Watch both screens update live inside Plot.

[Testing on phones, reloading, and troubleshooting →](docs/local-development.md)

## Make it yours

The starter just connects to Plot and shows a live player count. Everything else is a blank canvas for your game.

- **Keep the starter or replace everything.** Build on top of React, TypeScript, and Vite, or replace the whole app with your own stack (including a Unity web export). [`src/plot.ts`](src/plot.ts) shows the entire Plot connection in a single small file with no React dependency.
- **Live SDK docs.** API details live at [docs.plot.game](https://docs.plot.game/) instead of inside this repo so they never go out of date. Check the [developer guides](https://docs.plot.game/) and [SDK reference](https://docs.plot.game/reference/) whenever you're ready to add synced state, realtime channels, or shared timers.

### Where to go next

- [Understand the session lifecycle](docs/plot-integration.md) — startup, state ownership, and handling reconnects
- [Build, push, and deploy your game](docs/building-and-deployment.md) — ship a static build to any HTTPS host
- [Get your game listed on Plot](docs/publishing.md) — ready to share your game with players on Plot? Here's how

The template code is [MIT licensed](LICENSE). The Plot SDK has [separate terms](https://docs.plot.game/manual/license).
