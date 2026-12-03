import { computed } from 'vue'
import type { TimelineProps } from '../types'

export function useTimelineProps(props: Required<TimelineProps>) {
  const timelineClasses = computed(() => ({
    [props.mode]: true,
    [props.fill]: true,
    [props.align]: true,
    [`colored-${props.colored}`]: !!props.colored
  }))

  return { timelineClasses }
}
