# From a game idea to a first playtest

Follow [AGENTS.md](../../AGENTS.md). Pick the smallest playable interaction
that demonstrates the creator's idea. Ask about missing decisions that would
change the game. Keep routine choices easy to change.

## Choose what each screen needs

For example, in a timed round, the host can publish one deadline, each player
can set a ready flag, and every screen can compute time remaining. A late
joiner can reconstruct the round even if they missed the start sound.

Read the relevant Plot guides before implementing each feature.

| Decision | Guide |
| --- | --- |
| What does a player see or tap on a phone? | [Designing for phones and parties](https://docs.plot.game/manual/designing-a-game) · [Display modes](https://docs.plot.game/manual/display-modes) |
| Who am I, who's here and how do I invite someone? | [Party and players](https://docs.plot.game/manual/party-and-players) · [Player icons](https://docs.plot.game/manual/player-icons) |
| Who can write a fact and who can read it? | [Game State and Player Data](https://docs.plot.game/manual/synced-objects) · [Schemas](https://docs.plot.game/manual/schemas) |
| Does an event matter only when it happens? | [Realtime channels](https://docs.plot.game/manual/realtime-channels) |
| When does a round end or music start? | [Synchronized time](https://docs.plot.game/manual/synchronized-time) · [Game audio](https://docs.plot.game/toolkit/audio) |
| What should follow this player across sessions? | [Preferences and private saves](https://docs.plot.game/manual/game-storage) · [Example resolver](../../examples/tutorial.ts) |
| What happens after a refresh or network loss? | [Lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery) · [Error handling](https://docs.plot.game/manual/error-handling) · [Offline downloads](https://docs.plot.game/manual/offline-play) |
| What if a player declines recording or a service is unavailable? | [Speech to text](https://docs.plot.game/manual/speech-to-text) · [AI generation](https://docs.plot.game/manual/ai-generation) |

See [patterns and recipes](https://docs.plot.game/manual/patterns) for worked
examples. If the site is unavailable, use the installed public types and
flag assumptions you couldn't verify.

## Play it back

1. Start `npm run dev`. Use Vite's `Network` URL on trusted Wi-Fi. Every
   player loads the same URL, so use `localhost` only for one computer.
   Preserve LAN binding in [Vite](../../vite.config.ts) or its replacement.
2. [Prefill the workbench](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters)
   with the reachable game URL, known metadata and required permissions.
   URL-encode the values. Give the creator a clickable `https://plot.game/dev?...`
   link while the server runs. Walk them through a [second player](../local-development.md#launch-through-plot).
3. For Safari, iOS, Firefox or remote players, explain why a LAN address may
   fail. Offer [HTTPS](https://docs.plot.game/manual/local-development#choose-an-address-every-player-can-reach).
   Only expose a [temporary tunnel](../local-development.md#use-a-temporary-https-tunnel)
   with permission. Allow its exact hostname, replace the playtest link and stop it after testing.
4. Check each player's view, a mid-round reload and a late join. Test the
   first tap and background return for audio. For shared music, listen for
   the current position on a late join. A standalone preview checks layout
   only. Record what you verified in [project notes](../README.md).
