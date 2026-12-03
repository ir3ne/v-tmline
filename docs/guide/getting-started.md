<script setup> import BasicExample from '/examples/basic.vue' </script>

# Getting Started

`v-tmline` is a flexible and customizable timeline component for Vue 3 applications. Display a vertical timeline of events with customizable styles, alignments, and content. For both light and dark themes. 🌝 🌚

Feel free to report [issues](https://github.com/ir3ne/v-tmline/issues/new?template=Blank+issue), make PR's and start [discussions](https://github.com/ir3ne/v-tmline/discussions/new/choose).

## Installation

::: code-group

```bash [pnpm]
pnpm add v-tmline
```

```bash [npm]
npm add v-tmline
```

```bash [yarn]
yarn add v-tmline
```
:::

`vue` (`^3.5.0`) is a peer dependency: it must be installed in your project, which any Vue 3 application already does.

## Usage

Import and use the component in your Vue application. Styles are bundled with the component, so no extra CSS import is needed:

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

## TypeScript

The package ships its own type declarations. These types are exported: `TimelineItem`, `TimelineProps`, `TimelineMode`, `TimelineFill` and `TimelineAlign`.

```ts
import type { TimelineItem, TimelineMode } from 'v-tmline'
```
