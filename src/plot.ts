import Plot, { type PartyPlayer } from '@plot.game/sdk'

export type Session =
  | { status: 'launch-required' }
  | { status: 'standalone' }
  | { status: 'connecting' }
  | { status: 'connected'; playerCount: number; self: PartyPlayer }
  | { status: 'disconnected' }
  | { status: 'failed' }

// This example owns the page lifetime. Any renderer can supply the show function.
export async function startPlot(show: (session: Session) => void) {
  if (window.parent === window) {
    show({ status: import.meta.env.DEV ? 'standalone' : 'launch-required' })
    return
  }

  show({ status: 'connecting' })

  let started = false
  function refresh() {
    // State is readable during initial callbacks. Wait for the full launch before play.
    if (!started) return
    if (!Plot.connection.isConnected) {
      show({ status: 'disconnected' })
      return
    }

    // A solo host can already be connected. Read the current roster when
    // a friend joins the same run and after every recovery.
    const { players, self } = Plot.party.get()
    const playerCount = players.filter((player) => player.state === 'connected').length
    show({ status: 'connected', playerCount, self })
  }

  // Register listeners before signaling that this copy can participate.
  const stopConnection = Plot.connection.subscribe((_, info) => {
    if (info.reason === 'ended') {
      console.error('Plot session ended', info.error)
      show({ status: 'failed' })
      return
    }
    refresh()
  })
  const stopParty = Plot.party.subscribe(refresh)

  try {
    await Plot.ready(import.meta.env.PROD ? { parentOrigin: 'https://plot.game' } : undefined)
  } catch (error) {
    stopConnection()
    stopParty()
    console.error('Plot startup failed', error)
    show({ status: 'failed' })
    return
  }

  // Keep the browser's default in standalone mode. Plot supplies the player's choice.
  document.documentElement.style.colorScheme = Plot.preferences.get().prefersDark ? 'dark' : 'light'
  started = true
  refresh()
}
