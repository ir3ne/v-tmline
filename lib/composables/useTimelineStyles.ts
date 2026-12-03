import { computed } from 'vue'
import type { TimelineProps } from '../types'

export function useTimelineStyles(props: Required<TimelineProps>) {
  const timelineColor = computed(() => {
    if (props.colored) return props.colored
    return props.mode === 'light' ? 'black' : 'white'
  })

  const headBackgroundColor = computed(() =>
    props.fill === 'outlined' ? 'transparent' : timelineColor.value
  )

  return { timelineColor, headBackgroundColor }
}
