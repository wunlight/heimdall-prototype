import type { DeviceEvent } from '@/shared/types/entity.type'
import { ref } from 'vue'

interface EventSequenceStep {
  id: string
  deviceId: string
  status: DeviceEvent['type']
  delayMs: number
}

interface EventSequence {
  id: string
  name: string
  steps: EventSequenceStep[]
}

interface PlayerOptions {
  emit: (event: DeviceEvent) => void
  createEvent: (step: EventSequenceStep, seq: number) => DeviceEvent
}

export function useEventSequencePlayer(options: PlayerOptions) {
  const isPlaying = ref(false)
  const currentIndex = ref(0)

  let timer: ReturnType<typeof setTimeout> | undefined
  let runId = 0
  let sequence: EventSequence | null = null
  let seq = 0

  const clearTimer = () => {
    if (timer) {
      clearTimeout(timer)
      timer = undefined
    }
  }

  const stop = () => {
    runId++
    clearTimer()
    isPlaying.value = false
    currentIndex.value = 0
    sequence = null
  }

  const play = (nextSequence: EventSequence) => {
    stop()

    sequence = nextSequence
    isPlaying.value = true
    seq = 0

    const currentRun = runId

    const executeNext = () => {
      if (currentRun !== runId || !sequence || currentIndex.value >= sequence.steps.length) {
        isPlaying.value = false
        return
      }

      const step = sequence.steps[currentIndex.value]
      if (!step) {
        console.warn('sequence step not found')
        return
      }

      timer = setTimeout(() => {
        if (currentRun !== runId) return

        options.emit(options.createEvent(step, seq++))
        currentIndex.value++

        executeNext()
      }, step.delayMs)
    }

    executeNext()
  }

  return {
    isPlaying,
    currentIndex,
    play,
    stop,
  }
}
