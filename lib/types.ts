export interface TimelineItem {
  label: string
  id?: string | number
  slotName?: string
  [key: string]: unknown
}

export type TimelineMode = 'light' | 'dark'
export type TimelineFill = 'filled' | 'outlined'
export type TimelineAlign = 'left' | 'right'

export interface TimelineProps {
  items: TimelineItem[]
  mode?: TimelineMode
  fill?: TimelineFill
  colored?: string
  align?: TimelineAlign
}
