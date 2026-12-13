import Plot from '@plot.game/sdk'

export type Session =
  | { status: 'standalone' }
  | { status: 'connecting' }
  | { status: 'connected'; playerCount: number }
  | { status: 'disconnected' }
  | { status: 'failed' }

// This example owns the page lifetime. Any renderer can supply the show function.
export async function startPlot(show: (session: Session) => void) {
  if (window.parent === window) {
    show({ status: 'standalone' })
    return
  }

  show({ status: 'connecting' })
  let started = false

  function refresh() {
    // Initial subscriptions can fire just before ready() resolves.
    if (!started) return
    if (!Plot.connection.isConnected) {
      show({ status: 'disconnected' })
      return
    }

    // Read the current snapshot on join, ordinary changes and recovery.
    const { players } = Plot.party.get()
    const playerCount = players.filter((player) => player.state === 'connected').length
    show({ status: 'connected', playerCount })
  }

  // Register listeners before signaling that this copy can participate.
  const stopLifecycle = Plot.onLifecycleChange(refresh)
  const stopParty = Plot.party.subscribe(refresh)

  try {
    await Plot.ready()
  } catch (error) {
    stopLifecycle()
    stopParty()
    console.error('Plot startup failed', error)
    show({ status: 'failed' })
    return
  }

  started = true
  refresh()
}
