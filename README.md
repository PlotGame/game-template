# Build a game on Plot

[Plot](https://plot.game/) brings friends into the same game from their phones or computers. You decide what happens on each screen.

- **Invite players with a link.** Guests join in a browser. Nobody has to install your game.
- **Start with multiplayer working.** Plot handles the party, player identity, shared state, realtime messages and a synchronized clock.
- **Play while you build.** Run your code locally and test it together using Plot’s live services. No deployment required.

[Use this template](https://github.com/PlotGame/game-template/generate) · [Launch a local game](https://plot.game/dev) · [Developer guides](https://docs.plot.game/) · [SDK reference](https://docs.plot.game/reference/)

## Start with a coding agent

Copy this prompt, add your idea and give it to your agent.

```text
Clone https://github.com/PlotGame/game-template into a new folder for my game.
Read AGENTS.md and docs/README.md. Build a first playable version of my idea.
Run it locally and walk me through testing it with two players on Plot.

My game idea: [describe what players see and do]
```

Already created your own repo from the template? Open it in your agent and skip the first line. The [agent guide](docs/agents/README.md) points to the live SDK docs and the files that connect the game to Plot.

## Start from the terminal

With Git and Node.js 22.12+ installed, clone your own copy or try the starter directly.

```sh
git clone https://github.com/PlotGame/game-template.git my-game
cd my-game
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) to see the standalone preview.

## Play with two people on one computer

1. Keep the server running. Open [plot.game/dev](https://plot.game/dev) and paste the local address into **Game URL**.
2. Choose **Open Party** → **Start a party**. Copy the invite link and open it in an Incognito window to join as a second guest.
3. Close the party panel in the host window and select **Start development game**. Both windows should show **Connected to Plot · 2 players**.
4. Edit [`src/App.tsx`](src/App.tsx) and save. Watch both screens update.

[Testing on phones, reloading and troubleshooting →](docs/local-development.md)

## Make it yours

The starter shows a connection and a live player count. Everything else is yours to design. Keep React, TypeScript and Vite, or replace the whole app with another web stack, including a Unity web export. [`src/plot.ts`](src/plot.ts) shows the entire Plot integration without React.

- [Understand the session lifecycle](docs/plot-integration.md)
- [Push your code and deploy a web build](docs/building-and-deployment.md)
- [Get your game listed on Plot](docs/publishing.md)

The template code uses the [MIT license](LICENSE). The Plot SDK has [separate terms](https://docs.plot.game/manual/license).
