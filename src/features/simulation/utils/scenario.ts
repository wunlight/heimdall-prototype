import type { EventSequence } from '../types/simulation-event.type'

export function pickRandomScenario(scenarios: EventSequence[]): EventSequence | undefined {
  if (scenarios.length === 0) return undefined
  const index = Math.floor(Math.random() * scenarios.length)
  return scenarios[index]
}
