<script setup lang="ts">
/**
 * S10 · 存储协同：全幅 L1 / L2 / L3 虚线分层 × (HiSparse ≠ MFlashKV)
 * 视觉第一焦点：左列粗灰箭头从 L2 Host DRAM 出发直达 Hot KV；右列粗棕箭头从 L3 共享 NVMe SSD 池出发，
 * 直接贯穿虚化的 L2 Host DRAM（冷 Main KV 数据路径绕过中转）直达 Hot KV。
 * 底部落回系统架构本质差异：本地 KV Offloading（与本地实例关联）vs 解耦式 KV Storage（与计算实例解耦）。
 */
</script>

<template>
  <div class="mf-stage">
    <svg class="mf-svg" viewBox="0 0 1456 590" role="img" aria-label="HiSparse 与 MFlashKV 分层数据流与 KV 生命周期对照">
      <defs>
        <marker id="mf-arr-g" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#655e55" />
        </marker>
        <marker id="mf-arr-o" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#8c5c21" />
        </marker>
      </defs>

      <!-- ==================== 顶栏两列标题 ==================== -->
      <rect x="112" y="4" width="632" height="44" rx="9" fill="#f6f3ed" stroke="#928d85" stroke-width="1.5" />
      <rect x="126" y="12" width="136" height="28" rx="5" fill="#655e55" />
      <text x="194" y="31" text-anchor="middle" class="m-pill">HiSparse</text>
      <text x="728" y="31" text-anchor="end" class="m-mono-m">单机稀疏换入 · 本地 KV Offloading</text>

      <rect x="814" y="4" width="636" height="44" rx="9" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2" />
      <rect x="828" y="12" width="144" height="28" rx="5" fill="#8c5c21" />
      <text x="900" y="31" text-anchor="middle" class="m-pill">MFlashKV</text>
      <text x="1434" y="31" text-anchor="end" class="m-mono-o">跨机存储协同 · 解耦式 KV Storage</text>

      <!-- ==================== L1 虚线分层带：GPU HBM ==================== -->
      <rect x="4" y="60" width="1448" height="152" rx="12" fill="#eef5f8" fill-opacity="0.42" stroke="#5b9cc0" stroke-width="1.6" stroke-dasharray="8 5" />
      <rect x="14" y="106" width="84" height="30" rx="6" fill="#307da9" />
      <text x="56" y="127" text-anchor="middle" class="m-tier">L1</text>
      <text x="56" y="156" text-anchor="middle" class="m-tier-sub m-blue">GPU HBM</text>

      <!-- HiSparse · L1 -->
      <rect x="112" y="72" width="632" height="128" rx="9" fill="#faf8f4" stroke="#5b9cc0" stroke-width="1.6" />
      <text x="130" y="96" class="m-sec m-blue">GPU HBM</text>
      <text x="726" y="96" text-anchor="end" class="m-micro">单机实例活跃工作区</text>

      <rect x="130" y="108" width="268" height="78" rx="8" fill="#f1ebf7" stroke="#6b468f" stroke-width="1.5" />
      <text x="264" y="142" text-anchor="middle" class="m-bold-lg m-purple">全量索引 Index K</text>
      <text x="264" y="168" text-anchor="middle" class="m-xs m-muted">常驻 HBM 用于选块</text>

      <rect x="414" y="108" width="312" height="78" rx="8" fill="#dde9ef" stroke="#307da9" stroke-width="1.7" />
      <text x="570" y="142" text-anchor="middle" class="m-bold-lg m-blue">Hot KV</text>
      <text x="570" y="168" text-anchor="middle" class="m-xs m-muted">活跃热块 · Local Window</text>

      <!-- MFlashKV · L1 -->
      <rect x="814" y="72" width="636" height="128" rx="9" fill="#faf8f4" stroke="#307da9" stroke-width="1.8" />
      <text x="832" y="96" class="m-sec m-blue">GPU HBM</text>
      <text x="1432" y="96" text-anchor="end" class="m-mono-b">在途无轮询核 · 不打断 CUDA Graph</text>

      <rect x="832" y="108" width="264" height="78" rx="8" fill="#f1ebf7" stroke="#6b468f" stroke-width="1.6" />
      <text x="964" y="142" text-anchor="middle" class="m-bold-lg m-purple">4:1 FP4 Index K</text>
      <text x="964" y="168" text-anchor="middle" class="m-xs m-purple">1M ≈ 1.15 GiB 常驻</text>

      <rect x="1112" y="108" width="320" height="78" rx="8" fill="#dde9ef" stroke="#307da9" stroke-width="1.9" />
      <text x="1272" y="141" text-anchor="middle" class="m-bold-lg m-blue">Hot KV · 全局精确 LRU</text>
      <text x="1272" y="168" text-anchor="middle" class="m-xs m-muted">含 Sink / Local · Prefill TopK 预热</text>

      <!-- ==================== L2 虚线分层带：Host DRAM ==================== -->
      <rect x="4" y="232" width="1448" height="128" rx="12" fill="#f0ece5" fill-opacity="0.5" stroke="#928d85" stroke-width="1.6" stroke-dasharray="8 5" />
      <rect x="14" y="268" width="84" height="30" rx="6" fill="#655e55" />
      <text x="56" y="289" text-anchor="middle" class="m-tier">L2</text>
      <text x="56" y="318" text-anchor="middle" class="m-tier-sub m-muted">Host DRAM</text>

      <!-- HiSparse · L2（本机 Host DRAM 实框 + 冷块排布） -->
      <rect x="112" y="246" width="632" height="100" rx="9" fill="#e9e5de" stroke="#655e55" stroke-width="2" />
      <text x="130" y="274" class="m-sec m-ink">本机 Pinned Host DRAM</text>
      <text x="726" y="274" text-anchor="end" class="m-mono-m">冷 KV 存放于本地内存</text>

      <!-- 8 块冷 KV 块视觉队列 -->
      <g transform="translate(130, 290)">
        <g v-for="i in 8" :key="'dr-' + i">
          <rect :x="(i - 1) * 58" y="0" width="46" height="40" rx="5" fill="#9e9990" fill-opacity="0.72" stroke="#655e55" stroke-width="1.2" />
        </g>
        <text x="596" y="18" text-anchor="end" class="m-xs m-ink">单机历史冷 KV</text>
        <text x="596" y="37" text-anchor="end" class="m-micro">生命周期关联本地实例</text>
      </g>

      <!-- 中央 L2 ≠ -->
      <circle cx="779" cy="296" r="18" fill="#efdcda" stroke="#a3202c" stroke-width="2" />
      <text x="779" y="303" text-anchor="middle" class="m-clash">≠</text>

      <!-- MFlashKV · L2（虚化退后，让右列粗棕直通箭头一眼穿透！） -->
      <rect x="814" y="246" width="636" height="100" rx="9" fill="#faf8f4" fill-opacity="0.82" stroke="#b6b2ab" stroke-width="1.5" stroke-dasharray="6 4" />
      <text x="842" y="288" class="m-sec m-muted">Host DRAM</text>
      <text x="842" y="318" class="m-xs m-muted">冷 Main KV 数据路径绕过中转</text>

      <!-- ==================== L3 虚线分层带：跨机存储 ==================== -->
      <rect x="4" y="380" width="1448" height="134" rx="12" fill="#f6ebd9" fill-opacity="0.45" stroke="#8c5c21" stroke-width="1.6" stroke-dasharray="8 5" />
      <rect x="14" y="420" width="84" height="30" rx="6" fill="#8c5c21" />
      <text x="56" y="441" text-anchor="middle" class="m-tier">L3</text>
      <text x="56" y="470" text-anchor="middle" class="m-tier-sub m-ochre">跨机存储</text>

      <!-- HiSparse · L3（中性不贬低：外接独立 L3 生态如 Mooncake 等） -->
      <rect x="112" y="394" width="632" height="106" rx="9" fill="#faf8f4" stroke="#b6b2ab" stroke-width="1.5" stroke-dasharray="7 5" />
      <text x="130" y="424" class="m-sec m-muted">跨机共享存储（由外接系统承接，如 Mooncake 等）</text>
      <text x="130" y="456" class="m-xs m-muted">• HiSparse 聚焦单机 Decode 换入，Prefix 复用依赖额外 L3 存储</text>
      <text x="130" y="482" class="m-xs m-muted">• P → D 协作由独立传输机制承接（职责解耦、按需组合）</text>

      <!-- 中央 L3 ≠ -->
      <circle cx="779" cy="447" r="18" fill="#efdcda" stroke="#a3202c" stroke-width="2" />
      <text x="779" y="454" text-anchor="middle" class="m-clash">≠</text>

      <!-- MFlashKV · L3（共享 NVMe SSD 池 + 4 KiB 块阵列 + Prefill & PD 协作） -->
      <rect x="814" y="394" width="636" height="106" rx="9" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2.2" />
      <text x="832" y="422" class="m-sec m-ochre">共享 NVMe SSD 池（跨机解耦底座）</text>
      <text x="1432" y="422" text-anchor="end" class="m-mono-o">KV 生命周期与计算实例解耦</text>

      <!-- 5 块 4 KiB 视觉方块 -->
      <g transform="translate(832, 438)">
        <g v-for="i in 5" :key="'ssd-' + i">
          <rect :x="(i - 1) * 58" y="0" width="48" height="44" rx="5" fill="#b48a54" stroke="#8c5c21" stroke-width="1.4" />
          <text :x="(i - 1) * 58 + 24" y="27" text-anchor="middle" class="m-4k">4 KiB</text>
        </g>
      </g>

      <!-- 右侧 Prefill & PD 协作辅助框 -->
      <rect x="1136" y="434" width="298" height="54" rx="7" fill="#d9e8df" stroke="#2f6b4f" stroke-width="1.4" />
      <text x="1152" y="456" class="m-xs-b m-green">统一前缀共享 + Prefill &amp; PD 协作</text>
      <text x="1152" y="478" class="m-micro m-ink">避免 P→D 全量历史 KV 迁移 · 任意节点续跑</text>

      <!-- ==================== 绝对视觉主角：左右两根粗数据流箭头（置顶绘制！） ==================== -->
      <!-- 左主角箭头：从 L2 Host DRAM 出发 → 直达 L1 Hot KV -->
      <line x1="570" y1="246" x2="570" y2="191" stroke="#655e55" stroke-width="5" marker-end="url(#mf-arr-g)" />
      <rect x="434" y="206" width="122" height="26" rx="5" fill="#faf8f4" stroke="#655e55" stroke-width="1.4" />
      <text x="495" y="224" text-anchor="middle" class="m-arr-lbl m-ink">PCIe 换入</text>

      <!-- 右主角箭头：直接从 L3 共享 NVMe SSD 池出发 → 贯穿 L2 直达 L1 Hot KV -->
      <line x1="1272" y1="394" x2="1272" y2="192" stroke="#8c5c21" stroke-width="5.5" marker-end="url(#mf-arr-o)" />
      <!-- 箭头旁精简技术标注（置顶干净漂浮） -->
      <rect x="1126" y="268" width="292" height="58" rx="8" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.8" />
      <text x="1272" y="294" text-anchor="middle" class="m-arr-hero m-ochre"><tspan class="m-mi-sm">n</tspan>−2 Lookahead + GPU 发起 IO</text>
      <text x="1272" y="316" text-anchor="middle" class="m-micro m-ochre">GPU warp · RoCEv2 · DOCA 直驱 4 KiB</text>

      <!-- ==================== 底部架构本质对照条（KV 所有权与生命周期） ==================== -->
      <rect x="112" y="530" width="632" height="54" rx="9" fill="#f6f3ed" stroke="#928d85" stroke-width="1.4" />
      <text x="132" y="553" class="m-bold m-ink">本地 KV Offloading</text>
      <text x="726" y="553" text-anchor="end" class="m-xs m-muted">KV 生命周期与本地实例关联</text>
      <text x="132" y="574" class="m-micro">扩展单机 Decode 缓存容量 · 前缀共享与 PD 由外接系统配合</text>

      <rect x="814" y="530" width="636" height="54" rx="9" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.8" />
      <text x="834" y="553" class="m-bold m-ochre">解耦式 KV Storage</text>
      <text x="1432" y="553" text-anchor="end" class="m-xs m-ochre">KV 所有权与计算实例解耦</text>
      <text x="834" y="574" class="m-micro m-ink">同一底座承接 Decode 稀疏换入、跨机前缀共享与 PD 协作</text>
    </svg>
  </div>
</template>

<style scoped>
.mf-stage {
  display: flex;
  align-items: center;
  height: 100%;
}
.mf-svg {
  width: 100%;
  height: auto;
  display: block;
}

.m-pill     { font: 700 16px / 1 var(--body-font); fill: #faf8f4; }
.m-tier     { font: 700 17.5px / 1 var(--mono-font); fill: #faf8f4; }
.m-tier-sub { font: 700 13.5px / 1 var(--body-font); }
.m-sec      { font: 700 16px / 1 var(--title-font); }
.m-bold-lg  { font: 700 17.5px / 1 var(--body-font); }
.m-bold     { font: 700 15.5px / 1 var(--body-font); }
.m-4k       { font: 700 13px / 1 var(--mono-font); fill: #faf8f4; }
.m-arr-lbl  { font: 700 14.5px / 1 var(--body-font); }
.m-arr-hero { font: 700 15px / 1 var(--body-font); }
.m-xs       { font: 500 14px / 1 var(--body-font); }
.m-xs-b     { font: 700 14px / 1 var(--body-font); }
.m-micro    { font: 500 13px / 1 var(--body-font); fill: #6e6b64; }
.m-mono-m   { font: 600 14px / 1 var(--mono-font); fill: #6e6b64; }
.m-mono-o   { font: 600 14px / 1 var(--mono-font); fill: #6a4316; }
.m-mono-b   { font: 600 13.5px / 1 var(--mono-font); fill: #17516d; }
.m-clash    { font: 700 20px / 1 var(--mono-font); fill: #a3202c; }
.m-mi-sm    { font: italic 700 15.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; }

.m-ink     { fill: #302f2c; }
.m-muted   { fill: #6e6b64; }
.m-blue    { fill: #17516d; }
.m-green   { fill: #1e4b36; }
.m-ochre   { fill: #6a4316; }
.m-purple  { fill: #4b2e68; }
</style>
