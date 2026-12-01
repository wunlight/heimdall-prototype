import type { SpatialViewMode } from './state.type'

export interface SpatialContext {
  buildingId: string | null
  floorId: string | null
}

export interface SetDeviceColorParams {
  deviceId: string
  color: string
  context: SpatialContext
}

export interface SetFloorColorParams {
  floorId: string
  color: string
  context: SpatialContext
}

export interface SpatialSceneHandle {
  mode: SpatialViewMode
  setDeviceColor: (params: SetDeviceColorParams) => void
  setFloorColor: (params: SetFloorColorParams) => void
}
