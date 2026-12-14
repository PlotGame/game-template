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

1. **Open the page.** A direct visit gives you a standalone preview. Launch
   through [Plot's dev page](https://plot.game/dev) for a real session.
2. **Prepare to participate.** Register lifecycle listeners and any state or
   message listeners your game needs. Then run `await Plot.ready()` once per
   page load. If startup fails, give the player a useful next step.
3. **Start from current state.** The first connected callback runs just before
   readiness resolves. The party, synchronized state and clock are available
   together. Build the view from that snapshot so late joiners see the current
   game. Use focused subscriptions for ordinary updates during play.
4. **Recover.** Pause actions that need Plot during a disconnect. The SDK
   reconnects automatically. On reconnection, rebuild from current state before
   processing retained messages. Avoid applying the same action twice.
5. **Reload or end.** A refresh runs startup again. Resume any host logic from
   synchronized state. When the host ends the session, its state expires.

See [Lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery)
for callback ordering and [Error handling](https://docs.plot.game/manual/error-handling)
for retry guidance.

## Decide what to synchronize

Ask what a player joining now would need to see.

- Check party membership for player identities, host status and live presence.
- Put shared facts in Game State. Only the host writes them. Each player can
  write their own Player Data. Everyone can read both, so keep secrets out.
- Use realtime channels for short-lived events or frequent samples. Keep
  screen-only details local.
- If timing matters, share a deadline and calculate the remaining time on each
  device using Plot's synchronized clock.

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

## Install or change the stack

`npm ci` installs the pinned SDK with this starter. To add it elsewhere or
upgrade, run `npm install --save-exact @plot.game/sdk@latest`, test in Plot and commit
the updated package manifest and lockfile.

Any browser-compatible stack can use the SDK. For a Unity web export, for
example, load the SDK in the game's page and pass actions and updates between
JavaScript and the engine. See [Getting started](https://docs.plot.game/manual/getting-started)
for the browser script option.
