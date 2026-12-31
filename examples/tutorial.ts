import type { PlotReadyOptions } from '@plot.game/sdk'

// Optional rule for games where completing a tutorial is permanent until reset.
// Keep the newer save's other fields. A newer empty save is an explicit reset.
export const resolveTutorial: NonNullable<PlotReadyOptions['resolveGameStorage']> = (local, cloud) => {
  const newer = local.savedAtUnixMs > cloud.savedAtUnixMs ? local.value : cloud.value
  if (Object.keys(newer).length === 0) return newer
  if (local.value.tutorialSeen === true || cloud.value.tutorialSeen === true) {
    return { ...newer, tutorialSeen: true }
  }
  return newer
}
