<script setup lang="ts">
/**
 * S11 · MoE 对照：
 * 左：fig-4a-nonroe.svg（K3.1-Pro / MiniMax-M4 / GLM-5.3 非路由主干权重拆解）
 * 右上：三因子等比几何微示意（① 传输宽度 1:0.5 条；② 激活专家 4 格 vs 16 格阵列；③ MoE 层数 64L vs 92L 堆叠柱）
 * 右下：三款主力模型的单 token 双向原始 EP 通信量整体对比（等比条）
 */
</script>

<template>
  <div class="mc-stage">
    <!-- 左：干净的 fig-4a-nonroe.svg -->
    <div class="mc-left">
      <img src="/fig-4a-nonroe.svg" alt="非路由主干权重拆解：K3.1-Pro vs MiniMax-M4 vs GLM-5.3" class="mc-img" />
    </div>

    <!-- 右：上（形象化三因子微示意） + 下（三模型整体对比） -->
    <div class="mc-right">
      <svg class="mc-svg" viewBox="0 0 880 544" role="img" aria-label="EP All-to-All 通信三因子几何示意与三模型单 token 整体通信对比">
        <rect x="4" y="4" width="872" height="536" rx="10" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.3" />

        <!-- ==================== 上半：形象化三因子等比几何微示意 ==================== -->
        <text x="28" y="38" class="c-sec c-crimson">1. EP 通信三因子几何拆解（K3.1 相对 M4：降维被扇出与层数反超）</text>

        <!-- 因子 1：传输宽度（等比水平条：7168 vs 3584，精确 2:1） -->
        <rect x="28" y="56" width="250" height="156" rx="9" fill="#f6f3ed" stroke="#2f6b4f" stroke-width="1.7" />
        <text x="44" y="82" class="c-bold c-green">① 传输宽度</text>
        <text x="262" y="82" text-anchor="end" class="c-fac c-green">× 0.50</text>
        <line x1="44" y1="93" x2="262" y2="93" stroke="#d8d3cb" stroke-width="1" />

        <!-- M4 满宽 7168 (160px) -->
        <text x="44" y="124" class="c-lbl c-blue">M4</text>
        <rect x="92" y="108" width="164" height="24" rx="4" fill="#307da9" />
        <text x="174" y="124" text-anchor="middle" class="c-in-w">7168</text>

        <!-- K3.1 半宽 3584 (82px) + 右半虚线省去区 -->
        <text x="44" y="164" class="c-lbl c-green">K3.1</text>
        <rect x="92" y="148" width="82" height="24" rx="4" fill="#2f6b4f" />
        <text x="133" y="164" text-anchor="middle" class="c-in-w">3584</text>
        <rect x="176" y="148" width="80" height="24" rx="4" fill="none" stroke="#2f6b4f" stroke-width="1.2" stroke-dasharray="4 3" />
        <text x="216" y="164" text-anchor="middle" class="c-tiny c-green">Latent 减半</text>

        <text x="153" y="198" text-anchor="middle" class="c-micro">单次向量传输宽度折半</text>

        <text x="296" y="142" text-anchor="middle" class="c-op">×</text>

        <!-- 因子 2：激活专家数 top-k（4 格 vs 16 格阵列，精确 1:4 面积/数量） -->
        <rect x="314" y="56" width="252" height="156" rx="9" fill="#efdcda" fill-opacity="0.42" stroke="#a3202c" stroke-width="2" />
        <text x="330" y="82" class="c-bold c-crimson">② 激活专家 top-<tspan class="c-mi">k</tspan></text>
        <text x="550" y="82" text-anchor="end" class="c-fac c-crimson">× 4.00</text>
        <line x1="330" y1="93" x2="550" y2="93" stroke="#d8d3cb" stroke-width="1" />

        <!-- M4: 4 个激活专家方块 -->
        <text x="330" y="121" class="c-lbl c-blue">M4</text>
        <g transform="translate(378, 106)">
          <rect v-for="i in 4" :key="'m4e-' + i" :x="(i - 1) * 21" y="0" width="16" height="16" rx="3" fill="#307da9" />
          <text x="92" y="13" class="c-tiny-b c-blue">4 专家</text>
        </g>

        <!-- K3.1: 16 个激活专家方块 (2 行 × 8 列，一眼看出 4 倍扇出！) -->
        <text x="330" y="156" class="c-lbl c-crimson">K3.1</text>
        <g transform="translate(378, 134)">
          <g v-for="r in 2" :key="'krow-' + r">
            <rect
              v-for="c in 8"
              :key="'ke-' + r + '-' + c"
              :x="(c - 1) * 21"
              :y="(r - 1) * 20"
              width="16"
              height="16"
              rx="3"
              fill="#a3202c"
            />
          </g>
        </g>
        <text x="440" y="198" text-anchor="middle" class="c-micro c-crimson">每 token 16 路扇出（主放大项）</text>

        <text x="584" y="142" text-anchor="middle" class="c-op">×</text>

        <!-- 因子 3：MoE 层数（等比层堆叠柱：64L vs 92L，精确 1:1.4375 高度） -->
        <rect x="602" y="56" width="250" height="156" rx="9" fill="#f6f3ed" stroke="#8c5c21" stroke-width="1.7" />
        <text x="618" y="82" class="c-bold c-ochre">③ MoE 层数</text>
        <text x="836" y="82" text-anchor="end" class="c-fac c-ochre">× 1.4375</text>
        <line x1="618" y1="93" x2="836" y2="93" stroke="#d8d3cb" stroke-width="1" />

        <!-- 基准底线 y=176 -->
        <line x1="636" y1="176" x2="820" y2="176" stroke="#b6b2ab" stroke-width="1.2" />

        <!-- M4 64L 堆叠柱（8 片 × 5.5px = 44px，y=132..176） -->
        <g transform="translate(656, 132)">
          <rect v-for="i in 8" :key="'ml-' + i" x="0" :y="(i - 1) * 5.5" width="54" height="4" rx="1.5" fill="#307da9" />
          <text x="27" y="-8" text-anchor="middle" class="c-tiny-b c-blue">64 层</text>
        </g>

        <!-- K3.1 92L 堆叠柱（11.5 -> 12 片 × 5.3px ≈ 63.6px，精确 1.44× 高度，y=112..176） -->
        <g transform="translate(744, 112)">
          <rect v-for="i in 12" :key="'kl-' + i" x="0" :y="(i - 1) * 5.3" width="54" height="3.8" rx="1.5" fill="#8c5c21" />
          <text x="27" y="-6" text-anchor="middle" class="c-tiny-b c-ochre">92 层</text>
        </g>

        <text x="727" y="198" text-anchor="middle" class="c-micro">M4 (64L) vs K3.1 (92L) 跨层累积</text>

        <!-- ==================== 下半：专注三款主力模型的整体对比 ==================== -->
        <line x1="28" y1="234" x2="852" y2="234" stroke="#d8d3cb" stroke-width="1.2" />
        <text x="28" y="268" class="c-sec c-blue">2. 单 token 双向原始 EP 通信量整体对比（全 BF16，未计去重）</text>

        <!-- 满标 24 MiB -> 488px (x=268..756) -->
        <!-- MiniMax-M4: 7.00 MiB -> 142px -->
        <text x="28" y="316" class="c-bold c-blue">MiniMax-M4</text>
        <text x="28" y="338" class="c-xs c-muted">64L · 384 选 4 + 1 · <tspan class="c-mi-xs">d</tspan>=7168</text>
        <rect x="268" y="298" width="488" height="44" rx="6" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.2" />
        <rect x="270" y="300" width="142" height="40" rx="5" fill="#307da9" />
        <text x="341" y="326" text-anchor="middle" class="c-bar-w">7.00 MiB</text>
        <text x="774" y="326" class="c-mono c-blue">1.00×</text>

        <!-- GLM-5.3: 14.06 MiB -> 286px -->
        <text x="28" y="390" class="c-bold c-ink">GLM-5.3</text>
        <text x="28" y="412" class="c-xs c-muted">75L · 256 选 8 + 1 · <tspan class="c-mi-xs">d</tspan>=6144</text>
        <rect x="268" y="372" width="488" height="44" rx="6" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.2" />
        <rect x="270" y="374" width="286" height="40" rx="5" fill="#8c5c21" opacity="0.72" />
        <text x="413" y="400" text-anchor="middle" class="c-bar-w">14.06 MiB</text>
        <text x="774" y="400" class="c-mono c-ochre">2.01×</text>

        <!-- Kimi-K3.1-Pro: 20.13 MiB -> 409px -->
        <text x="28" y="464" class="c-bold c-crimson">Kimi-K3.1-Pro</text>
        <text x="28" y="486" class="c-xs c-muted">92L · 896 选 16 + 2 · <tspan class="c-mi-xs">d</tspan>=3584</text>
        <rect x="268" y="446" width="488" height="44" rx="6" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.2" />
        <rect x="270" y="448" width="409" height="40" rx="5" fill="#a3202c" />
        <text x="474" y="474" text-anchor="middle" class="c-bar-w">20.13 MiB / tok</text>
        <text x="774" y="474" class="c-mono c-crimson">2.875×</text>

        <!-- 极简公式底注 -->
        <text x="28" y="520" class="c-micro">公式：<tspan class="c-mi-fn">L</tspan><tspan class="c-sub-fn">MoE</tspan> × top-<tspan class="c-mi-fn">k</tspan> × <tspan class="c-mi-fn">d</tspan><tspan class="c-sub-fn">comm</tspan> × 2 B (BF16) × 2 (Dispatch + Combine)；实际跨节点流量会随同卡/同机去重进一步折减</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.mc-stage {
  display: grid;
  grid-template-columns: 468fr 880fr;
  gap: 22px;
  align-items: center;
  height: 100%;
}
.mc-left, .mc-right { min-width: 0; }
.mc-img, .mc-svg { display: block; width: 100%; height: auto; }

.c-sec    { font: 700 18px / 1 var(--title-font); }
.c-fac    { font: 700 18px / 1 var(--mono-font); }
.c-op     { font: 700 24px / 1 var(--mono-font); fill: #6e6b64; }
.c-bold   { font: 700 15.5px / 1 var(--body-font); }
.c-lbl    { font: 700 13px / 1 var(--mono-font); }
.c-in-w   { font: 700 13px / 1 var(--mono-font); fill: #faf8f4; }
.c-mono   { font: 700 17px / 1 var(--mono-font); }
.c-bar-w  { font: 700 15.5px / 1 var(--mono-font); fill: #faf8f4; }
.c-xs     { font: 500 13.5px / 1 var(--body-font); }
.c-tiny   { font: 600 12px / 1 var(--body-font); }
.c-tiny-b { font: 700 12.5px / 1 var(--mono-font); }
.c-micro  { font: 500 12.5px / 1 var(--body-font); fill: #6e6b64; }
.c-mi     { font: italic 700 16.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; }
.c-mi-xs  { font: italic 700 14.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; }
.c-mi-fn  { font: italic 700 13.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; }
.c-sub-fn { font: normal 600 9.5px / 1 'STIXGeneral', 'Cambria Math', Georgia, serif; baseline-shift: sub; }

.c-ink     { fill: #302f2c; }
.c-muted   { fill: #6e6b64; }
.c-blue    { fill: #17516d; }
.c-green   { fill: #1e4b36; }
.c-ochre   { fill: #6a4316; }
.c-crimson { fill: #8b1a25; }
</style>
