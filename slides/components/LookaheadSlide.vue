<script setup lang="ts">
/**
 * S9 · 两层前瞻：
 * 上：极简「常规无前瞻（串行关键路径）」条 ≠ 2-Layer Lookahead 流水重叠时序（fig-3a-lookahead.svg）
 * 下：1 vs 1 对称对照（MiniMax-M4 3-Slot 残差环 ≠ Kimi-K3 / K3.1-Pro 8 块 Block AttnRes）
 */
</script>

<template>
  <div class="la-stage">
    <!-- 顶部极简对照条：常规无前瞻路径（串行在关键路径） -->
    <div class="la-serial">
      <svg class="la-svg" viewBox="0 0 1320 76" role="img" aria-label="常规无前瞻路径：Indexer、KV Recall、Attention、MoE 串行在关键路径">
        <defs>
          <marker id="la-arr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0 1 L9 5 L0 9 Z" fill="#a3202c" />
          </marker>
        </defs>
        <rect x="4" y="3" width="1312" height="70" rx="10" fill="#faf8f4" stroke="#a3202c" stroke-width="1.4" stroke-dasharray="6 4" />
        <!-- 左侧标签 -->
        <rect x="20" y="16" width="150" height="24" rx="4" fill="#a3202c" />
        <text x="95" y="33" text-anchor="middle" class="s-pill">常规无前瞻路径</text>
        <text x="20" y="59" class="s-sub">Indexer 位于关键路径</text>

        <!-- 四个串行模块 -->
        <rect x="190" y="16" width="166" height="44" rx="6" fill="#f1ebf7" stroke="#6b468f" stroke-width="1.5" />
        <text x="273" y="43" text-anchor="middle" class="s-box s-purple">Indexer</text>

        <line x1="356" y1="38" x2="386" y2="38" stroke="#a3202c" stroke-width="1.8" marker-end="url(#la-arr-r)" />

        <rect x="392" y="16" width="218" height="44" rx="6" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.5" />
        <text x="501" y="43" text-anchor="middle" class="s-box s-ochre">KV Recall（卸载时）</text>

        <line x1="610" y1="38" x2="640" y2="38" stroke="#a3202c" stroke-width="1.8" marker-end="url(#la-arr-r)" />

        <rect x="646" y="16" width="176" height="44" rx="6" fill="#dde9ef" stroke="#307da9" stroke-width="1.5" />
        <text x="734" y="43" text-anchor="middle" class="s-box s-blue">Attention</text>

        <line x1="822" y1="38" x2="852" y2="38" stroke="#a3202c" stroke-width="1.8" marker-end="url(#la-arr-r)" />

        <rect x="858" y="16" width="142" height="44" rx="6" fill="#d9e8df" stroke="#2f6b4f" stroke-width="1.5" />
        <text x="929" y="43" text-anchor="middle" class="s-box s-green">MoE</text>

        <!-- 右侧串行阻塞结论 -->
        <rect x="1020" y="16" width="280" height="44" rx="6" fill="#efdcda" stroke="#a3202c" stroke-width="1.3" />
        <text x="1160" y="36" text-anchor="middle" class="s-warn">串行依赖 · 阻塞主计算</text>
        <text x="1160" y="53" text-anchor="middle" class="s-warn-sm">KV 未就绪则 Attention 等待</text>
      </svg>
    </div>

    <!-- 中间区：2-Layer Lookahead 流水重叠时序 -->
    <div class="la-top">
      <img src="/fig-3a-lookahead.svg" alt="MFlashKV 2-Layer Lookahead 流水重叠时序" class="la-img" />
    </div>

    <!-- 下半区：纯 SVG 同源图纸（1 vs 1 对称对照：M4 3-Slot 残差环 ≠ K3.1 Block AttnRes） -->
    <div class="la-bot">
      <svg class="la-svg" viewBox="0 0 1320 206" role="img" aria-label="跨层残差机制两两对照：M4 3-slot 残差环 对比 K3.1 Block AttnRes">
        <rect x="4" y="3" width="1312" height="200" rx="10" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.3" />
        <text x="26" y="29" class="l-sec l-blue">跨层残差机制两两对照：3-Slot 固定残差环 vs Block AttnRes</text>

        <!-- 左卡：MiniMax-M4（高亮主焦点） -->
        <rect x="26" y="42" width="602" height="148" rx="9" fill="#f3dfec" stroke="#b8348c" stroke-width="2" />
        <rect x="42" y="54" width="236" height="26" rx="5" fill="#b8348c" />
        <text x="160" y="72" text-anchor="middle" class="l-pill">MiniMax-M4 · 3-Slot 残差环</text>
        <text x="612" y="72" text-anchor="end" class="l-mono l-mag">跨 PP 42 KiB/tok (BF16)</text>

        <!-- 3 格固定环示意 -->
        <g transform="translate(100, 134)">
          <circle cx="0" cy="0" r="38" fill="#faf8f4" stroke="#b8348c" stroke-width="2" />
          <line x1="0" y1="0" x2="0" y2="-38" stroke="#b8348c" stroke-width="1.4" />
          <line x1="0" y1="0" x2="33" y2="19" stroke="#b8348c" stroke-width="1.4" />
          <line x1="0" y1="0" x2="-33" y2="19" stroke="#b8348c" stroke-width="1.4" />
          <path d="M0 0 L0 -38 A38 38 0 0 1 33 19 Z" fill="#b8348c" opacity="0.22" />
          <text x="15" y="-9" text-anchor="middle" class="l-mi l-mag">n−2</text>
          <text x="-17" y="-9" text-anchor="middle" class="l-mi l-muted">n−1</text>
          <text x="0" y="22" text-anchor="middle" class="l-mi l-muted">n</text>
        </g>

        <text x="160" y="109" class="l-bold l-ink">仅循环留存最近 2 层 pre-MoE 残差</text>
        <text x="160" y="133" class="l-body">• 固定显存地址循环覆写，完整兼容 CUDA Graph</text>
        <text x="160" y="155" class="l-body">• 跨 PP 仅传 <tspan class="l-mono-sm l-mag">3 × 7168 × 2 B (BF16) = 42 KiB/tok</tspan></text>
        <text x="160" y="177" class="l-mono-sm l-green">官方 64 req/rank 隐藏 28–31 ms/step（仅暴露 2.2–2.4 ms）</text>

        <!-- 中央 ≠ 冲突徽章 -->
        <circle cx="660" cy="116" r="17" fill="#efdcda" stroke="#a3202c" stroke-width="2" />
        <text x="660" y="123" text-anchor="middle" class="l-clash">≠</text>

        <!-- 右卡：Kimi-K3 / K3.1-Pro -->
        <rect x="692" y="42" width="602" height="148" rx="9" fill="#f6f3ed" stroke="#8c5c21" stroke-width="1.6" />
        <rect x="708" y="54" width="252" height="26" rx="5" fill="#8c5c21" />
        <text x="834" y="72" text-anchor="middle" class="l-pill">K3 / K3.1-Pro · Block AttnRes</text>
        <text x="1278" y="72" text-anchor="end" class="l-mono l-ochre">跨 PP 112 KiB/tok (BF16, 2.67×)</text>

        <!-- 8 块历史残差堆叠示意 -->
        <g transform="translate(712, 102)">
          <rect x="0"  y="0"  width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="31" y="0"  width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="62" y="0"  width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="93" y="0"  width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="0"  y="26" width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="31" y="26" width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="62" y="26" width="26" height="20" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
          <rect x="93" y="26" width="26" height="20" rx="4" fill="#8c5c21" />
          <text x="60" y="68" text-anchor="middle" class="l-xs l-ochre">8 块历史残差保活</text>
        </g>

        <text x="854" y="109" class="l-bold l-ink">每 12 层写 1 块摘要，跨深度 softmax 聚合</text>
        <text x="854" y="133" class="l-body">• 前向全程保活 8 块 <tspan class="l-mono-sm l-ink">block_residual</tspan></text>
        <text x="854" y="155" class="l-body">• 跨 PP 传输量达 <tspan class="l-mono-sm l-ochre">112 KiB/tok (BF16，M4 的 2.67×)</tspan></text>
        <text x="854" y="177" class="l-mono-sm l-muted">仅服务深度特征融合 · 不提供前瞻掩盖窗口</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.la-stage {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
  height: 100%;
}
.la-serial, .la-top, .la-bot { flex: none; }
.la-img, .la-svg { display: block; width: 100%; height: auto; }

.s-pill    { font: 700 13.5px / 1 var(--body-font); fill: #faf8f4; }
.s-sub     { font: 500 12.5px / 1 var(--body-font); fill: #6e6b64; }
.s-box     { font: 700 15.5px / 1 var(--body-font); }
.s-warn    { font: 700 14.5px / 1 var(--body-font); fill: #8b1a25; }
.s-warn-sm { font: 500 12.5px / 1 var(--body-font); fill: #8b1a25; }
.s-purple  { fill: #4b2e68; }
.s-ochre   { fill: #6a4316; }
.s-blue    { fill: #17516d; }
.s-green   { fill: #1e4b36; }

.l-sec     { font: 700 15.5px / 1 var(--title-font); }
.l-pill    { font: 700 14.5px / 1 var(--body-font); fill: #faf8f4; }
.l-bold    { font: 700 15px / 1 var(--body-font); }
.l-body    { font: 400 14px / 1 var(--body-font); fill: #302f2c; }
.l-mono    { font: 700 14.5px / 1 var(--mono-font); }
.l-mono-sm { font: 700 13.5px / 1 var(--mono-font); }
.l-xs      { font: 600 12.5px / 1 var(--body-font); }
.l-clash   { font: 700 19px / 1 var(--mono-font); fill: #a3202c; }
.l-mi      { font: italic 700 13.5px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }

.l-ink   { fill: #302f2c; }
.l-muted { fill: #6e6b64; }
.l-blue  { fill: #17516d; }
.l-green { fill: #1e4b36; }
.l-ochre { fill: #6a4316; }
.l-mag   { fill: #8a2068; }
</style>
