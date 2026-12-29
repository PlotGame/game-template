# Play your local build on Plot

Run the game on your computer while Plot handles the party and multiplayer session.
You can edit code and play together without deploying a build or publishing a listing.

## Start the game server

From the repository root, run the following on a fresh checkout.

```sh
npm ci
npm run dev
```

Keep the terminal open. Because [`vite.config.ts`](../vite.config.ts) sets
`host: true`, Vite binds to all network interfaces and prints both a `Local`
URL (usually [http://localhost:5173/](http://localhost:5173/)) and a `Network`
LAN URL (such as `http://192.168.1.20:5173/`). Opening either directly gives
you a standalone preview for UI work. The SDK needs a session launched through
Plot to connect. If you replace Vite, keep your server bound to a LAN-accessible
interface (`0.0.0.0`) so phones and other devices on your network can join.

## Launch through Plot

1. Open [plot.game/dev](https://plot.game/dev) in a regular browser window.
2. Paste your server’s `Network` LAN URL (for example
   `http://192.168.1.20:5173/`) or an HTTPS tunnel URL into **Game URL** so
   phones and other computers can join too, or use `http://localhost:5173/` if
   you are only testing on one computer. `plot.game/dev` accepts any valid HTTP
   or HTTPS URL. You can skip the other fields.
3. Choose **Open Party** → **Start a party**. If **Who’s playing?** appears,
   accept or edit the suggested guest profile and choose **Start party**.
   Saved profiles skip this step.
4. For a second player, choose **Copy invite link** and open it on a phone on
   the same network or in an Incognito window on the same computer. Choose
   **Join party** if prompted. Only the host needs to fill out the development page.
5. Close the party panel in the host window and choose **Start development game**.
   Both copies of the starter should show **Connected to Plot · 2 players**.
   Each screen shows its own player's name and portrait. You can also start
   alone and watch the count change when someone joins.

Additional [Chrome Incognito windows share a session](https://support.google.com/chrome/answer/95464).
Use phones, separate browser profiles, or different browsers for more players.

### Prefill `plot.game/dev` with GET parameters

You (or a coding agent or script) can prefill every field on `plot.game/dev`
from a link using GET query parameters so you can jump straight to starting a
party and clicking **Start development game**. See
[Plot’s local development guide](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters)
for the supported parameter names, accepted values, defaults, and examples.

## Iterate together

- Change one player's name, icon or color in Plot. Their portrait and name
  should update without a reload.
- To test [speech and AI](plot-integration.md#speech-to-text-and-ai-generation),
  launch through the workbench with fictional input. Try typed entry, denied
  microphone access and a service interruption. The temporary test policy
  includes development games, subject to authorization and host limits.
- If your game uses the web, test a public topic with search alone, a public
  URL with page reads alone and a search followed by a page read. Check what
  players see when a required tool is unavailable. Keep personal details
  out of those requests.
- If you add [preferences or game storage](https://docs.plot.game/manual/game-storage#when-changes-are-saved),
  check that one player's choices stay private. Development launches use
  temporary data separate from the published game.
- Edit and save a file with both windows visible. Vite updates the embedded
  game in each window. Refresh if an edit needs a full restart.
- Refresh the guest window and check that it reconnects. Once your game has
  shared progress, verify it resumes correctly. Test leaving and rejoining
  separately, then try joining after play has started.
- To change the URL or permissions, end the current game in Plot, update the
  form, and launch again. A running session keeps its original settings.
- To check the production build, run `npm run build` then `npm run preview`.
  Launch a new session with the preview URL. Rebuild after edits.

## Use a temporary HTTPS tunnel

For remote devices or browsers blocking a LAN iframe, run
`cloudflared tunnel --url http://127.0.0.1:5173` in a second terminal.
Keep the tunnel running. Restart Vite in PowerShell with the exact hostname
Cloudflare printed, replacing the example below.

```powershell
$env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS = 'your-tunnel.trycloudflare.com'
npm run dev -- --host 127.0.0.1
```

Paste the full HTTPS address into **Game URL** on [plot.game/dev](https://plot.game/dev).
The tunnel changes the game URL. Plot remains the parent. Anyone with the
temporary address can reach the dev server. Stop both processes when done
and clear the temporary variable with `Remove-Item Env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS`.
See [Vite’s host rules](https://vite.dev/config/server-options.html#server-allowedhosts).

## If a player can't load the game

Open the exact **Game URL** directly on that device. Everyone gets the same URL,
and `localhost` always points to the device opening it. `plot.game/dev` accepts
any valid HTTP or HTTPS URL: for phones or other computers on your Wi-Fi, use
your machine’s `Network` LAN address with the server bound to all interfaces
(`host: true`), or use an HTTPS address such as a development tunnel or hosted
preview (which also works for remote players). Keep secrets out of the URL.

If the page works directly but Plot gets stuck opening the game, check whether
the browser prompted for or blocked local network access, blocked the HTTP
iframe as mixed content, or your host blocked framing. Chrome, Edge, and Brave
allow local-network HTTP dev games once you approve Local Network Access,
while Firefox and Safari block non-loopback HTTP iframes inside
`https://plot.game` as mixed content. On Firefox you can temporarily disable
mixed-content protection for the tab, or you can use an optional HTTPS tunnel
(such as a Cloudflare Quick Tunnel) so every browser and phone works without
certificate setup. See
[Plot’s local development guide](https://docs.plot.game/manual/local-development#fixing-mixed-content-blocks-on-lan-http-urls)
for browser workarounds, Cloudflare Quick Tunnel setup, and framing, connection,
and recovery checks. If the app loads but never connects, check the game console
for startup errors and confirm the embedded app reaches `await Plot.ready()`.
