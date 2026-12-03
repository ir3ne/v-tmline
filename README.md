<h1 align="center">
  Vue Timeline Component
</h1>
<p align="center">
  <a href="https://github.com/ir3ne/v-tmline/">
    <img src="https://img.shields.io/badge/release-v1.6.0-bada55%20
	">
  </a>
  <a href="https://www.npmjs.com/package/v-tmline">
    <img src="https://img.shields.io/badge/unpacked_size-17.0_kB-bada55%20">
  </a>
<p>

<p align="center">
 A flexible and customizable timeline component for Vue 3 applications.<br> Display a vertical timeline of events with customizable styles, alignments, and content. <br>For both light and dark themes. 🌝 🌚
<p>

<p align="center">
  Feel free to report <a href="https://github.com/ir3ne/v-tmline/issues/new?template=Blank+issue">issues</a>, make PR's and start <a href="https://github.com/ir3ne/v-tmline/discussions/new/choose">discussions</a>.
<p>

<p align="center">
  <img src="https://raw.githubusercontent.com/ir3ne/v-tmline/main/docs/public/logo.svg" alt="v-tmline-logo">
</p>

## Live demo

[Official Documentation](https://ir3ne.github.io/v-tmline/)

## Npm package page

[v-tmline](https://www.npmjs.com/package/v-tmline)

## Features

- Customizable bullets style: filled or outlined
- Custom colors
- Left and right alignment
- Support slots and named slots
- Support for light and dark mode

![dark-light-mode](https://raw.githubusercontent.com/ir3ne/v-tmline/edc69d434e40ed269690d530bc5f67e48010b4ef/assets/dark-light-mode.png)

## Installation

```bash
npm install v-tmline
```

`vue` (`^3.5.0`) is a peer dependency: it must be installed in your project, which any Vue 3 application already does.

## Usage

Import and use the component in your Vue application. Styles are bundled with the component: no extra CSS import is needed.

```vue
<script setup lang="ts">
import Timeline from 'v-tmline'
import type { TimelineItem } from 'v-tmline'

const timelineItems: TimelineItem[] = [
  {
	id: 1,
	label: 'First Point'
  },
  {
	id: 2,
	label: 'Second Point'
  },
  {
	id: 3,
	label: 'Third Point'
  }
]
</script>

<template>
  <Timeline :items="timelineItems" />
</template>
```

## Props

| Prop | Type | Default | Description | Available Options |
|------|------|---------|-------------|-------------------|
| items | `TimelineItem[]` | required | Array of timeline items. Each item must be an object with at least a `label` property | - |
| mode | `'light' \| 'dark'` | `'light'` | Theme mode of the timeline | 'light', 'dark' |
| fill | `'filled' \| 'outlined'` | `'filled'` | Style of timeline dots | 'filled', 'outlined' |
| colored | `string` | `''` | Custom color for the timeline (CSS color value) | Any valid CSS color |
| align | `'left' \| 'right'` | `'left'` | Alignment of the timeline | 'left', 'right' |

## Timeline Items

Each item in the `items` array has the following structure:

```ts
interface TimelineItem {
  label: string          // Required text to display
  id?: string | number   // Optional unique identifier, used as the list key
  slotName?: string      // Optional name of a custom slot used to render this item
  [key: string]: unknown // Any additional data, available in slots
}
```

## TypeScript

The following types are exported: `TimelineItem`, `TimelineProps`, `TimelineMode`, `TimelineFill` and `TimelineAlign`.

```ts
import type { TimelineItem, TimelineMode } from 'v-tmline'
```

## Customization

### Basic Timeline

```vue
<template>
  <Timeline :items="[
    { label: 'Started project' },
    { label: 'Released v1.0' },
    { label: 'Added new features' }
  ]" />
</template>
```

### Custom Colored Timeline

```vue
<template>
  <Timeline
    :items="timelineItems"
    colored="#2196F3"
  />
</template>
```

### Dark Mode Timeline

```vue
<template>
  <Timeline
    :items="timelineItems"
    mode="dark"
  />
</template>
```

### Right-Aligned Timeline

```vue
<template>
  <Timeline
    :items="timelineItems"
    align="right"
  />
</template>
```

### Custom Content using Slots

You can customize the content of each timeline item using the slot feature: default or named slot.

#### Default Slot

```vue
<template>
  <Timeline :items="timelineItems">
    <!-- Default slot -->
	<template #item="{ item }">
		<div>Default: {{ item.label }}</div>
	</template>
  </Timeline>
</template>
```
Slots receive `{ item, index }`.

#### Named Slot

Set `slotName` on an item to render it with a matching named slot. If no slot with that name is provided, the `label` is shown.

```vue
<template>
  <Timeline :items="timelineItems">
  <!-- Custom slot for work items -->
	<template #work="{ item }">
		<div class="work-item">
			<h3>💫 {{ item.label }}</h3>
			<p>{{ item.company }}</p>
		</div>
	</template>

		<!-- Custom slot for education items -->
	<template #education="{ item }">
		<div class="education-item">
			<h3>📚 {{ item.label }}</h3>
			<p>{{ item.school }}</p>
		</div>
	</template>
  </Timeline>
</template>
```

## Styling

The component uses the following CSS classes that you can override:

- `.re-timeline` - Main timeline container
- `.re-timeline-item` - Individual timeline item
- `.re-timeline-item-tail` - Timeline connector line
- `.re-timeline-item-head` - Timeline dot
- `.re-timeline-item-content` - Content container

## Full Example

```vue
<script setup lang="ts">
import Timeline from 'v-tmline'
import type { TimelineItem } from 'v-tmline'

const timelineItems: TimelineItem[] = [
  {
    id: 1,
    label: 'Project Started',
  },
  {
    id: 2,
    label: 'First Milestone',
  },
  {
    id: 3,
    label: 'Project Completed',
  }
]
</script>

<template>
  <Timeline
    :items="timelineItems"
    mode="light"
    fill="filled"
    colored="#2196F3"
    align="left"
  >
    <template #item="{ item }">
      <div class="custom-timeline-content">
        <h3>{{ item.label }}</h3>
        <p>Custom content here</p>
      </div>
    </template>
  </Timeline>
</template>

<style scoped>
.custom-timeline-content {
  padding: 10px;
  border-radius: 4px;
  background-color: #f5f5f5;
}
</style>
```

## License

[MIT License](./LICENSE)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
