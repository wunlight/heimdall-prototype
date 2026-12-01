import { useEntityStore } from '@/shared/stores/entity.store'
import type { EventCreationResult, EventSequenceStep } from '../types/simulation-event.type'

export function createDeviceEvent(step: EventSequenceStep, seq: number): EventCreationResult {
  const entity = useEntityStore()

  const device = entity.devices[step.deviceId]

  if (!device) {
    return {
      success: false,
      reason: `Device not found: ${step.deviceId}`,
    }
  }

  const floor = entity.floors[device.floor_id]

  if (!floor) {
    return {
      success: false,
      reason: `Floor not found: ${device.floor_id}`,
    }
  }

  return {
    success: true,
    event: {
      id: crypto.randomUUID(),
      building_id: floor.building_id,
      floor_id: floor.id,
      device_id: device.id,
      type: step.status,
      created_at: Date.now(),
      seq,
    },
  }
}
