import type { DeviceEvent } from '@/shared/types/entity.type'

type Listener = (event: DeviceEvent) => void

export function createDeviceEventSimulator() {
  const listeners = new Set<Listener>()

  const subscribe = (listener: Listener) => {
    listeners.add(listener)

    return () => {
      listeners.delete(listener)
    }
  }

  const emit = (event: DeviceEvent) => {
    for (const listener of listeners) {
      listener(event)
    }
  }

  return {
    subscribe,
    emit,
  }
}
