# From a game idea to a first playtest

Use this guide with [AGENTS.md](../../AGENTS.md). The creator’s brief determines
the experience. The starter shows how to connect, display a live profile
and apply the player's theme.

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

| Design question | Guide |
| --- | --- |
| Who’s here and which screen is mine? | [Party and players](https://docs.plot.game/manual/party-and-players) |
| How do I draw a player’s icon or tint an outline? | [Player icons](https://docs.plot.game/manual/player-icons) |
| Who can change this fact and who can read it? | [Game State and Player Data](https://docs.plot.game/manual/synced-objects) |
| Does this action need to reach other players immediately? | [Realtime channels](https://docs.plot.game/manual/realtime-channels) |
| Do devices need to agree on when something happens? | [Synchronized time](https://docs.plot.game/manual/synchronized-time) |
| How do I play a sound reliably or start music together? | [Game audio](../plot-integration.md#play-game-audio) |
| How do I apply the player's theme and volume? | [Plot preferences](https://docs.plot.game/manual/game-storage#use-the-players-preferences) |
| How can I remember a tutorial, high score or game-specific setting? | [Game storage](https://docs.plot.game/manual/game-storage) and [the tutorial example](../plot-integration.md#remember-progress-for-this-game) |
| What happens if the browser sleeps or loses its connection? | [Lifecycle and recovery](https://docs.plot.game/manual/lifecycle-and-recovery) |
| How can the player recover from a failed action? | [Error handling](https://docs.plot.game/manual/error-handling) |
| How do I prefill `plot.game/dev` for a playtest link? | [Local development](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters) |
| Why did Firefox or Safari block my LAN dev URL, or how do I tunnel HTTPS? | [Mixed content & Cloudflare tunnel](https://docs.plot.game/manual/local-development#fixing-mixed-content-blocks-on-lan-http-urls) |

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
2. **Use this machine’s LAN IP (or an HTTPS tunnel URL) instead of
   `localhost`.** Start the dev server and read its `Network` IP address (or
   inspect the machine’s local network interfaces). `plot.game/dev` accepts any
   valid HTTP or HTTPS URL (localhost, any LAN IP or hostname, HTTPS tunnels, or
   hosted previews). Always prefer a reachable LAN URL (for example
   `http://192.168.1.20:5173/`) or HTTPS tunnel over `localhost` so other
   devices can load the game immediately. Fall back to `http://localhost:5173/`
   only when testing strictly on one computer or when no LAN IP is available.
   Keep secrets out of the URL.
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
development game**.

### Handling mixed-content blocks (Firefox, Safari, iOS)

Plain HTTP LAN URLs work out of the box in **Chrome, Edge, and Brave** (after
approving Local Network Access), whereas **Firefox and Safari (including iOS)**
block non-loopback HTTP iframes inside `https://plot.game` as mixed content.

- When handing over a LAN HTTP link, briefly mention that Chromium browsers work
  directly on Wi-Fi, or ask preemptively whether they want to test on Firefox,
  Safari, iOS, or remotely.
- If they run into mixed-content blocking (or say yes preemptively), explain
  their options:
  1. Open Plot in **Chrome, Edge, or Brave** on the LAN devices.
  2. Temporarily disable mixed-content protection for the current tab in desktop
     **Firefox** (lock/shield icon in the address bar → connection details →
     disable protection for this page, then reload).
  3. **Optional Cloudflare Quick Tunnel (HTTPS):** Offer to set this up for them
     automatically. If they say yes, follow
     [Plot’s Cloudflare Quick Tunnel guide](https://docs.plot.game/manual/local-development#using-a-cloudflare-quick-tunnel-optional)
     to check/install `cloudflared`, start the tunnel and
     [allow only its assigned hostname](../local-development.md#use-a-temporary-https-tunnel).
     Hand them an updated prefilled
     `https://plot.game/dev?...` link using the `https://*.trycloudflare.com`
     URL. Keep the setup optional—only start a public tunnel after the creator
     confirms, and remind them to stop it when done.

During playtesting, check the interaction from each player’s point of view,
refresh one window and try a late join. Check that devices agree on shared
progress and each person sees the intended view. A standalone preview can check
layout, but only a Plot session tests the SDK.

If the game uses sound, try the first tap after a fresh load and switch away
and back on a phone. For shared music, check that a late joiner hears the
current part of the track.

Leave a short record of the game-specific rules, ownership decisions and
playtest steps in [docs](../README.md) so the next person or agent can continue.
