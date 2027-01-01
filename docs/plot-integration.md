# Integrating a game with Plot

Plot loads one game iframe per player. The starter demonstrates a session,
a live profile and a roster count. See [how Plot works](https://docs.plot.game/manual/how-plot-games-work)
for the platform model and the [SDK reference](https://docs.plot.game/reference/)
for exact signatures. Keep game-specific decisions here as you build.

## Follow a game session

1. [`src/main.tsx`](../src/main.tsx) starts one session per page. A direct
   visit to the dev server gives a layout preview. Launch through
   [Plot's workbench](https://plot.game/dev) to exercise the SDK.
2. [`src/plot.ts`](../src/plot.ts) registers listeners before `Plot.ready()`.
   Add game listeners here. The first callbacks can run during startup, so
   `refresh()` waits for the full launch before enabling play. Preserve the
   [production origin check](building-and-deployment.md#check-the-production-build).
3. [`src/App.tsx`](../src/App.tsx) renders the result. On disconnect, pause
   actions that need Plot. On reconnect, read current snapshots using the
   original subscriptions. Call `ready()` again only in a fresh iframe.
   A terminal failure offers a relaunch. See [lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery)
   for ordering and [error handling](https://docs.plot.game/manual/error-handling)
   for retry decisions.

## Play solo and invite a friend

`Plot.connection.isConnected` can be true during local solo play. Start with
one player. Plot handles bringing the same run online. To add an invite button,
[open the party UI](https://docs.plot.game/manual/party-and-players#open-plots-profile-or-party-ui)
from a click and handle rejection. Opening Party shows choices. **Start a party**
keeps the round. **Join party** ends it before checking the destination.
Update the roster when the party changes.

Plot asks before closing solo play by default. A menu with nothing to lose can
call [`Plot.setSafeToLeave(true)`](https://docs.plot.game/reference/interfaces/Plot#setsafetoleave)
after readiness. Set it back to `false` before entering a round or editing
unsaved progress. Leave the default in place if unsure.

[Making the game files available offline](https://docs.plot.game/manual/offline-play)
is a separate build choice.

## Decide what to synchronize

Ask what someone joining halfway through the round needs to see.

| Example | Where it belongs |
| --- | --- |
| Scoreboard and round deadline | The host writes [Game State](https://docs.plot.game/manual/synced-objects). Each screen computes remaining time with the [shared clock](https://docs.plot.game/manual/synchronized-time). |
| A player's ready flag | Each player writes their own [Player Data](https://docs.plot.game/manual/synced-objects). Everyone can read both kinds of shared state. |
| A burst of confetti | Send an event on a [realtime channel](https://docs.plot.game/manual/realtime-channels). The scoreboard must survive a missed animation. |
| A completed tutorial | Save it privately in [game storage](https://docs.plot.game/manual/game-storage). |

## Remember progress for this game

Read `Plot.gameStorage.get()` after readiness. Write when progress changes.
Await `flush()` at a checkpoint when you need confirmation of a device write.
Cloud sync happens separately. Workbench saves are temporary. Verify
persistence in a registered game. See [private saves](https://docs.plot.game/manual/game-storage)
for older formats and [conflict resolution](https://docs.plot.game/manual/game-storage#resolving-multi-device-save-conflicts)
for competing edits.

The starter uses Plot's default newest-save rule. For a game where completing
the tutorial should carry across devices, [`resolveTutorial`](../examples/tutorial.ts)
keeps the newest save's other fields and respects a newer empty reset.
To try it, import the function in `src/plot.ts` and replace its existing
ready call inside the `try` block.

```ts
// Add this import at the top of the file.
import { resolveTutorial } from '../examples/tutorial'

// Replace the existing call.
await Plot.ready({
  ...(import.meta.env.PROD ? { parentOrigin: 'https://plot.game' } : {}),
  resolveGameStorage: resolveTutorial,
})
```

Keep the resolver pure and synchronous. Plot can retry it. Run `npm test`
for [examples of conflicts, retries and resets](../examples/tutorial.test.mjs).
A changed save can restart solo play. Always initialize from the installed save.

## Show a player's portrait

The demo uses `self.icon` and `self.color` together and keeps the name visible.
Key roster entries by `playerId`. See [player icons](https://docs.plot.game/manual/player-icons).

## Respect the player's preferences

The starter reads `prefersDark` after readiness. If you add controls, write
only the [preference](https://docs.plot.game/manual/game-storage) the player
changes. Custom audio engines should apply the volume once.

## Play game audio

Use [`Plot.toolkit.audio()`](https://docs.plot.game/toolkit/audio) for effects
and music. It applies Plot volume. For shared playback, publish a start time
in Game State so a late joiner can hear the current part.

## Speech to text and AI generation

Check [availability](https://docs.plot.game/manual/lifecycle-and-recovery#check-optional-features)
and keep a playable fallback. Offer typed input if a player declines
[recording](https://docs.plot.game/manual/speech-to-text). Check
[web search](https://docs.plot.game/manual/ai-generation#enable-web-search)
and [page reads](https://docs.plot.game/manual/ai-generation#read-a-public-page)
independently. Enable only what a request needs. Keep both off for personal data.

## Install or change the stack

`npm ci` installs the public SDK pinned in [package.json](../package.json).
For other stacks, see [SDK setup](https://docs.plot.game/manual/getting-started).
When upgrading, check the installed types, commit both package files and
[verify the build](building-and-deployment.md#check-the-production-build).
