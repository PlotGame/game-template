import type { Session } from './plot'

// Replace this entire view with your game.
export function App({ session }: { session: Session }) {
  return (
    <main>
      <h1>Plot Game Template</h1>
      <div role="status">
        {session.status === 'launch-required' && <a href="https://plot.game/">Play on Plot</a>}
        {session.status === 'standalone' && (
          <>
            <p>Standalone preview</p>
            <p>
              To test multiplayer, paste this address into <strong>Game URL</strong> on{' '}
              <a href="https://plot.game/dev" target="_blank" rel="noreferrer">Plot’s dev page</a>.
            </p>
            <code>{window.location.origin + window.location.pathname}</code>
          </>
        )}
        {session.status === 'connecting' && <p>Connecting to Plot…</p>}
        {session.status === 'connected' && (
          <p>Connected to Plot · {session.playerCount} {session.playerCount === 1 ? 'player' : 'players'}</p>
        )}
        {session.status === 'disconnected' && (
          <p>Connection interrupted. If it doesn’t return, reload the page.</p>
        )}
        {session.status === 'failed' && <p>Couldn’t connect. Return to Plot and relaunch the game.</p>}
      </div>
      {session.status === 'connected' && (
        <p className="profile">
          <img
            alt=""
            width="36"
            height="36"
            crossOrigin="anonymous"
            src={`https://plot.game/player-icons/v1/${session.self.icon}.svg`}
            style={{ backgroundColor: session.self.color }}
          />
          <bdi>{session.self.displayName}</bdi>
        </p>
      )}
    </main>
  )
}
