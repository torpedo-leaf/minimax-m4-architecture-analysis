<script setup lang="ts">
/**
 * S2 · 架构全景
 * 下半区采用与上方 fig-1a-layers.svg 完全同源的纯 SVG 纸墨图纸画法：
 * 相同 1320 坐标宽、相同 #faf8f4 卡片与 1.3px #d8d3cb 细边、相同柔色语义块与衬线小节标题。
 * 不剧透后文对比倍率，纯以几何比例（98.5% vs 1.5%、2.4% 激活）与三处结构微示意解释「体巨身轻」。
 */
</script>

<template>
  <div class="ov-stage">
    <!-- 上半区：全局 68 层三段矢量图 -->
    <div class="ov-top">
      <img src="/fig-1a-layers.svg" alt="MiniMax-M4 全局 68 层三段排布" class="ov-fig-img" />
    </div>

    <!-- 下半区：纯 SVG 同源图纸（体巨几何比例 + 身轻三处结构微示意） -->
    <div class="ov-bot">
      <svg class="ov-svg" viewBox="0 0 1320 292" role="img" aria-label="MiniMax-M4 体巨与身轻结构示意">
        <!-- 外框：严格对齐 fig-1a-layers.svg（rx=10, #faf8f4, #d8d3cb, 1.3px） -->
        <rect x="4" y="4" width="1312" height="284" rx="10" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.3" />

        <!-- 中央细竖分隔线 -->
        <line x1="548" y1="22" x2="548" y2="270" stroke="#d8d3cb" stroke-width="1.2" />

        <!-- ==================== 左半：体巨 · 参数与激活真实比例 ==================== -->
        <text x="26" y="34" class="s-sec s-ochre">「体巨」来源：参数 98.5% 压在 64 层 MoE 专家库</text>

        <!-- 1. 总参数构成等比条（2.74T：1.5% 非路由 + 98.5% 路由专家） -->
        <text x="26" y="66" class="s-lbl">总参数构成 · 2.74T（原生 1M 多模态）</text>
        <!-- 非路由 1.5%（视觉最小可见 14px，并标真实 1.5%） -->
        <rect x="26" y="78" width="14" height="40" rx="3" fill="#307da9" />
        <rect x="42" y="78" width="480" height="40" rx="4" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.6" />
        <text x="282" y="103" text-anchor="middle" class="s-bold s-ochre">64 层路由专家 · 2.71T（98.5%，FP4）</text>
        <!-- 左端细缝引出标注 -->
        <line x1="33" y1="118" x2="33" y2="136" stroke="#307da9" stroke-width="1.3" />
        <line x1="33" y1="136" x2="48" y2="136" stroke="#307da9" stroke-width="1.3" />
        <text x="54" y="141" class="s-mono s-blue">非路由主干 1.5%（41.6B · FP8 瘦身）</text>

        <!-- 2. 单 token 激活比例条（66B / 2.74T = 2.4%） -->
        <text x="26" y="182" class="s-lbl">单 token 实际激活 · 66B / 2.74T（仅激活 2.4%）</text>
        <rect x="26" y="194" width="496" height="40" rx="4" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.4" stroke-dasharray="5 4" />
        <rect x="26" y="194" width="24" height="40" rx="4" fill="#2f6b4f" />
        <text x="64" y="219" class="s-bold s-green">66B 激活（2.4%）</text>
        <text x="510" y="219" text-anchor="end" class="s-sm s-muted">97.6% 专家休眠不参与计算</text>

        <text x="26" y="264" class="s-sm s-muted">体量集中在静态专家库，单步激活与主干并不臃肿</text>

        <!-- ==================== 右半：身轻 · 三处结构微示意（同色呼应上方 68L 图） ==================== -->
        <text x="574" y="34" class="s-sec s-blue">「身轻」机制：三处结构减负</text>

        <!-- 微示意 1：MSA2（蓝，对应 L0-L67 蓝色 MSA2 块） -->
        <rect x="574" y="54" width="228" height="214" rx="8" fill="#f6f3ed" stroke="#307da9" stroke-width="1.5" />
        <rect x="588" y="68" width="200" height="26" rx="4" fill="#dde9ef" />
        <text x="688" y="86" text-anchor="middle" class="s-bold s-blue">① 全层 MSA2 · 零状态</text>

        <!-- 示意画：稀疏块网格（仅亮 3 块）+ 空的线性状态槽 -->
        <g transform="translate(596, 110)">
          <rect x="0" y="0" width="20" height="32" rx="3" fill="#e9e5de" stroke="#d8d3cb" />
          <rect x="26" y="0" width="20" height="32" rx="3" fill="#307da9" />
          <rect x="52" y="0" width="20" height="32" rx="3" fill="#e9e5de" stroke="#d8d3cb" />
          <rect x="78" y="0" width="20" height="32" rx="3" fill="#e9e5de" stroke="#d8d3cb" />
          <rect x="104" y="0" width="20" height="32" rx="3" fill="#307da9" />
          <rect x="130" y="0" width="20" height="32" rx="3" fill="#e9e5de" stroke="#d8d3cb" />
          <rect x="156" y="0" width="20" height="32" rx="3" fill="#307da9" />
          <text x="88" y="50" text-anchor="middle" class="s-xs s-muted">68L 单头共享 · 按块稀疏</text>
          <!-- 空虚线状态槽 -->
          <rect x="8" y="64" width="160" height="34" rx="5" fill="#faf8f4" stroke="#307da9" stroke-width="1.3" stroke-dasharray="5 3" />
          <text x="88" y="86" text-anchor="middle" class="s-mono s-blue">线性状态 = 0 B</text>
        </g>
        <text x="688" y="250" text-anchor="middle" class="s-sm s-muted">无 KDA 状态 · 纯线性扩容</text>

        <!-- 微示意 2：2-Layer Lookahead 3-slot 环（品红，对应上方品红虚线环） -->
        <rect x="820" y="54" width="228" height="214" rx="8" fill="#f6f3ed" stroke="#b8348c" stroke-width="1.5" />
        <rect x="834" y="68" width="200" height="26" rx="4" fill="#f3dfec" />
        <text x="934" y="86" text-anchor="middle" class="s-bold s-mag">② 3-Slot 前瞻残差环</text>

        <!-- 示意画：3 格固定环形缓冲（呼应图 1 左下 3-slot 环） -->
        <g transform="translate(934, 158)">
          <circle cx="0" cy="0" r="42" fill="#faf8f4" stroke="#b8348c" stroke-width="1.8" />
          <line x1="0" y1="0" x2="0" y2="-42" stroke="#b8348c" stroke-width="1.4" />
          <line x1="0" y1="0" x2="36" y2="21" stroke="#b8348c" stroke-width="1.4" />
          <line x1="0" y1="0" x2="-36" y2="21" stroke="#b8348c" stroke-width="1.4" />
          <path d="M0 0 L0 -42 A42 42 0 0 1 36 21 Z" fill="#f3dfec" opacity="0.7" />
          <text x="16" y="-12" text-anchor="middle" class="s-xs s-mag">n-2</text>
          <text x="-18" y="-12" text-anchor="middle" class="s-xs s-muted">n-1</text>
          <text x="0" y="24" text-anchor="middle" class="s-xs s-muted">n</text>
        </g>
        <text x="934" y="226" text-anchor="middle" class="s-mono s-mag">固定 42 KiB/tok (BF16)</text>
        <text x="934" y="250" text-anchor="middle" class="s-sm s-muted">无 mHC / 无 Block AttnRes</text>

        <!-- 微示意 3：MoE 384 选 4 稀疏点阵（赭，对应上方 64L MoE 块） -->
        <rect x="1066" y="54" width="228" height="214" rx="8" fill="#f6f3ed" stroke="#8c5c21" stroke-width="1.5" />
        <rect x="1080" y="68" width="200" height="26" rx="4" fill="#f0e3cd" />
        <text x="1180" y="86" text-anchor="middle" class="s-bold s-ochre">③ MoE 极稀路由（384 选 4）</text>

        <!-- 示意画：6×8=48 格微点阵，只点亮 4 格赭色 -->
        <g transform="translate(1098, 110)">
          <rect x="0" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="21" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="42" y="0" width="16" height="16" rx="2.5" fill="#8c5c21" />
          <rect x="63" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="84" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="105" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="126" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="147" y="0" width="16" height="16" rx="2.5" fill="#e9e5de" />

          <rect x="0" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="21" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="42" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="63" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="84" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="105" y="21" width="16" height="16" rx="2.5" fill="#8c5c21" />
          <rect x="126" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="147" y="21" width="16" height="16" rx="2.5" fill="#e9e5de" />

          <rect x="0" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="21" y="42" width="16" height="16" rx="2.5" fill="#8c5c21" />
          <rect x="42" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="63" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="84" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="105" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="126" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="147" y="42" width="16" height="16" rx="2.5" fill="#e9e5de" />

          <rect x="0" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="21" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="42" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="63" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="84" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="105" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
          <rect x="126" y="63" width="16" height="16" rx="2.5" fill="#8c5c21" />
          <rect x="147" y="63" width="16" height="16" rx="2.5" fill="#e9e5de" />
        </g>
        <text x="1180" y="216" text-anchor="middle" class="s-mono s-ochre">top-4 + 1 共享（FP8）</text>
        <text x="1180" y="250" text-anchor="middle" class="s-sm s-muted">低路由扇出 · 非路由瘦身</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.ov-stage {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  height: 100%;
}
.ov-top, .ov-bot { flex: none; }
.ov-fig-img, .ov-svg {
  display: block;
  width: 100%;
  height: auto;
}

/* 严格复刻 fig-1a-layers.svg 字体规范（显式 CSS 防止 .talk-page 24px 覆盖） */
.s-sec  { font: 700 16px / 1 var(--title-font); }
.s-lbl  { font: 600 14px / 1 var(--body-font); fill: #302f2c; }
.s-bold { font: 700 14.5px / 1 var(--body-font); }
.s-mono { font: 700 13.5px / 1 var(--mono-font); }
.s-sm   { font: 400 13px / 1 var(--body-font); }
.s-xs   { font: 600 12px / 1 var(--mono-font); }

.s-blue  { fill: #17516d; }
.s-ochre { fill: #8c5c21; }
.s-green { fill: #2f6b4f; }
.s-mag   { fill: #8a2068; }
.s-muted { fill: #6e6b64; }
</style>
