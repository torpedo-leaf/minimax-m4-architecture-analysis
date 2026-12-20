<script setup lang="ts">
/**
 * S6 · 稀疏块与 4:1 索引
 * 左栏（40%，紧凑收紧）：为何不用 AvgPool → GLM (Gate+APE+FWHT, FP8 132B) ≠ M4 (Probe Query q̂, FP4 68/72B)
 * 右栏（60%，绝对主视觉）：严格复刻用户手绘的 0.3 / 0.9 / 0.2 / 0.4 同数对照图——
 *   上：GLM 直接选中 4-token Pool（压缩粒度 = 选择粒度 = 4）
 *   下：MSA2 对 4 个标量分数取 Max=0.9，选中整个 16-token Block（压缩 4 / 选择 16，不二次压缩 Key 向量）
 */
</script>

<template>
  <div class="kp-stage">
    <svg class="kp-svg" viewBox="0 0 1456 590" role="img" aria-label="4:1 压缩池化方式对比与 GLM 4-token 选择对比 MSA2 16-token 标量 Max 选择">
      <defs>
        <marker id="kp-arr-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#655e55" />
        </marker>
        <marker id="kp-arr-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#6b468f" />
        </marker>
      </defs>

      <!-- ==================== 左栏（40%）：4:1 压缩方式对比（避免 AvgPool 稀释） ==================== -->
      <rect x="4" y="4" width="548" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="28" y="38" class="k-sec k-blue">1. 4:1 压缩：避免 AvgPool 稀释关键 token</text>
      <line x1="28" y1="54" x2="528" y2="54" stroke="#d8d3cb" stroke-width="1.2" />

      <rect x="28" y="68" width="500" height="38" rx="6" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.2" />
      <text x="278" y="92" text-anchor="middle" class="k-xs k-ink">共同目标：4 个连续 token → 1 个 128d 索引键（总预算 2,048 tok）</text>

      <!-- 上框：GLM-5.3-Flash kpool=4 -->
      <rect x="28" y="122" width="500" height="176" rx="9" fill="#f6f3ed" stroke="#928d85" stroke-width="1.5" />
      <rect x="44" y="136" width="210" height="26" rx="4" fill="#655e55" />
      <text x="149" y="154" text-anchor="middle" class="k-pill">GLM-5.3-Flash · kpool = 4</text>
      <text x="512" y="154" text-anchor="end" class="k-mono-m">32H · FP8 · NoPE</text>

      <rect x="44" y="176" width="194" height="44" rx="6" fill="#faf8f4" stroke="#655e55" stroke-width="1.3" />
      <text x="141" y="196" text-anchor="middle" class="k-tiny-b">Gate + APE</text>
      <text x="141" y="213" text-anchor="middle" class="k-micro">逐通道 Softmax</text>

      <line x1="238" y1="198" x2="262" y2="198" stroke="#655e55" stroke-width="1.6" marker-end="url(#kp-arr-g)" />

      <rect x="268" y="176" width="96" height="44" rx="6" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.3" />
      <text x="316" y="196" text-anchor="middle" class="k-tiny-b k-ochre">FWHT</text>
      <text x="316" y="213" text-anchor="middle" class="k-micro k-ochre">抑离群值</text>

      <line x1="364" y1="198" x2="388" y2="198" stroke="#655e55" stroke-width="1.6" marker-end="url(#kp-arr-g)" />

      <rect x="394" y="176" width="118" height="44" rx="6" fill="#e9e5de" stroke="#655e55" stroke-width="1.4" />
      <text x="453" y="196" text-anchor="middle" class="k-tiny-b">FP8 键</text>
      <text x="453" y="213" text-anchor="middle" class="k-micro">132 B / 池</text>

      <text x="44" y="250" class="k-xs k-ink">• 每通道独立加权，选择粒度 = 压缩粒度 = 4 tok</text>
      <text x="44" y="276" class="k-micro k-muted">• 全局选 Top-512 池（512 × 4 = 2,048 tok）</text>

      <!-- 中央 ≠ -->
      <circle cx="278" cy="322" r="16" fill="#efdcda" stroke="#a3202c" stroke-width="1.8" />
      <text x="278" y="329" text-anchor="middle" class="k-clash">≠</text>

      <!-- 下框：MiniMax-M4 MSA2 4:1 -->
      <rect x="28" y="346" width="500" height="222" rx="9" fill="#f1ebf7" stroke="#6b468f" stroke-width="2" />
      <rect x="44" y="360" width="218" height="26" rx="4" fill="#6b468f" />
      <text x="153" y="378" text-anchor="middle" class="k-pill">MiniMax-M4 · MSA2 4:1</text>
      <text x="512" y="378" text-anchor="end" class="k-mono-p">16H · FP4 · 半旋</text>

      <rect x="44" y="400" width="270" height="46" rx="6" fill="#faf8f4" stroke="#6b468f" stroke-width="1.5" />
      <text x="179" y="420" text-anchor="middle" class="k-tiny-b k-purple">可学习 Probe Query <tspan class="k-mi-sm">q̂</tspan></text>
      <text x="179" y="438" text-anchor="middle" class="k-micro k-purple">点积 4 键 → Softmax 加权（无 FWHT）</text>

      <line x1="314" y1="423" x2="348" y2="423" stroke="#6b468f" stroke-width="1.8" marker-end="url(#kp-arr-p)" />

      <rect x="354" y="400" width="158" height="46" rx="6" fill="#6b468f" />
      <text x="433" y="420" text-anchor="middle" class="k-pill-sm">FP4 键 (减半)</text>
      <text x="433" y="438" text-anchor="middle" class="k-sub-w">68 / 72 B · 独立投影</text>

      <rect x="44" y="464" width="468" height="86" rx="7" fill="#faf8f4" stroke="#6b468f" stroke-width="1.4" />
      <text x="60" y="490" class="k-bold-sm k-purple">关键机制：二级 Max 聚合标量分数，不二次压缩向量</text>
      <text x="60" y="516" class="k-xs k-ink">• 块内 4 个局部区域独立被检索，避免 16→1 过度稀释</text>
      <text x="60" y="538" class="k-micro k-muted">• 只要块内有 1 个高分压缩键，整个 16-tok 块即可中选</text>

      <!-- ==================== 右栏（60%，绝对主视觉）：0.3 / 0.9 / 0.2 / 0.4 同数对照图 ==================== -->
      <rect x="576" y="4" width="876" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="604" y="38" class="k-sec k-ochre">2. 粒度分离：4-token 选池 vs 16-token 标量 Max 选块</text>
      <line x1="604" y1="54" x2="1424" y2="54" stroke="#d8d3cb" stroke-width="1.2" />

      <!-- ---------- 上半：GLM 4-token 选择粒度 ---------- -->
      <text x="604" y="84" class="k-bold-sm k-muted">GLM-5.3-Flash：4-token 压缩，4-token 直接选择（Top-512 池）</text>

      <!-- 4 组 4-token 块（每组 4 小格，x 中心分别在 710, 912, 1114, 1316） -->
      <!-- 选中组 1 (Index 1) 虚线框 -->
      <rect x="820" y="96" width="184" height="148" rx="10" fill="#dde9ef" fill-opacity="0.28" stroke="#307da9" stroke-width="2.2" stroke-dasharray="7 5" />

      <g v-for="(sc, gi) in ['0.3', '0.9', '0.2', '0.4']" :key="'glm-' + gi">
        <!-- 4 个 token 竖条 -->
        <g v-for="ti in 4" :key="ti">
          <rect
            :x="634 + gi * 202 + (ti - 1) * 39"
            y="108"
            width="33"
            height="42"
            rx="4"
            :fill="gi === 1 ? '#5b9cc0' : '#dde9ef'"
            :stroke="gi === 1 ? '#17516d' : '#8cb8cf'"
            :stroke-width="gi === 1 ? 1.8 : 1.3"
          />
        </g>
        <!-- 连线 -->
        <line :x1="710 + gi * 202" y1="150" :x2="710 + gi * 202" y2="168" stroke="#928d85" stroke-width="1.5" />
        <!-- Index 卡片 -->
        <rect
          :x="638 + gi * 202"
          y="168"
          width="144"
          height="36"
          rx="7"
          :fill="gi === 1 ? '#e8dff0' : '#f1ebf7'"
          :stroke="gi === 1 ? '#6b468f' : '#b193cf'"
          :stroke-width="gi === 1 ? 2 : 1.4"
        />
        <text :x="710 + gi * 202" y="191" text-anchor="middle" class="k-idx">Index {{ gi }}</text>
        <!-- 分数 -->
        <text
          :x="710 + gi * 202"
          y="232"
          text-anchor="middle"
          :class="gi === 1 ? 'k-score-hi' : 'k-score'"
        >{{ sc }}</text>
      </g>

      <text x="1014" y="268" text-anchor="middle" class="k-bold k-blue">直接选中最高分 4-token Pool（其余 12 个 token 舍弃）</text>

      <!-- 中间细分隔线 -->
      <line x1="604" y1="290" x2="1424" y2="290" stroke="#d8d3cb" stroke-width="1.3" />

      <!-- ---------- 下半：MSA2 4-token 压缩，16-token 选择 ---------- -->
      <text x="604" y="320" class="k-bold-sm k-purple">MiniMax-M4（MSA2）：4-token 压缩，16-token 标量 Max 选块（Top-128 块）</text>

      <!-- 整块 16-token 蓝色选中大框 -->
      <rect x="622" y="334" width="786" height="62" rx="10" fill="#dde9ef" fill-opacity="0.35" stroke="#307da9" stroke-width="2.4" />

      <g v-for="(sc, gi) in ['0.3', '0.9', '0.2', '0.4']" :key="'m4-' + gi">
        <!-- 4 个 token 竖条（整块 16 个全部高亮选中！） -->
        <g v-for="ti in 4" :key="ti">
          <rect
            :x="634 + gi * 202 + (ti - 1) * 39"
            y="344"
            width="33"
            height="42"
            rx="4"
            fill="#5b9cc0"
            stroke="#17516d"
            stroke-width="1.6"
          />
        </g>
        <!-- 连线 -->
        <line :x1="710 + gi * 202" y1="396" :x2="710 + gi * 202" y2="414" stroke="#928d85" stroke-width="1.5" />
        <!-- Index 卡片 -->
        <rect
          :x="638 + gi * 202"
          y="414"
          width="144"
          height="36"
          rx="7"
          :fill="gi === 1 ? '#e8dff0' : '#f1ebf7'"
          :stroke="gi === 1 ? '#6b468f' : '#b193cf'"
          :stroke-width="gi === 1 ? 2 : 1.4"
        />
        <text :x="710 + gi * 202" y="437" text-anchor="middle" class="k-idx">Index {{ gi }}</text>
        <!-- 分数 -->
        <text
          :x="710 + gi * 202"
          y="476"
          text-anchor="middle"
          :class="gi === 1 ? 'k-score-hi-p' : 'k-score'"
        >{{ sc }}</text>
      </g>

      <!-- 4 条标量分数汇入 Max 盒 -->
      <polyline points="710,484 710,496 1014,506" fill="none" stroke="#8c5c21" stroke-width="1.8" opacity="0.7" />
      <polyline points="912,484 912,494 1014,506" fill="none" stroke="#6b468f" stroke-width="2.4" />
      <polyline points="1114,484 1114,494 1014,506" fill="none" stroke="#8c5c21" stroke-width="1.8" opacity="0.7" />
      <polyline points="1316,484 1316,496 1014,506" fill="none" stroke="#8c5c21" stroke-width="1.8" opacity="0.7" />

      <!-- Max 汇聚框 -->
      <rect x="744" y="508" width="540" height="44" rx="8" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2" />
      <text x="1014" y="536" text-anchor="middle" class="k-bold-lg k-ochre">Max (0.3, 0.9, 0.2, 0.4) → Block Score = 0.9</text>

      <text x="1014" y="575" text-anchor="middle" class="k-bold k-purple">选中整个 16-token Block（保留块内全部局部语义，不二次压缩向量）</text>
    </svg>
  </div>
</template>

<style scoped>
.kp-stage { display: flex; align-items: center; height: 100%; }
.kp-svg { width: 100%; height: auto; display: block; }

.k-sec      { font: 700 18px / 1 var(--title-font); }
.k-pill     { font: 700 14.5px / 1 var(--body-font); fill: #faf8f4; }
.k-pill-sm  { font: 700 14px / 1 var(--mono-font); fill: #faf8f4; }
.k-sub-w    { font: 500 12px / 1 var(--mono-font); fill: #f1ebf7; }
.k-bold-lg  { font: 700 17.5px / 1 var(--mono-font); }
.k-bold     { font: 700 16.5px / 1 var(--body-font); }
.k-bold-sm  { font: 700 14.5px / 1 var(--body-font); }
.k-mono-m   { font: 500 13.5px / 1 var(--mono-font); fill: #6e6b64; }
.k-mono-p   { font: 600 13.5px / 1 var(--mono-font); fill: #4b2e68; }
.k-xs       { font: 600 13.5px / 1 var(--body-font); }
.k-tiny-b   { font: 700 13.5px / 1 var(--body-font); fill: #302f2c; }
.k-micro    { font: 500 12.5px / 1 var(--body-font); fill: #6e6b64; }
.k-clash    { font: 700 20px / 1 var(--mono-font); fill: #a3202c; }

.k-idx        { font: 600 15px / 1 var(--mono-font); fill: #4b2e68; }
.k-score      { font: 700 20px / 1 var(--mono-font); fill: #302f2c; }
.k-score-hi   { font: 700 22px / 1 var(--mono-font); fill: #17516d; }
.k-score-hi-p { font: 700 22px / 1 var(--mono-font); fill: #6b468f; }

.k-mi-sm { font: italic 700 16px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }

.k-ink    { fill: #302f2c; }
.k-muted  { fill: #6e6b64; }
.k-blue   { fill: #17516d; }
.k-ochre  { fill: #6a4316; }
.k-purple { fill: #4b2e68; }
</style>
