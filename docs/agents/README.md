# From a game idea to a first playtest

Use this guide with [AGENTS.md](../../AGENTS.md). The creator’s brief determines
the experience. The starter only demonstrates how to connect.

## Find the first playable interaction

Identify what a player does, what changes as a result and who should see it.
Start with the smallest interaction that lets someone try that idea. If a
missing decision would change the game materially, ask the creator. Keep
routine implementation choices easy to change.

Trace the interaction from input to the other screens. Decide what each device
can compute locally, who owns each shared fact, and what a player should see
if they arrive halfway through. This also tells you what to restore after a
refresh. See [Plot integration](../plot-integration.md) for the lifecycle.

## Look up the feature you need

| Design question | Official guide |
| --- | --- |
| Who’s here and which screen is mine? | [Party and players](https://docs.plot.game/manual/party-and-players) |
| Who can change this fact and who can read it? | [Game State and Player Data](https://docs.plot.game/manual/synced-objects) |
| Does this action need to reach other players immediately? | [Realtime channels](https://docs.plot.game/manual/realtime-channels) |
| Do devices need to agree on when something happens? | [Synchronized time](https://docs.plot.game/manual/synchronized-time) |
| What happens if the browser sleeps or loses its connection? | [Lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery) |
| How can the player recover from a failed action? | [Error handling](https://docs.plot.game/manual/error-handling) |
| How do I prefill `plot.game/dev` for a playtest link? | [Local development](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters) |

Use the [SDK reference](https://docs.plot.game/reference/) for exact behavior.
If the network is unavailable, inspect the installed public types and flag any
unverified assumptions.

## Play it back

Run a [real Plot session](../local-development.md) and hide as much launch setup
as possible from the creator:

1. **Keep the server LAN-accessible.** [`vite.config.ts`](../../vite.config.ts)
   sets `server.host: true` (and `preview.host: true`) so the dev server listens
   on all network interfaces (`0.0.0.0`), not just loopback. Every player in a
   Plot party opens the exact same **Game URL**—`localhost` on a phone points to
   the phone itself, not the dev machine. Binding to the LAN socket lets the
   creator test real multi-device multiplayer by inviting phones or other
   computers on the same Wi-Fi directly into the party. Preserve LAN binding if
   you replace Vite with another dev server.
2. **Use this machine’s LAN IP instead of `localhost`.** Start the dev server
   and read its `Network` IPv4 address (or inspect the machine’s local network
   interfaces). `plot.game/dev` accepts plain HTTP for `localhost` and IPv4
   addresses starting with `192.` or `10.`. Always prefer a reachable `192.` or
   `10.` LAN URL (for example `http://192.168.1.20:5173/`) over `localhost` so
   other devices on the LAN can load the game immediately. Fall back to
   `http://localhost:5173/` only when no `192.` or `10.` LAN IP is available (or
   recommend an HTTPS tunnel for other subnets such as `172.16.x.x` or remote
   testers). Keep secrets out of the URL.
3. **Give the creator a prefilled `plot.game/dev` link.** The
   [Plot dev page](https://plot.game/dev) accepts GET query parameters for all
   workbench fields (launch URL, catalog metadata, artwork and permissions) and
   saves them to the browser automatically. Check
   [Plot’s local development guide](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters)
   for the current parameter names, accepted values and examples—keep that
   reference on `docs.plot.game` rather than duplicating it in this repo.

Build a URL-encoded `https://plot.game/dev?...` link using the detected LAN IP
and the game’s details, hand that clickable link to the creator while the dev
server is running, and walk them through opening it, starting a party (joining
from a phone on the same Wi-Fi or an Incognito window), and clicking **Start
development game**. Note that phones or other computers on the LAN may prompt
for local-network access, and if a browser blocks an HTTP iframe as mixed
content, use an HTTPS tunnel or hosted preview instead.

During playtesting, check the interaction from each player’s point of view,
refresh one window and try a late join. Check that devices agree on shared
progress and each person sees the intended view. A standalone preview can check
layout, but only a Plot session tests the SDK.

Leave a short record of the game-specific rules, ownership decisions and
playtest steps in [docs](../README.md) so the next person or agent can continue.
