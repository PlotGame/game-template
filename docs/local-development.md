# Play your local build on Plot

Run the game on your computer while Plot handles the party and multiplayer session.
You can edit code and play together without deploying a build or publishing a listing.

## Start the game server

From the repository root, run the following on a fresh checkout.

```sh
npm ci
npm run dev
```

Keep the terminal open. Visit the URL Vite prints, usually
[http://localhost:5173/](http://localhost:5173/). Opening it directly gives you a
standalone preview for UI work. The SDK needs a session launched through Plot to
connect. If you replace Vite, use your own server's URL in the same steps below.

## Launch through Plot

1. Open [plot.game/dev](https://plot.game/dev) in a regular browser window.
2. Paste the full server URL into **Game URL**. You can skip the other fields.
3. Choose **Open Party** and **Start a party**. A guest profile works.
4. For a second player, choose **Copy invite link** and open the link in an
   Incognito window on the same computer. Join as a different guest. Only the
   host needs to fill out the development page.
5. Close the party panel in the host window and choose **Start development game**.
   Both copies of the starter should show **Connected to Plot · 2 players**.
   You can also start alone and watch the count change when someone joins.

Additional [Chrome Incognito windows share a session](https://support.google.com/chrome/answer/95464).
Use separate browser profiles or different browsers for more players.

## Iterate together

- Edit and save a file with both windows visible. Vite updates the embedded
  game in each window. Refresh if an edit needs a full restart.
- Refresh the guest window and check that it reconnects. Once your game has
  shared progress, verify it resumes correctly. Test leaving and rejoining
  separately, then try joining after play has started.
- To change the URL or permissions, end the current game in Plot, update the
  form, and launch again. A running session keeps its original settings.
- To check the production build, run `npm run build` then `npm run preview`.
  Launch a new session with the preview URL. Rebuild after edits.

## If a player can't load the game

Open the exact **Game URL** directly on that device. Everyone gets the same URL,
and `localhost` always points to the device opening it. For phones or remote
players, use a reachable HTTPS address such as a development tunnel or hosted
preview. Keep secrets out of the URL.

If the page works directly but Plot gets stuck opening the game, check whether
the browser blocked local network access or your host blocked framing. Try a
reachable HTTPS preview and start a new session. If the app loads but never
connects, check the game console for startup errors and confirm the embedded
app reaches `await Plot.ready()`. See
[Plot’s local development guide](https://docs.plot.game/manual/local-development)
for framing, connection and recovery checks.
