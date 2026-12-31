# Play your local build on Plot

## Start the game server

Use Node.js 24. On a fresh checkout run `npm ci`, then `npm run dev`.
Keep the terminal open. [Vite](../vite.config.ts) listens on all interfaces
for LAN playtests. Use a trusted network. Opening its URL directly shows
the standalone preview.

## Launch through Plot

Follow [the two-player walkthrough](../README.md#try-it-with-two-players)
or [Plot's workbench guide](https://docs.plot.game/manual/local-development).
Every device opens the same game URL. Use the `Network` address for devices
on the same Wi-Fi. For two players on one computer, use a regular window
and a private window. Additional private windows can share the same session.
Use separate profiles or devices for more players.

### Prefill `plot.game/dev` with GET parameters

Use the [current parameter list and examples](https://docs.plot.game/manual/local-development#prefill-the-workbench-with-get-parameters)
to make a clickable launch link. Only the host needs the workbench.
Keep secrets out of URLs. To change the URL or permissions, leave the game
and launch again.

## Iterate together

- **Starter**. Edit [`src/App.tsx`](../src/App.tsx) and check both screens
  update. Change a name, icon or color in Plot. Check the portrait and name.
  Launch alone, invite a friend and verify the count goes from one to two.
- **Game rules**. Refresh the guest mid-round. Try leaving and rejoining,
  then join late. Confirm everyone sees the right state and a new arrival
  doesn't restart the round. See [recovery](https://docs.plot.game/manual/lifecycle-and-recovery).
- **Private progress**. [Workbench preferences and saves are temporary](https://docs.plot.game/manual/local-development).
  Use a registered game for persistence checks. Play solo, save offline,
  restore connectivity and invite a friend. Verify the shared round survives
  and each player keeps their own save. Try competing edits on two devices
  and relaunch after resolution.
- **Optional services**. For [speech or AI](plot-integration.md#speech-to-text-and-ai-generation)
  use fictional input. Try a denied microphone, typed input and an unavailable
  service. Test web search and page reads separately if used.
- **Production**. Run `npm run build` then `npm run preview`. Launch the
  preview URL from Plot and [verify direct visits](building-and-deployment.md#check-the-production-build).
  Rebuild after edits.

## Use a temporary HTTPS tunnel

Anyone with the temporary address can reach the dev server. Get permission
first. Follow [Plot's Quick Tunnel instructions](https://docs.plot.game/manual/local-development#using-a-cloudflare-quick-tunnel-optional)
with `http://127.0.0.1:5173`. In PowerShell, restart Vite allowing only
the exact hostname Cloudflare assigned.

```powershell
$env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS = 'your-tunnel.trycloudflare.com'
npm run dev -- --host 127.0.0.1
```

Use the full HTTPS address in **Game URL**. Keep `https://plot.game` as
the production parent. Stop the tunnel and Vite after the test and run
`Remove-Item Env:__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS` in that shell.
See [Vite's host rules](https://vite.dev/config/server-options.html#server-allowedhosts).

## If a player can't load the game

First open **Game URL** directly on that device. If it works directly, check
for blocked local network access, mixed content or framing. Safari, iOS and
Firefox may need HTTPS. See [choosing a reachable URL](https://docs.plot.game/manual/local-development#choose-an-address-every-player-can-reach).
If the game loads but never connects, check the console and confirm the iframe
reaches `await Plot.ready()` in [`src/plot.ts`](../src/plot.ts).
