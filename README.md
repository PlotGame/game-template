# Build a game on Plot

Start with one player and invite friends with a link. [Plot](https://plot.game/)
handles player identity, parties and synchronization. You decide what each
player sees and does on their phone or computer.

**[Use this template](https://github.com/PlotGame/game-template/generate)** · **[Your first game](https://docs.plot.game/manual/your-first-game)** · **[Developer guides](https://docs.plot.game/)** · **[SDK reference](https://docs.plot.game/reference/)**

## Start with a coding agent

Create a repo with **Use this template**, open it in your coding agent and
give it a prompt like this one.

```text
Read AGENTS.md and docs/agents/README.md. Use the live guides at docs.plot.game
for the features you need. Build the smallest playable version of my idea.
Run it locally and give me a Plot link to try it with a friend.

My game idea: [What does a player do? What changes on each screen?]
```

## Start from the terminal

With Git and Node.js 24 installed, clone your new repo or try the starter directly.

```sh
git clone https://github.com/PlotGame/game-template.git my-game
cd my-game
npm ci
npm run dev
```

`npm ci` installs the [Plot SDK](https://www.npmjs.com/package/@plot.game/sdk)
version pinned in [package.json](package.json). Open [localhost:5173](http://localhost:5173/)
to preview the layout or use the workbench to play inside Plot's iframe.

## Try it with two players

1. Keep the server running. Open [plot.game/dev](https://plot.game/dev) and
   paste Vite's `Network` URL into **Game URL**. Use `localhost` if both
   players are on this computer.
2. Choose **Open Party** → **Start a party** and confirm a guest profile if
   prompted. Open the invite link on a phone on the same Wi-Fi or in a
   private browser window. Join as a second player.
3. Close the party panel on the host and choose **Start development game**.
   Both screens should show **Connected to Plot · 2 players**, each with its
   own name and portrait. Edit [`src/App.tsx`](src/App.tsx) to see both update.

See [local development](https://docs.plot.game/manual/local-development)
for browser and network requirements and [the playtest checklist](docs/local-development.md)
for reloads, late joins and save checks.

## Make it yours

[`src/plot.ts`](src/plot.ts) handles the session independently of React.
Replace the demo with your game. Use React, TypeScript and Vite or any
[stack that runs in a browser](https://docs.plot.game/manual/getting-started).

- [Design for phones and parties](https://docs.plot.game/manual/designing-a-game)
  and choose [which facts to synchronize](https://docs.plot.game/manual/synced-objects).
- [Follow the starter's session](docs/plot-integration.md), try a
  [save resolver](docs/plot-integration.md#remember-progress-for-this-game)
  or explore [gameplay examples](https://docs.plot.game/manual/patterns).
- [Build and host your game](docs/building-and-deployment.md) and
  [request a listing](docs/publishing.md).

The template code is [MIT licensed](LICENSE). The Plot SDK has [separate terms](https://docs.plot.game/manual/license).
