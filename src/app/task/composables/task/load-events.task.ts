import { eventOps } from '@/shared/db/operations'
import { useDeviceEventStore } from '@/shared/stores/device-event.store'

export const loadEvents = async (updateMsg: (msg: string) => void) => {
  const eventStore = useDeviceEventStore()

  updateMsg('Reading saved events...')
  const events = await eventOps.getAll()

  eventStore.clear()
  eventStore.appendMany(events)
}
