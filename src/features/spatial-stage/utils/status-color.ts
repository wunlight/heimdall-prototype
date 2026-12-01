import type { StatusType } from '@/shared/types/entity-state.type'

const STATUS_COLOR: Record<StatusType, string> = {
  normal: '#22c55e',
  offline: '#71717a',
  warning: '#eab308',
  alarm: '#ef4444',
}

export const resolveStatusColor = (type: StatusType): string => STATUS_COLOR[type]
