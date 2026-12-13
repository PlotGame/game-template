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

Use the [SDK reference](https://docs.plot.game/reference/) for exact behavior.
If the network is unavailable, inspect the installed public types and flag any
unverified assumptions.

## Play it back

Run a [real Plot session](../local-development.md). Check the interaction from
each player’s point of view, refresh one window and try a late join. Check
that devices agree on shared progress and each person sees the intended view.
A standalone preview can check layout, but only a Plot session tests the SDK.

Leave a short record of the game-specific rules, ownership decisions and
playtest steps in [docs](../README.md) so the next person or agent can continue.
