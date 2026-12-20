<script setup lang="ts">
/**
 * S12 · 视觉路由分叉（纯讲 Block-Wise Expert-Choice，拿掉投机头聚焦主线）：
 * 左：fig-1b-moe-split.svg（L4–L67 文本 Token-Choice vs 视觉 Expert-Choice 双分图）
 * 右：上为 16-tok 块均 24 专家算术直观；下为「文本整齐 [N, 4] 矩阵 ≠ 视觉变长 Ragged 扇出（含 0 分派）」直观格子图
 */
</script>

<template>
  <div class="vm-stage">
    <div class="vm-left">
      <img src="/fig-1b-moe-split.svg" alt="L4-L67 模态分叉 MoE：文本 Token-Choice vs 视觉 Expert-Choice" class="vm-img" />
    </div>

    <div class="vm-right">
      <svg class="vm-svg" viewBox="0 0 700 520" role="img" aria-label="视觉 Block-Wise Expert-Choice 均值 24 专家与变长 Ragged 路由矩阵对比">
        <rect x="4" y="4" width="692" height="512" rx="10" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.3" />

        <!-- ==================== 上半：16-token 视觉块为何均 24 专家 + 允许 0 分派 ==================== -->
        <text x="26" y="36" class="v-sec v-crimson">1. 视觉块反向选 token：小块触发高扇出与 0 分派</text>
        <text x="26" y="60" class="v-xs v-muted">
          每个专家从连续视觉块 <tspan class="v-mi-sm">B</tspan> 反选
          <tspan class="v-mi-sm">c</tspan><tspan class="v-sub-sm">B</tspan> = min(⌈4|<tspan class="v-mi-sm">B</tspan>| / 384⌉, |<tspan class="v-mi-sm">B</tspan>|) 个 token（例：|<tspan class="v-mi-sm">B</tspan>| = 16 时 <tspan class="v-mi-sm">c</tspan><tspan class="v-sub-sm">B</tspan> = 1）
        </text>

        <rect x="26" y="76" width="174" height="62" rx="7" fill="#efdcda" stroke="#a3202c" stroke-width="1.8" />
        <text x="113" y="103" text-anchor="middle" class="v-big v-crimson">384 专家</text>
        <text x="113" y="125" text-anchor="middle" class="v-xs v-crimson">各自反选 <tspan class="v-mi-sm">c</tspan><tspan class="v-sub-sm">B</tspan> = 1</text>

        <text x="218" y="114" text-anchor="middle" class="v-big v-muted">÷</text>

        <rect x="236" y="76" width="174" height="62" rx="7" fill="#f3dfec" stroke="#b8348c" stroke-width="1.6" />
        <text x="323" y="103" text-anchor="middle" class="v-big v-mag">16 视觉 tok</text>
        <text x="323" y="125" text-anchor="middle" class="v-xs v-mag">连续视觉块 |<tspan class="v-mi-sm">B</tspan>| = 16</text>

        <text x="428" y="114" text-anchor="middle" class="v-big v-muted">=</text>

        <rect x="446" y="76" width="228" height="62" rx="7" fill="#a3202c" />
        <text x="560" y="103" text-anchor="middle" class="v-big-w">均值 24 专家 / tok</text>
        <text x="560" y="125" text-anchor="middle" class="v-sub-w">且允许部分 token 0 分派</text>

        <!-- ==================== 下半：路由矩阵形状直观对照（整齐 [N, 4] ≠ 变长 Ragged） ==================== -->
        <line x1="26" y1="158" x2="674" y2="158" stroke="#d8d3cb" stroke-width="1.2" />
        <text x="26" y="188" class="v-sec v-blue">2. 路由矩阵形状冲突：固定行宽 ≠ 变长 Ragged 扇出</text>

        <!-- 上格子框：文本 Token-Choice 整齐 [N, 4] -->
        <rect x="26" y="204" width="648" height="100" rx="8" fill="#f6f3ed" stroke="#8c5c21" stroke-width="1.5" />
        <text x="42" y="227" class="v-bold v-ochre">文本 Token-Choice（固定 [<tspan class="v-mi-sm">N</tspan>, 4]）</text>
        <text x="658" y="227" text-anchor="end" class="v-xs v-muted">契合现有静态 top-<tspan class="v-mi-sm">k</tspan> 缓冲</text>

        <!-- 3 行整齐 4 格 -->
        <g transform="translate(42, 238)">
          <g v-for="(row, ri) in [['T0', 'E12', 'E48', 'E91', 'E305'], ['T1', 'E04', 'E77', 'E128', 'E210']]" :key="'tr-' + ri">
            <text x="0" :y="ri * 28 + 16" class="v-row-lbl v-ochre">{{ row[0] }}</text>
            <g v-for="ci in 4" :key="'tc-' + ri + '-' + ci">
              <rect :x="34 + (ci - 1) * 74" :y="ri * 28" width="64" height="22" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.2" />
              <text :x="66 + (ci - 1) * 74" :y="ri * 28 + 15" text-anchor="middle" class="v-cell v-ochre">{{ row[ci] }}</text>
            </g>
          </g>
          <!-- 右侧对齐虚线标尺 -->
          <line x1="336" y1="-2" x2="336" y2="54" stroke="#8c5c21" stroke-width="1.5" stroke-dasharray="4 3" />
          <text x="352" y="20" class="v-xs v-ochre">每行严格等宽（<tspan class="v-mi-sm">k</tspan> = 4）</text>
          <text x="352" y="42" class="v-micro">无空槽 · 无峰值填充浪费</text>
        </g>

        <!-- 中央 ≠ 徽章 -->
        <circle cx="350" cy="316" r="14" fill="#efdcda" stroke="#a3202c" stroke-width="1.8" />
        <text x="350" y="322" text-anchor="middle" class="v-clash">≠</text>

        <!-- 下格子框：视觉 Expert-Choice 变长 Ragged 扇出（含 0 分派！） -->
        <rect x="26" y="330" width="648" height="172" rx="8" fill="#efdcda" fill-opacity="0.34" stroke="#a3202c" stroke-width="1.9" />
        <text x="42" y="354" class="v-bold v-crimson">视觉 Expert-Choice（变长 <tspan class="v-mi-sm">k</tspan> ∈ [0, 384]）</text>
        <text x="658" y="354" text-anchor="end" class="v-xs v-crimson">同一 batch 难以直接混排</text>

        <!-- 3 行参差不齐的变长格子 -->
        <g transform="translate(42, 368)">
          <!-- V0: 超长高扇出 -->
          <text x="0" y="16" class="v-row-lbl v-crimson">V0</text>
          <rect v-for="(e, ei) in ['E01', 'E03', 'E07', 'E12', 'E19', 'E25', 'E41']" :key="'v0-' + ei" :x="34 + ei * 62" y="0" width="54" height="22" rx="4" fill="#a3202c" />
          <text v-for="(e, ei) in ['E01', 'E03', 'E07', 'E12', 'E19', 'E25', 'E41']" :key="'v0t-' + ei" :x="61 + ei * 62" y="15" text-anchor="middle" class="v-cell-w">{{ e }}</text>
          <rect x="468" y="0" width="144" height="22" rx="4" fill="#efdcda" stroke="#a3202c" stroke-width="1.3" stroke-dasharray="4 3" />
          <text x="540" y="15" text-anchor="middle" class="v-cell v-crimson">··· 高扇出（例 38 路）</text>

          <!-- V1: 中短行 -->
          <text x="0" y="46" class="v-row-lbl v-crimson">V1</text>
          <rect v-for="(e, ei) in ['E02', 'E18', 'E44']" :key="'v1-' + ei" :x="34 + ei * 62" y="30" width="54" height="22" rx="4" fill="#c7545e" />
          <text v-for="(e, ei) in ['E02', 'E18', 'E44']" :key="'v1t-' + ei" :x="61 + ei * 62" y="45" text-anchor="middle" class="v-cell-w">{{ e }}</text>
          <text x="230" y="45" class="v-micro">选中数剧烈波动，按峰值补齐将拖垮显存与通信</text>

          <!-- V2: 0 专家分派（空槽！） -->
          <text x="0" y="76" class="v-row-lbl v-muted">V2</text>
          <rect x="34" y="60" width="388" height="22" rx="4" fill="#faf8f4" stroke="#655e55" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="228" y="75" text-anchor="middle" class="v-cell v-crimson">✕ 0 路由分派（仅过共享专家 · 占位 -1 哨兵）</text>
          <rect x="434" y="60" width="178" height="22" rx="4" fill="#a3202c" />
          <text x="523" y="75" text-anchor="middle" class="v-cell-w">直接击穿开源引擎核</text>
        </g>

        <!-- 底部切块语义提醒 -->
        <text x="42" y="488" class="v-xs v-ink">• 另须保持视觉块 <tspan class="v-mi-sm">B</tspan> 完整：Chunked Prefill / Prefix Cache 切碎块会破坏列间竞争语义</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.vm-stage {
  display: grid;
  grid-template-columns: 580fr 700fr;
  gap: 22px;
  align-items: center;
  height: 100%;
}
.vm-left, .vm-right { min-width: 0; }
.vm-img, .vm-svg { display: block; width: 100%; height: auto; }

.v-sec     { font: 700 17px / 1 var(--title-font); }
.v-big     { font: 700 20px / 1 var(--mono-font); }
.v-big-w   { font: 700 19px / 1 var(--body-font); fill: #faf8f4; }
.v-sub-w   { font: 500 13.5px / 1 var(--body-font); fill: #efdcda; }
.v-bold    { font: 700 15.5px / 1 var(--body-font); }
.v-row-lbl { font: 700 13.5px / 1 var(--mono-font); }
.v-cell    { font: 700 12.5px / 1 var(--mono-font); }
.v-cell-w  { font: 700 12.5px / 1 var(--mono-font); fill: #faf8f4; }
.v-xs      { font: 600 13.5px / 1 var(--body-font); }
.v-micro   { font: 500 12.5px / 1 var(--body-font); fill: #6e6b64; }
.v-clash   { font: 700 18px / 1 var(--mono-font); fill: #a3202c; }
.v-mi-sm   { font: italic 700 14.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; }
.v-sub-sm  { font: italic 700 10px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; baseline-shift: sub; }

.v-ink     { fill: #302f2c; }
.v-muted   { fill: #6e6b64; }
.v-blue    { fill: #17516d; }
.v-ochre   { fill: #6a4316; }
.v-mag     { fill: #702b4a; }
.v-crimson { fill: #8b1a25; }
</style>
