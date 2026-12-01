import type { useSpatialGateway } from '@/features/spatial-stage/composables/use-spatial-gateway'
import { toCameraTarget } from '@/features/spatial-stage/utils/device-target'
import { resolveStatusColor } from '@/features/spatial-stage/utils/status-color'
import { useEntityStore } from '@/shared/stores/entity.store'
import type { DeviceEvent } from '@/shared/types/entity.type'

export function useEventSimulationProcessor(gateway: ReturnType<typeof useSpatialGateway>) {
  const entity = useEntityStore()
  let lastSeq = -1

  const enqueue = (event: DeviceEvent) => {
    if (event.seq <= lastSeq) return

    const device = entity.devices[event.device_id]
    const floor = entity.floors[event.floor_id]

    if (!device || !floor) return

    lastSeq = event.seq

    if (gateway.state.buildingId !== event.building_id) {
      gateway.selectBuilding(event.building_id)
    }

    if (gateway.state.viewMode === '2d' && gateway.state.floorId !== event.floor_id) {
      gateway.selectFloor(event.floor_id)
    }

    gateway.moveCamera(toCameraTarget(gateway.state.viewMode, device, floor))

    gateway.setDeviceColor(event.device_id, resolveStatusColor(event.type))
  }

  const reset = () => {
    lastSeq = -1
  }

  return { enqueue, reset }
}
