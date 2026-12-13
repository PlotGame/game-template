# Build, push and deploy

Your Git repository holds the source. A web host serves the built game at a URL
that Plot can open. You can [test locally](local-development.md) before doing either.

## Check the production build

Use Node.js 22.12 or newer with npm. From a fresh checkout, run these commands
in the repository root.

```sh
npm ci
npm run build
npm run preview
```

The build checks types and writes static files to `dist/`. To check types alone,
run `npm run typecheck`. Open the preview URL Vite prints, then test that same
URL in [Plot’s dev page](https://plot.game/dev). Run the build again after edits.

## Push to your repository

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

## Serve the game over HTTPS

Use a static host of your choice. Connect your repository and set the build
command to `npm ci && npm run build` with `dist` as the publish directory.
Alternatively, upload the contents of `dist/` to your web host.

- Serve the entry page and assets on an HTTPS origin separate from Plot.
  If you use a subdirectory, check the entry URL and asset paths there.
- Allow [Plot to embed the game](https://docs.plot.game/manual/local-development#allow-plot-to-frame-the-game).
  Check the deployed page inside Plot as well as in a separate tab.
- Treat browser code and build-time client variables as public. Keep the
  [SDK license notice](https://docs.plot.game/manual/license) in the output,
  including when switching bundlers.

An alternative web stack can have different commands and output paths.
Document them here. Once the deployed URL works for other players, see
[Publishing](publishing.md).
