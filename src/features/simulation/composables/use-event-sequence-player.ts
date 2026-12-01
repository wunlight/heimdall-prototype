import type { DeviceEvent } from '@/shared/types/entity.type'
import { ref } from 'vue'
import type {
  EventCreationResult,
  EventSequence,
  EventSequenceStep,
} from '../types/simulation-event.type'

interface PlayerOptions {
  emit: (event: DeviceEvent) => void
  createEvent: (step: EventSequenceStep, seq: number) => EventCreationResult
  onError?: (reason: string, step: EventSequenceStep) => void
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

    const currentRun = runId

    const executeNext = () => {
      if (currentRun !== runId || !sequence || currentIndex.value >= sequence.steps.length) {
        isPlaying.value = false
        return
      }

      const step = sequence.steps[currentIndex.value]
      if (!step) {
        options.onError?.('Sequence step not found', sequence.steps[currentIndex.value]!)
        currentIndex.value++
        executeNext()
        return
      }
      console.log(step)

      timer = setTimeout(() => {
        if (currentRun !== runId) return

        const result = options.createEvent(step, seq)
        if (result.success) {
          options.emit(result.event)
          seq++
        } else {
          options.onError?.(result.reason, step)
        }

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
