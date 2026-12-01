import type { DeviceEvent } from '@/shared/types/entity.type'

export interface EventSequenceStep {
  id: string
  deviceId: string
  status: DeviceEvent['type']
  delayMs: number
}

export interface EventSequence {
  id: string
  name: string
  steps: EventSequenceStep[]
}

export type EventCreationResult =
  | {
      success: true
      event: DeviceEvent
    }
  | {
      success: false
      reason: string
    }
