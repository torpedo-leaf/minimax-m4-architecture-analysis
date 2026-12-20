<script setup lang="ts">
import { computed, useId } from 'vue'
import { flowNodes, miniBoxes, miniBoxOf, miniEdges, miniSize, type FlowNodeKey, type MiniBox } from '../data/flow'

const props = defineProps<{ node: FlowNodeKey; name?: string; detail?: string; loop?: boolean }>()

const uid = useId()
const def = computed(() => flowNodes[props.node])
const activeKey = computed(() => miniBoxOf[props.node])
const label = computed(() => props.name ?? def.value.label.split(' · ').pop() ?? def.value.label)
const boxes = Object.entries(miniBoxes) as [string, MiniBox][]
</script>

<template>
  <aside class="flow-mini" :aria-label="`当前步骤：${label}`">
    <div class="fm-head" :data-tone="def.tone">
      <b>{{ label }}</b>
      <span v-if="detail">{{ detail }}</span>
    </div>

    <svg :viewBox="`0 0 ${miniSize.w} ${miniSize.h}`" aria-hidden="true">
      <defs>
        <marker :id="`${uid}-loop-arrow`" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M1 1 L9 5 L1 9 Z" fill="var(--tone-config)" />
        </marker>
      </defs>
      <path
        v-for="e in miniEdges"
        :key="e.d"
        :d="e.d"
        class="edge"
        :class="{ dashed: e.dashed, 'loop-on': e.loop && loop }"
        :marker-end="e.loop && loop ? `url(#${uid}-loop-arrow)` : undefined"
        fill="none"
      />
      <g v-for="[key, b] in boxes" :key="key">
        <rect
          v-if="key === activeKey"
          :x="b.x - 14" :y="b.y - 14" :width="b.w + 28" :height="b.h + 28" rx="22"
          class="halo" :data-tone="b.tone"
        />
        <rect
          :x="b.x" :y="b.y" :width="b.w" :height="b.h" rx="14"
          class="box" :class="{ active: key === activeKey, gray: b.gray }" :data-tone="b.tone"
        />
      </g>
    </svg>
  </aside>
</template>

<style scoped>
.flow-mini {
  display: inline-flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  width: 292px;
  padding: 10px 12px 9px;
  border: 1px solid var(--rule);
  border-radius: 6px;
  background: var(--surface);
}
.fm-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}
.fm-head b {
  color: var(--tone);
  font: 600 18px / 1.2 var(--body-font);
}
.fm-head span {
  color: var(--muted);
  font: 400 14px / 1.2 var(--mono-font);
}
svg { display: block; width: 268px; height: auto; }
.edge { stroke: var(--neutral); stroke-width: 10; stroke-linejoin: round; opacity: 0.5; }
.edge.dashed { stroke-dasharray: 22 16; }
.box {
  fill: color-mix(in srgb, var(--tone, var(--neutral)) 16%, var(--surface));
  stroke: var(--tone, var(--neutral));
  stroke-width: 9;
  opacity: 0.45;
}
.box.active { fill: var(--tone); opacity: 1; }
.halo { fill: color-mix(in srgb, var(--tone) 24%, transparent); }
</style>
