# Build, push and deploy

Your Git repository holds the source. A web host serves the built game at a URL
that Plot can open. You can [test locally](local-development.md) before doing either.

## Check the production build

Use Node.js 24 with npm, as set in [`.nvmrc`](../.nvmrc). The lockfile
installs the public SDK from npm. From a fresh checkout, run these commands
in the repository root.

```sh
npm ci
npm run build
npm run preview
```

The build checks types, runs the save resolver tests and writes static
files to `dist/`. Use `npm test` to run just the examples. When you replace
the example, point that command at your game's own tests. To check types alone,
run `npm run typecheck`. Opening the preview URL directly should show **Play on Plot**.
Only a successful SDK connection from `https://plot.game` should enable play.
Test that same URL in [Plot’s dev page](https://plot.game/dev). Run the build
again after edits. Use `npm run dev` for standalone development.

The SDK’s [`plotGame()` Vite plugin](../vite.config.ts) keeps the license notice
and rejects development builds. A solo launch can run a local session
inside Plot. To make the game files available without a network as well, see [optional offline play](https://docs.plot.game/manual/offline-play)
before enabling `plotGame({ offline: true })`. Bundle any assets you need offline,
including player portraits if you keep the starter’s profile view.

## Push to your repository

For Cloudflare, first choose a unique Worker name in [`wrangler.jsonc`](../wrangler.jsonc).
Replace the placeholder `plot-game-template`. Check [the release settings](#cloudflare-workers-builds)
before pushing because a connected production branch publishes automatically.

If you used **Use this template** and cloned your new repository, `origin`
should already point to it. Check with `git remote -v`.

If you cloned the template directly, create an empty GitHub repository for
your game first. Replace `YOUR-ACCOUNT/YOUR-GAME` below with its actual path.

```sh
git remote set-url origin https://github.com/YOUR-ACCOUNT/YOUR-GAME.git
```

Review your changes before pushing. Keep credentials, local configuration
and generated files out of commits. These commands assume the `main` branch.

```sh
git status
git add -A
git diff --cached
git commit -m "Build the first playable version"
git push -u origin main
```

## Cloudflare Workers Builds

The starter includes a static Worker serving `dist/` with SPA navigation fallback.
Run `npm run deploy:check` for a build and Wrangler dry run without publishing.
Leave `NODE_ENV` unset. The plugin adds one-year immutable cache rules for
fingerprinted assets to `dist/_headers`, preserving [your headers](../public/_headers).
Run `npm run preview:cloudflare` and check `http://127.0.0.1:8788/` in your
browser. The HTML should revalidate on every launch. Check that navigating
to `/assets/missing.js` also returns revalidating HTML.

1. Create a Worker with the same name as in `wrangler.jsonc`. Connect its Git
   repository under [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/).
2. Use the repository root, production branch `main`, build command
   `npm run build` and deploy command `npx wrangler deploy`. Install dev
   dependencies during the build. Keep the Worker name and lockfile in Git.
3. Assign the game's HTTPS custom domain to the Worker. Check that a push
   to `main` publishes the expected commit. Reserve `npm run deploy` for
   intentional manual releases.

## Serve the game over HTTPS

Use a static host of your choice. Connect your repository and set the build
command to `npm ci && npm run build` with `dist` as the publish directory.
Alternatively, upload the contents of `dist/` to your web host.

- Serve the build at the root of its own HTTPS origin. This keeps asset URLs
  working on nested routes. For a subdirectory, set Vite’s `base` to the
  path prefix and adjust the host’s asset cache rules to match.
- Serve `Content-Security-Policy: frame-ancestors https://plot.game` on all
  HTML responses. Deploy the generated `dist/_headers` file.
  Configure the equivalent HTTP header if your host ignores this file.
  Vite preview does not apply it. Verify the deployed game in Plot, in a
  separate tab and in an unrelated iframe. Only Plot should be able to play.
- Treat browser code and build-time client variables as public. Keep the
  [SDK license notice](https://docs.plot.game/manual/license) in the output,
  including when switching bundlers.

An alternative web stack can have different commands and output paths.
Document them here. Once the deployed URL works for other players, see
[Publishing](publishing.md).
