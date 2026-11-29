import type { SpatialSceneHandle } from '../types/scene.type'
import type { SpatialViewMode } from '../types/state.type'

type SceneByMode = Record<SpatialViewMode, SpatialSceneHandle>

export function createSceneRegistry() {
  const handles: Partial<SceneByMode> = {}

  return {
    register(handle: SpatialSceneHandle) {
      handles[handle.mode] = handle
    },
    unregister(mode: SpatialViewMode) {
      delete handles[mode]
    },
    get(mode: SpatialViewMode) {
      return handles[mode]
    },
  }
}
