import { defineStore } from 'pinia'
import type { StatusType } from '../types/entity-state.type'
import type { DeviceEvent } from '../types/entity.type'

interface State {
  byDevice: Record<string, DeviceEvent[]>
  lastSeqByBuilding: Record<string, number>
  latestStatus: Record<string, StatusType> // status index for each devices
}

export const useDeviceEventStore = defineStore('device-event', {
  state: (): State => ({
    byDevice: {},
    lastSeqByBuilding: {},
    latestStatus: {},
  }),

  getters: {
    nextSeq: (state) => (buildingId: string) => (state.lastSeqByBuilding[buildingId] ?? 0) + 1,

    getLatestStatus: (state) => (deviceId: string) => state.latestStatus[deviceId],

    statusByFloor: (state) => (deviceIds: string[]) =>
      deviceIds.map((id) => [id, state.latestStatus[id]] as const),
  },

  actions: {
    append(event: DeviceEvent) {
      const list = (this.byDevice[event.device_id] ??= [])
      const last = list[list.length - 1]
      if (last && event.seq <= last.seq) return
      list.push(event)

      this.latestStatus[event.device_id] = event.type
      this.lastSeqByBuilding[event.building_id] = Math.max(
        this.lastSeqByBuilding[event.building_id] ?? 0,
        event.seq,
      )
    },

    appendMany(events: DeviceEvent[]) {
      const sorted = [...events].sort((a, b) => a.seq - b.seq)
      for (const e of sorted) this.append(e)
    },

    statusAt(deviceId: string, targetSeq: number): StatusType | undefined {
      const events = this.byDevice[deviceId]
      if (!events?.length) return undefined

      let leftPtr = 0
      let rightPtr = events.length - 1
      let latestMatch: DeviceEvent | undefined

      while (leftPtr <= rightPtr) {
        const centerIdx = (leftPtr + rightPtr) >> 1
        const currentData = events[centerIdx]
        if (!currentData) break

        if (currentData.seq <= targetSeq) {
          latestMatch = currentData
          leftPtr = centerIdx + 1
        } else {
          rightPtr = centerIdx - 1
        }
      }
      return latestMatch?.type
    },

    clear() {
      this.byDevice = {}
      this.lastSeqByBuilding = {}
      this.latestStatus = {}
    },
  },
})
