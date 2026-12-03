<template>
  <ul :class="timelineClasses" class="re-timeline">
    <li
      v-for="(item, idx) in items"
      :key="getItemKey(item, idx)"
      class="re-timeline-item"
    >
      <div
        class="re-timeline-item-tail"
        :style="{ borderInlineStart: `2px solid ${timelineColor}` }"
      ></div>
      <div
        class="re-timeline-item-head"
        :style="{
          backgroundColor: headBackgroundColor,
          borderColor: timelineColor
        }"
      ></div>
      <div class="re-timeline-item-content">
        <slot
          name="item"
          :item="item"
          :index="idx"
          v-if="!item.slotName"
        >
          {{ item.label }}
        </slot>
        <!-- Dynamic named slot -->
        <slot
          v-else
          :name="item.slotName"
          :item="item"
          :index="idx"
        >
          {{ item.label }}
        </slot>
      </div>
    </li>
  </ul>
</template>

<script setup lang="ts">
import { useTimelineProps } from './composables/useTimelineProps'
import { useTimelineStyles } from './composables/useTimelineStyles'
import type { TimelineItem, TimelineProps } from './types'

const props = withDefaults(defineProps<TimelineProps>(), {
  mode: 'light',
  fill: 'filled',
  colored: '',
  align: 'left'
})

defineSlots<{
  item?(props: { item: TimelineItem; index: number }): unknown
  [slotName: string]: ((props: { item: TimelineItem; index: number }) => unknown) | undefined
}>()

const { timelineClasses } = useTimelineProps(props)
const { timelineColor, headBackgroundColor } = useTimelineStyles(props)

const getItemKey = (item: TimelineItem, index: number) =>
  item.id ?? `timeline-item-${index}`
</script>
