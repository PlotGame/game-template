# Integrating a game with Plot

Plot loads one copy of your web app in an iframe for each player. Plot manages the
party, player identity, session lifetime and synchronization. Your game decides
what each player sees, how they interact and which rules apply.

Use the [Plot developer guides](https://docs.plot.game/) for concepts and the
[live SDK reference](https://docs.plot.game/reference/) for signatures, limits
and errors. Check the installed package's types when implementing a feature.

## Follow a game session

Start with [`src/plot.ts`](../src/plot.ts) for the connection and
[`src/App.tsx`](../src/App.tsx) for the replaceable UI.

1. **Open the page.** A direct visit to the dev server gives you a standalone
   preview. The production build shows a link to Plot. Launch through
   [Plot's dev page](https://plot.game/dev) for a real session.
2. **Prepare to participate.** Register lifecycle listeners and any state or
   message listeners your game needs. Then run `await Plot.ready()` once per
   page load. Production builds pin `parentOrigin` to `https://plot.game`.
   If startup fails, keep play disabled and give the player a useful next step.
3. **Start from current state.** The first connected callback runs just before
   readiness resolves. The party, synchronized state, clock, preferences and
   private game save are available together. Build the view from that snapshot
   so late joiners see the current game. Use focused subscriptions for
   ordinary updates to the party and shared state.
4. **Recover.** Pause actions that need Plot during a disconnect. The SDK
   reconnects automatically. On reconnection, rebuild from current state before
   processing retained messages. Avoid applying the same action twice.
5. **Reload or end.** A refresh runs startup again. Resume any host logic from
   synchronized state. When the host ends the session, its shared state
   expires. Preferences and private game saves carry over to future sessions.

See [Lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery)
for callback ordering and [Error handling](https://docs.plot.game/manual/error-handling)
for retry guidance.

## Show a player's portrait

[`src/plot.ts`](../src/plot.ts) reads `self` from each party snapshot.
[`src/App.tsx`](../src/App.tsx) displays the filled SVG for `self.icon` on
`self.color`. The name stays visible even if the image fails to load.
For a roster, key each entry by `playerId` and refresh the name, icon and
color together. See [Player icons](https://docs.plot.game/manual/player-icons)
for both SVG styles, tinted outlines and canvas examples.

## Decide what to synchronize

Ask what a player joining now would need to see.

- Check party membership for player identities, host status and live presence.
- Put shared facts in [Game State](https://docs.plot.game/manual/synced-objects).
  Only the host writes them. Each player can write their own Player Data.
  Everyone can read both, so keep secrets out.
- Use realtime channels for short-lived events or frequent samples. Keep
  screen-only details local.
- If timing matters, share a deadline and calculate the remaining time on each
  device using Plot's synchronized clock.

## Respect the player's preferences

After `await Plot.ready()`, read the player's [global preferences](https://docs.plot.game/manual/game-storage#use-the-players-preferences)
with `Plot.preferences.get()`. The starter uses `prefersDark` to choose between
its light and dark schemes. A game with a single visual style can keep it
and omit the theme control.

Plot audio already applies the player's volume. For a custom audio engine,
scale the master output by `volume / 100` once.

Save only the field the player changed, directly from the control. Use
`Plot.preferences.set({ prefersDark })` for a theme choice or
`Plot.preferences.set({ volume })` for a whole number from 0 to 100. A mute
switch can save 0 and 100. Preserve intermediate values until the player acts.
These choices follow the player across games.

## Remember progress for this game

Use [`Plot.gameStorage`](https://docs.plot.game/manual/game-storage) for a
player's private settings and progress in your game. For example, show a
tutorial on the first visit and remember when the player finishes it.

```ts
import Plot from '@plot.game/sdk'

// Call these functions after the starter's existing Plot.ready() completes.
export function shouldShowTutorial() {
  return Plot.gameStorage.get().tutorialSeen !== true
}

export function finishTutorial() {
  Plot.gameStorage.update(save => ({ ...save, tutorialSeen: true }))
}
```

Call `finishTutorial()` when the player completes the tutorial. The spread
keeps other saved fields. `Plot.gameStorage.set(value)` replaces the whole object.
Reads reflect edits immediately, and Plot saves in the background. A save
can outlive a game update, so [handle older formats](https://docs.plot.game/manual/game-storage#keep-older-saves-working).

## Play game audio

Use `Plot.toolkit.audio()` for effects and music. Browsers can block playback
until a player interacts with the game or interrupt it during an app switch.
The SDK remembers playback requests and retries them when possible. The
browser may still require another tap.

- For a local effect or background music, call `sound.play()`. The clip starts
  from the beginning when the browser allows it.
- For a shared cue, have the host save a start time from `Plot.time.now()` in
  Game State. Each player calls `sound.play({ atMs })` with that same timestamp.
  Late joiners catch up to the current position.

See [Game audio](https://docs.plot.game/toolkit/audio) for examples. Projects
using an SDK older than 0.4.0 need to [upgrade](#install-or-change-the-stack)
to use this API.

## Speech to text and AI generation

This starter pins SDK 0.7.1. SDK 0.7.0 introduced `Plot.speech`, `Plot.llm`
and `Plot.schema`. [Upgrade](#install-or-change-the-stack) to 0.7.1 or later
for web search and public page reads. See the guides for
[Speech to text](https://docs.plot.game/manual/speech-to-text) and
[AI generation with LLMs](https://docs.plot.game/manual/ai-generation).

Under the temporary testing policy, all games can request speech and AI
in authorized online Plot sessions, including launches through
[plot.game/dev](https://plot.game/dev). Availability depends on the deployed
services. A standalone visit to Vite cannot use them. After readiness, check
`Plot.speech.available` and `Plot.llm.available` independently. A request can
still fail with `service-unavailable`. Players share the host's usage limits across games,
so have the host generate shared content once. Offer typed input and keep
a few prepared questions for offline play or a failed request. Start recording directly
from a player gesture. Show finalized text so the player can edit it before
submission. Share only the round data other players need. A disconnect can
interrupt a request after a game function has already run.

For text and structured requests, `Plot.llm.create()` leaves both web tools
off by default. After `Plot.ready()`, check each feature you need.

- To [search the web](https://docs.plot.game/manual/ai-generation#enable-web-search),
  check `Plot.llm.webSearchAvailable` and pass `enableWebSearch: true`.
- To [read a public page](https://docs.plot.game/manual/ai-generation#read-a-public-page),
  check `Plot.llm.internetAccessAvailable` and pass `allowInternetAccess: true`.
  Use this alone for a known URL. Enable both to let the model open search results.

Keep web requests about public topics. Queries and URLs can reveal parts of
the prompt, instructions and game function results. Keep private transcripts
in separate requests with both options off. Treat web content as untrusted
and verify sources independently before using facts to score a round.

## Install or change the stack

`npm ci` installs the pinned SDK with this starter. To add it elsewhere or
upgrade, run `npm install --save-exact @plot.game/sdk@latest`, test in Plot and commit
the updated package manifest and lockfile.

Any browser-compatible stack can use the SDK. For a Unity web export, for
example, load the SDK in the game's page and pass actions and updates between
JavaScript and the engine. See [Getting started](https://docs.plot.game/manual/getting-started)
for the browser script option.
