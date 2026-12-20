<script setup lang="ts">
/**
 * 招牌定制图 2（S7）：5 模型 1M Indexer 扫描对称蝴蝶图
 * 左翼：1M 单 token 扫描算力（GFLOPs，满标 230 留出空气）
 * 中脊：模型名 + 索引层与压缩形态
 * 右翼：1M 单 token 扫描读字节（GB，满标 3.7 GB 留出空气；K3.1 叠加标出 MXFP4 1.63 GB vs FP8 3.17 GB）
 */
interface Row {
  name: string
  spec: string
  flops: number
  flopsLabel: string
  bytesGb: number
  bytesAltGb?: number
  barDtype?: string
  barAltDtype?: string
  bytesLabel: string
  highlight?: boolean
  tone: 'heavy' | 'm4' | 'light'
}

const MAX_FLOPS = 248
const MAX_BYTES = 4.65

const rows: Row[] = [
  {
    name: 'Kimi-K3.1-Pro',
    spec: '24L 独立 DSA · 1:1 · 32H',
    flops: 196.61,
    flopsLabel: '196.6 G',
    bytesGb: 3.17,
    bytesAltGb: 1.63,
    barAltDtype: 'MXFP4 (1.63)',
    barDtype: 'FP8',
    bytesLabel: '3.17 GB',
    tone: 'heavy',
  },
  {
    name: 'GLM-5.3',
    spec: '21 全层+57 共享 · 1:1 · 32H',
    flops: 172.03,
    flopsLabel: '172.0 G',
    bytesGb: 2.77,
    barDtype: 'FP8',
    bytesLabel: '2.77 GB',
    tone: 'heavy',
  },
  {
    name: 'MiniMax-M4（MSA2）',
    spec: '68L 全层 · 4:1 · 16H',
    flops: 69.63,
    flopsLabel: '69.6 G',
    bytesGb: 1.22,
    bytesAltGb: 1.16,
    barAltDtype: 'FP4',
    bytesLabel: '1.16–1.22 GB',
    highlight: true,
    tone: 'm4',
  },
  {
    name: 'GLM-5.3-Flash',
    spec: '11L 4:1 kpool · 32H',
    flops: 22.53,
    flopsLabel: '22.5 G',
    bytesGb: 0.36,
    barDtype: 'FP8',
    bytesLabel: '0.36 GB · FP8',
    tone: 'light',
  },
  {
    name: 'DeepSeek-V4.1-Flash',
    spec: 'CSA2 两级候选 + 跨层共享',
    flops: 21.02,
    flopsLabel: '21.0 G',
    bytesGb: 0.175,
    barDtype: 'FP4',
    bytesLabel: '0.17 GB · FP4',
    tone: 'light',
  },
]

const pctFlops = (v: number) => `${Math.max(3, (v / MAX_FLOPS) * 100).toFixed(1)}%`
const pctBytes = (v: number) => `${Math.max(3, (v / MAX_BYTES) * 100).toFixed(1)}%`
</script>

<template>
  <div class="bf-stage">
    <div class="bf-card">
      <!-- 列头 -->
      <div class="bf-header">
        <div class="bf-h-left">
          <span class="bf-axis-title">← 1M 扫描算力（GFLOPs / decode tok）</span>
        </div>
        <div class="bf-h-mid">模型与索引拓扑（十进制 1M 核算）</div>
        <div class="bf-h-right">
          <span class="bf-axis-title">1M 扫描读字节（GB / decode tok）→</span>
        </div>
      </div>

      <!-- 5 行蝴蝶条 -->
      <div class="bf-rows">
        <div
          v-for="r in rows"
          :key="r.name"
          class="bf-row"
          :class="{ 'is-m4': r.highlight }"
        >
          <!-- 左翼：算力（从右向左长） -->
          <div class="bf-wing bf-wing-left">
            <span class="bf-val bf-val-left" :class="`v-${r.tone}`">{{ r.flopsLabel }}</span>
            <div class="bf-bar-left" :class="`b-${r.tone}`" :style="{ width: pctFlops(r.flops) }"></div>
          </div>

          <!-- 中脊 -->
          <div class="bf-mid">
            <div class="bf-name">{{ r.name }}</div>
            <div class="bf-spec">{{ r.spec }}</div>
          </div>

          <!-- 右翼：读字节（从左向右长，数据类型直接标在条上） -->
          <div class="bf-wing bf-wing-right">
            <div class="bf-bar-stack" :style="{ width: pctBytes(r.bytesGb) }">
              <div class="bf-bar-right" :class="`b-${r.tone}`">
                <span v-if="!r.bytesAltGb && r.bytesGb >= 1.0 && r.barDtype" class="bf-in-bar">{{ r.barDtype }}</span>
                <span v-else-if="r.bytesAltGb && r.barDtype" class="bf-in-bar bf-in-outer">{{ r.barDtype }}</span>
              </div>
              <div
                v-if="r.bytesAltGb"
                class="bf-bar-alt"
                :class="`ba-${r.tone}`"
                :style="{ width: `${(r.bytesAltGb / r.bytesGb) * 100}%` }"
              >
                <span v-if="r.barAltDtype" class="bf-in-bar">{{ r.barAltDtype }}</span>
              </div>
            </div>
            <span class="bf-val bf-val-right" :class="`v-${r.tone}`">{{ r.bytesLabel }}</span>
          </div>
        </div>
      </div>

      <!-- 比例尺注脚 -->
      <div class="bf-scale-note">
        <span>左翼满标 248 GFLOPs（等比）</span>
        <span>注：Kimi-K3 为 24L 稠密 MLA，无稀疏 Indexer（1M 直接全量扫主缓存），故未列入本图</span>
        <span>右翼满标 4.65 GB（等比）</span>
      </div>
    </div>

    <!-- 底部两两定位对比带 -->
    <div class="bf-bottom">
      <div class="bf-take bf-take-green">
        <span class="bf-pill bf-pill-green">对比 GLM-5.3 / K3.1</span>
        <span class="bf-take-txt">算力降 <b>60%–65%</b> · 读字节较 FP8 降 <b>56%–63%</b>（较 MX4 降 <b>25%–29%</b>）</span>
      </div>
      <div class="bf-take bf-take-ochre">
        <span class="bf-pill bf-pill-ochre">对比 DS-V4.1-Flash</span>
        <span class="bf-take-txt">仍为 <b>3.31×</b> 算力 · <b>6.6–7.0×</b> 读字节 · 需两层前瞻隐藏</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.bf-stage {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 16px;
}
.bf-card {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: var(--surface);
  border: 1.5px solid var(--rule);
  border-radius: 12px;
  padding: 18px 24px 14px;
}
.bf-header {
  display: grid;
  grid-template-columns: 1fr 296px 1fr;
  align-items: center;
  gap: 18px;
  padding-bottom: 12px;
  border-bottom: 1.5px solid var(--rule);
}
.bf-h-left { text-align: right; }
.bf-h-mid  { text-align: center; font: 600 15.5px / 1.2 var(--mono-font); color: var(--muted); }
.bf-h-right { text-align: left; }
.bf-axis-title { font: 700 16.5px / 1.2 var(--body-font); color: var(--ink); }

.bf-rows {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 10px 0;
  gap: 8px;
}
.bf-row {
  display: grid;
  grid-template-columns: 1fr 296px 1fr;
  align-items: center;
  gap: 18px;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1.5px solid transparent;
}
.bf-row.is-m4 {
  background: #f1ebf7;
  border-color: var(--tone-operator);
}

.bf-wing {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 36px;
  min-width: 0;
}
.bf-wing-left  { justify-content: flex-end; }
.bf-wing-right { justify-content: flex-start; }

.bf-bar-left {
  height: 30px;
  border-radius: 5px 2px 2px 5px;
  flex: none;
}
.bf-bar-stack {
  position: relative;
  height: 30px;
  flex: none;
}
.bf-bar-right {
  position: absolute;
  inset: 0;
  border-radius: 2px 5px 5px 2px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bf-in-outer {
  margin-left: 52%;
}
.bf-bar-alt {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  border-radius: 2px 0 0 2px;
  border-right: 2px solid #faf8f4;
  display: flex;
  align-items: center;
  justify-content: center;
}
.bf-in-bar {
  font: 600 13px / 1 var(--mono-font);
  color: #faf8f4;
  white-space: nowrap;
}

.b-heavy { background: #8c5c21; opacity: 0.58; }
.ba-heavy { background: #8c5c21; opacity: 0.95; }
.b-m4    { background: var(--tone-operator); }
.ba-m4   { background: #4b2e68; }
.b-light { background: var(--tone-deploy); opacity: 0.72; }

.bf-val {
  font: 700 16px / 1.2 var(--mono-font);
  white-space: nowrap;
}
.v-heavy { color: #6a4316; }
.v-m4    { color: #4b2e68; font-size: 17px; }
.v-light { color: #17516d; }

.bf-mid {
  text-align: center;
  padding: 0 6px;
}
.bf-name {
  font: 700 18px / 1.25 var(--body-font);
  color: var(--ink);
  white-space: nowrap;
}
.bf-row.is-m4 .bf-name { color: #4b2e68; }
.bf-spec {
  margin-top: 2px;
  font: 500 14px / 1.2 var(--mono-font);
  color: var(--muted);
  white-space: nowrap;
}

.bf-scale-note {
  display: flex;
  justify-content: space-between;
  padding-top: 10px;
  border-top: 1px solid var(--rule);
  font: 400 13.5px / 1.2 var(--mono-font);
  color: var(--muted);
}

.bf-bottom {
  flex: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.bf-take {
  display: flex;
  align-items: center;
  gap: 12px;
  background: var(--surface);
  border: 1.5px solid var(--rule);
  border-radius: 8px;
  padding: 12px 16px;
}
.bf-take-green { border-left: 4.5px solid var(--tone-request); }
.bf-take-ochre { border-left: 4.5px solid var(--tone-gpu); }
.bf-pill {
  font: 700 15px / 1.2 var(--body-font);
  padding: 3px 10px;
  border-radius: 4px;
  color: #faf8f4;
  white-space: nowrap;
}
.bf-pill-green { background: var(--tone-request); }
.bf-pill-ochre { background: var(--tone-gpu); }
.bf-take-txt {
  font: 500 15.5px / 1.35 var(--body-font);
  color: var(--ink);
  white-space: nowrap;
}
.bf-take-txt b { font-family: var(--mono-font); font-weight: 700; }
</style>
