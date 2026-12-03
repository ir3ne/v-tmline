---
outline: deep
---

# Props

| Prop | Type | Default | Description | Available Options |
|------|------|---------|-------------|-------------------|
| `items` | `TimelineItem[]` | required | Array of timeline items. Each item must be an object with at least a `label` property | - |
| `colored` | `string` | `''` | Custom color for the timeline (CSS color value) | Any valid CSS color |
| `fill` | `'filled' \| 'outlined'` | `'filled'` | Style of timeline dots | 'filled', 'outlined' |
| `align` | `'left' \| 'right'` | `'left'` | Alignment of the timeline | 'left', 'right' |
| `mode` | `'light' \| 'dark'` | `'light'` | Theme mode of the timeline | 'light', 'dark' |

## TimelineItem

```ts
interface TimelineItem {
  label: string          // Required text to display
  id?: string | number   // Optional unique identifier, used as the list key
  slotName?: string      // Optional name of a custom slot used to render this item
  [key: string]: unknown // Any additional data, available in slots
}
```
