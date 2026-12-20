<script setup lang="ts">
/**
 * S7 · 16-token 块的软硬落地（盘活原 Kernel 占位页）：
 * 直接承接 S6 悬念「为何选择粒度定在 16-token？」：
 * 左半（存储侧伏笔）：16 × 256 B = 4 KiB（与 4 KiB 存储页对齐，减少潜在读放大）+ 1M 仅 ~1.15 GiB 轻索引常驻 HBM → 埋下 MFlashKV 伏笔
 * 右半（Kernel 侧解法）：切细至 B_k=16 使 1M 候选块顶满 65,536 (= 2¹⁶) → 单条 uint32 打包 FP16 块得分 + 16-bit 块 ID 归约
 */
</script>

<template>
  <div class="tk-stage">
    <svg class="tk-svg" viewBox="0 0 1456 590" role="img" aria-label="16-token 块的 4 KiB 存储页对齐与 uint32 打包 TopK 归约">
      <defs>
        <marker id="tk-arr-mag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#b8348c" />
        </marker>
      </defs>

      <!-- ==================== 左栏：存储侧——为何偏偏定在 16-token？ ==================== -->
      <rect x="4" y="4" width="714" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="28" y="38" class="k-sec k-ochre">1. 存储侧动因：<tspan class="k-mi">B</tspan><tspan class="k-sub">k</tspan> = 16 正好拼满 4 KiB 存储页</text>
      <line x1="28" y1="54" x2="694" y2="54" stroke="#d8d3cb" stroke-width="1.2" />

      <text x="28" y="88" class="k-bold k-ink">主分支：16 个连续 token × 256 B FP8 共享 KV</text>

      <!-- t0..t15 紧凑排布：16 × 41.5 = 664px -->
      <g transform="translate(28, 104)">
        <g v-for="i in 16" :key="i">
          <rect :x="(i - 1) * 41.6" y="0" width="38" height="54" rx="4" fill="#dde9ef" stroke="#307da9" stroke-width="1.4" />
          <text :x="(i - 1) * 41.6 + 19" y="23" text-anchor="middle" class="k-tok-id">t{{ i - 1 }}</text>
          <text :x="(i - 1) * 41.6 + 19" y="43" text-anchor="middle" class="k-tok-b">256B</text>
        </g>
      </g>

      <rect x="28" y="174" width="664" height="52" rx="8" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2" />
      <text x="360" y="206" text-anchor="middle" class="k-bold-lg k-ochre">16 × 256 B (FP8) = 4 KiB（与 4 KiB 存储页对齐，减少潜在读放大）</text>

      <!-- 独立索引分支 -->
      <text x="28" y="266" class="k-bold k-mag">独立索引分支：4:1 FP4 压缩键可全量常驻 HBM</text>

      <rect x="28" y="282" width="664" height="40" rx="7" fill="#f3dfec" stroke="#b8348c" stroke-width="1.5" stroke-dasharray="6 4" />
      <text x="360" y="308" text-anchor="middle" class="k-body k-mag">
        16 × 原始 Index K（独立投影 <tspan class="k-mi-sm">W</tspan><tspan class="k-sub-sm">K</tspan><tspan class="k-sup-sm">I</tspan>，128d，非从主 KV 池化）
      </text>

      <line x1="106" y1="322" x2="106" y2="358" stroke="#b8348c" stroke-width="1.8" marker-end="url(#tk-arr-mag)" />
      <line x1="275" y1="322" x2="275" y2="358" stroke="#b8348c" stroke-width="1.8" marker-end="url(#tk-arr-mag)" />
      <line x1="444" y1="322" x2="444" y2="358" stroke="#b8348c" stroke-width="1.8" marker-end="url(#tk-arr-mag)" />
      <line x1="613" y1="322" x2="613" y2="358" stroke="#b8348c" stroke-width="1.8" marker-end="url(#tk-arr-mag)" />

      <g v-for="idx in 4" :key="idx">
        <rect :x="28 + (idx - 1) * 169" y="364" width="157" height="64" rx="8" fill="#faf8f4" stroke="#b8348c" stroke-width="1.8" />
        <text :x="28 + (idx - 1) * 169 + 78.5" y="392" text-anchor="middle" class="k-bold-sm k-mag">
          压缩键 <tspan class="k-mi-sm">k̄</tspan><tspan class="k-sub-sm">{{ idx - 1 }}</tspan><tspan class="k-sup-sm">I</tspan>
        </text>
        <text :x="28 + (idx - 1) * 169 + 78.5" y="415" text-anchor="middle" class="k-xs k-ink">
          4:1 <tspan class="k-mi-sm">q̂</tspan> · FP4 (68/72B)
        </text>
      </g>

      <!-- 埋伏笔框 -->
      <rect x="28" y="452" width="664" height="114" rx="8" fill="#dde9ef" stroke="#307da9" stroke-width="1.6" />
      <text x="48" y="484" class="k-bold k-blue">架构伏笔：为后续两层前瞻与 MFlashKV 铺好地基</text>
      <text x="48" y="514" class="k-body">• 68 层全量 4:1 索引仅 <tspan class="k-mono k-purple">1.13–1.20 KiB/tok</tspan>（1M 约 1.15 GiB 常驻 HBM）</text>
      <text x="48" y="544" class="k-body">• 主 KV 按 4 KiB 页粒度落盘，decode 期只异步换入命中的冷块</text>

      <!-- ==================== 右栏：Kernel 侧——1M 候选块顶满 uint16 的归约解法 ==================== -->
      <rect x="738" y="4" width="714" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="762" y="38" class="k-sec k-green">2. Kernel 侧代价：1M 候选块顶满 uint16 → uint32 打包 TopK</text>
      <line x1="762" y1="54" x2="1428" y2="54" stroke="#d8d3cb" stroke-width="1.2" />

      <!-- 候选块算式 -->
      <rect x="762" y="74" width="664" height="86" rx="8" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.4" />
      <text x="782" y="104" class="k-bold-sm k-ink">较 MSA-v1（128-tok 块，8,192 候选）切细 8× 至 16-tok：</text>
      <text x="782" y="138" class="k-mono-lg k-crimson">1,048,576 ÷ 16 = 65,536 块 (= 2<tspan class="k-sup">16</tspan>) → 68 层每步各选 Top-128</text>

      <!-- uint32 寄存器位宽图 -->
      <text x="762" y="198" class="k-bold k-green">核内单字打包：一次 32-bit 比较同时完成「得分排序 + 块 ID 绑定」</text>

      <text x="762"  y="228" class="k-tick">bit 31</text>
      <text x="1094" y="228" text-anchor="middle" class="k-tick-b">bit 16 │ bit 15</text>
      <text x="1426" y="228" text-anchor="end" class="k-tick">bit 0</text>

      <rect x="762" y="240" width="328" height="86" rx="9" fill="#d9e8df" stroke="#2f6b4f" stroke-width="2.2" />
      <text x="926" y="276" text-anchor="middle" class="k-big k-green">高 16 位 · FP16 保序得分</text>
      <text x="926" y="306" text-anchor="middle" class="k-xs k-green">高位直接决定无符号整数大小</text>

      <rect x="1098" y="240" width="328" height="86" rx="9" fill="#dde9ef" stroke="#307da9" stroke-width="2.2" />
      <text x="1262" y="276" text-anchor="middle" class="k-big k-blue">低 16 位 · 块 ID (0..65,535)</text>
      <text x="1262" y="306" text-anchor="middle" class="k-xs k-blue">恰好无损索引 1M 全部候选块</text>

      <!-- 两两对比：朴素 torch.topk ≠ 原生 uint32 -->
      <rect x="762" y="356" width="314" height="210" rx="9" fill="#efdcda" stroke="#a3202c" stroke-width="1.6" stroke-dasharray="6 4" />
      <rect x="780" y="374" width="196" height="28" rx="4" fill="#a3202c" />
      <text x="878" y="393" text-anchor="middle" class="k-pill">朴素 torch.topk</text>
      <text x="780" y="432" class="k-body-sm">• 得分与索引分表读写</text>
      <text x="780" y="464" class="k-body-sm">• 68L × 65K 块反复搬运</text>
      <text x="780" y="496" class="k-body-sm">• 1M 下归约延迟显著暴露</text>
      <text x="780" y="544" class="k-xs k-crimson">不能直接套通用框架默认核</text>

      <circle cx="1094" cy="461" r="16" fill="#efdcda" stroke="#a3202c" stroke-width="1.8" />
      <text x="1094" y="468" text-anchor="middle" class="k-clash">≠</text>

      <rect x="1112" y="356" width="314" height="210" rx="9" fill="#d9e8df" stroke="#2f6b4f" stroke-width="2" />
      <rect x="1130" y="374" width="212" height="28" rx="4" fill="#2f6b4f" />
      <text x="1236" y="393" text-anchor="middle" class="k-pill">原生 uint32 单指令归约</text>
      <text x="1130" y="432" class="k-body-sm">• 单字原生比较同步带出 ID</text>
      <text x="1130" y="464" class="k-body-sm">• 无需维护双数组搬运</text>
      <text x="1130" y="496" class="k-body-sm">• 选块后直连 MFlashKV 预取</text>
      <text x="1130" y="544" class="k-xs k-green">配合 4:1 索引压进前瞻窗口</text>
    </svg>
  </div>
</template>

<style scoped>
.tk-stage { display: flex; align-items: center; height: 100%; }
.tk-svg { width: 100%; height: auto; display: block; }

.k-sec     { font: 700 18px / 1 var(--title-font); }
.k-big     { font: 700 18.5px / 1 var(--body-font); }
.k-bold-lg { font: 700 16px / 1 var(--body-font); }
.k-bold    { font: 700 16px / 1 var(--body-font); }
.k-bold-sm { font: 700 14.5px / 1 var(--body-font); }
.k-body    { font: 400 15.5px / 1 var(--body-font); fill: #302f2c; }
.k-body-sm { font: 400 15px / 1 var(--body-font); fill: #302f2c; }
.k-mono    { font: 700 15px / 1 var(--mono-font); }
.k-mono-lg { font: 700 16px / 1 var(--mono-font); }
.k-pill    { font: 700 15px / 1 var(--body-font); fill: #faf8f4; }
.k-xs      { font: 600 13.5px / 1 var(--body-font); }
.k-tick    { font: 500 13.5px / 1 var(--mono-font); fill: #6e6b64; }
.k-tick-b  { font: 700 14px / 1 var(--mono-font); fill: #302f2c; }
.k-clash   { font: 700 19px / 1 var(--mono-font); fill: #a3202c; }
.k-tok-id  { font: 700 12.5px / 1 var(--mono-font); fill: #17516d; }
.k-tok-b   { font: 500 10.5px / 1 var(--mono-font); fill: #6e6b64; }

.k-mi     { font: italic 700 19px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.k-mi-sm  { font: italic 700 16px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.k-sub    { font: italic 700 13px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: sub; }
.k-sub-sm { font: normal 700 11px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: sub; }
.k-sup    { font: normal 700 11.5px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: super; }
.k-sup-sm { font: normal 700 11px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: super; }

.k-ink     { fill: #302f2c; }
.k-blue    { fill: #17516d; }
.k-mag     { fill: #8a2068; }
.k-ochre   { fill: #6a4316; }
.k-green   { fill: #1e4b36; }
.k-purple  { fill: #4b2e68; }
.k-crimson { fill: #8b1a25; }
</style>
