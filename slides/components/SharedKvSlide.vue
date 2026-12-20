<script setup lang="ts">
/**
 * S5 · 共享 KV 机制（纯 MSA2 Main 分支，大留白双栏纯 SVG）
 * 左半：两层共享物理槽（Head 间 MQA + K/V 间 192d NoPE 复用）+ 用户手绘风格 K / V 双条视图
 * 右半：上为 d_v=192 伴生取舍与 Head Dim 128→256 扩展闭环；下为对照 MSA-v1 (G=16→128) Tensor Core 利用率+
 */
</script>

<template>
  <div class="sk-stage">
    <svg class="sk-svg" viewBox="0 0 1456 590" role="img" aria-label="MiniMax-M4 单头共享 KV 两层复用机制、表征取舍与 MSA-v1 对照">
      <defs>
        <marker id="sk-arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#307da9" />
        </marker>
        <marker id="sk-arr-ochre" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 1 L9 5 L0 9 Z" fill="#8c5c21" />
        </marker>
        <pattern id="sk-hatch-cut" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#6e6b64" stroke-width="1.3" opacity="0.38" />
        </pattern>
      </defs>

      <!-- ==================== 左栏：物理共享存储与 K / V 双视图 ==================== -->
      <rect x="4" y="4" width="698" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="30" y="40" class="s-sec s-blue">1. 两层共享：Head 间 MQA + K / V 间表征共享</text>
      <line x1="30" y1="56" x2="674" y2="56" stroke="#d8d3cb" stroke-width="1.2" />

      <!-- 物理仅存 1 份 256B FP8 槽 -->
      <rect x="30" y="76" width="644" height="94" rx="9" fill="#f6f3ed" stroke="#307da9" stroke-width="1.8" stroke-dasharray="6 4" />
      <text x="48" y="103" class="s-bold-sm s-blue">HBM 物理仅存 1 份共享向量 <tspan class="s-mi">c</tspan><tspan class="s-sub">j</tspan>（FP8 E4M3 无 scale = 256 B / 层 / tok）</text>
      <!-- 3:1 比例：390px + 130px = 520px -->
      <rect x="132" y="116" width="390" height="40" rx="6" fill="#dde9ef" stroke="#307da9" stroke-width="2" />
      <text x="327" y="142" text-anchor="middle" class="s-bold s-blue">192d NoPE（同时承担 K / V 双重角色）</text>
      <rect x="528" y="116" width="130" height="40" rx="6" fill="#f3dfec" stroke="#b8348c" stroke-width="2" />
      <text x="593" y="142" text-anchor="middle" class="s-bold s-mag">64R</text>

      <!-- 下箭头 -->
      <line x1="327" y1="170" x2="327" y2="212" stroke="#307da9" stroke-width="2" marker-end="url(#sk-arr-blue)" />
      <text x="344" y="198" class="s-xs s-muted">同一份 KV 数据直接复用</text>

      <!-- K 行 -->
      <text x="30" y="252" class="s-kv-lbl s-ink">K</text>
      <text x="30" y="274" class="s-xs s-muted">相关性计算</text>
      <rect x="132" y="222" width="390" height="72" rx="9" fill="#dde9ef" stroke="#307da9" stroke-width="2.2" />
      <text x="327" y="266" text-anchor="middle" class="s-bar-big s-blue">192d NoPE</text>
      <rect x="528" y="222" width="130" height="72" rx="9" fill="#f3dfec" stroke="#b8348c" stroke-width="2.2" />
      <text x="593" y="266" text-anchor="middle" class="s-bar-big s-mag">64R</text>

      <!-- V 行 -->
      <text x="30" y="352" class="s-kv-lbl s-ink">V</text>
      <text x="30" y="374" class="s-xs s-muted">加权聚合</text>
      <rect x="132" y="322" width="390" height="72" rx="9" fill="#dde9ef" stroke="#307da9" stroke-width="2.2" />
      <text x="327" y="366" text-anchor="middle" class="s-bar-big s-blue">192d NoPE（复用非旋子空间）</text>
      <rect x="528" y="322" width="130" height="72" rx="9" fill="none" stroke="#928d85" stroke-width="2" stroke-dasharray="8 6" />
      <line x1="568" y1="338" x2="618" y2="378" stroke="#928d85" stroke-width="2.6" stroke-linecap="round" />
      <line x1="618" y1="338" x2="568" y2="378" stroke="#928d85" stroke-width="2.6" stroke-linecap="round" />

      <!-- 底部精炼设计区分说明 -->
      <rect x="30" y="426" width="644" height="134" rx="9" fill="#f6f3ed" stroke="#d8d3cb" stroke-width="1.4" />
      <text x="50" y="458" class="s-bold s-ink">两层独立的设计决策：</text>
      <text x="50" y="492" class="s-body">• <tspan class="s-bold-sm s-blue">为何 V 不旋转？</tspan> 避免受到 RoPE 位置旋转影响（否则须引入反旋开销）</text>
      <text x="50" y="524" class="s-body">• <tspan class="s-bold-sm s-blue">为何 V 取 192d？</tspan> 直接复用 K 的非旋子空间，免去额外存储旋转前 64d</text>
      <text x="50" y="550" class="s-micro s-muted">注：维度构成 <tspan class="s-mi-sm">d</tspan><tspan class="s-sub">k</tspan> = 256 (192 NoPE + 64 RoPE)，<tspan class="s-mi-sm">d</tspan><tspan class="s-sub">v</tspan> = 192</text>

      <!-- ==================== 右栏：伴生取舍 + 扩宽 Head Dim + 对照 MSA-v1 ==================== -->
      <rect x="730" y="4" width="722" height="582" rx="12" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.5" />
      <text x="758" y="40" class="s-sec s-ochre">2. 伴生取舍与硬件执行对照</text>
      <line x1="758" y1="56" x2="1424" y2="56" stroke="#d8d3cb" stroke-width="1.2" />

      <!-- 上卡：d_v=192 伴生取舍 + 扩宽 Head Dim 缓解信息瓶颈 -->
      <rect x="758" y="76" width="666" height="248" rx="10" fill="#f6f3ed" stroke="#b6b2ab" stroke-width="1.5" />
      <text x="780" y="108" class="s-bold s-ink">A. <tspan class="s-mi">d</tspan><tspan class="s-sub">v</tspan> = 192 的伴生取舍与 Head Dim 扩展</text>

      <!-- o_proj 矩阵收缩条 -->
      <text x="780" y="146" class="s-xs s-green">算参缩减</text>
      <rect x="862" y="124" width="405" height="36" rx="5" fill="#d9e8df" stroke="#2f6b4f" stroke-width="1.6" />
      <text x="1064" y="147" text-anchor="middle" class="s-bold-sm s-green">PV 与 o_proj 参数 / 理论计算量均 −25%（省 3.99B）</text>
      <rect x="1273" y="124" width="131" height="36" rx="5" fill="url(#sk-hatch-cut)" stroke="#6e6b64" stroke-width="1.4" stroke-dasharray="5 3" />
      <text x="1338" y="147" text-anchor="middle" class="s-xs s-muted">−25%</text>

      <!-- 表征自由度代价 -> 扩宽 Head Dim 补偿闭环 -->
      <rect x="780" y="182" width="292" height="120" rx="8" fill="#faf8f4" stroke="#8c5c21" stroke-width="1.5" />
      <text x="798" y="210" class="s-bold-sm s-ochre">模型侧代价（表征受限）</text>
      <text x="798" y="238" class="s-body-sm">• K / V 职责不同却共享表征</text>
      <text x="798" y="264" class="s-body-sm">• 单 Head 输出特征维少 25%</text>
      <text x="798" y="288" class="s-micro s-ochre">带来潜在信息瓶颈</text>

      <line x1="1072" y1="242" x2="1110" y2="242" stroke="#8c5c21" stroke-width="2.2" marker-end="url(#sk-arr-ochre)" />

      <rect x="1116" y="182" width="288" height="120" rx="8" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.8" />
      <text x="1134" y="210" class="s-bold-sm s-ochre">MSA2 架构补偿</text>
      <text x="1134" y="240" class="s-mono s-ochre">Head Dim: 128 → 256</text>
      <text x="1134" y="266" class="s-mono s-ochre">Q Heads:  64 → 128</text>
      <text x="1134" y="290" class="s-micro s-ink">用更宽维度与更多 Q 头补回容量</text>

      <!-- 下卡：硬件执行对照 MSA-v1 (M3) -->
      <rect x="758" y="346" width="666" height="214" rx="10" fill="#f6f3ed" stroke="#6b468f" stroke-width="1.8" />
      <text x="780" y="378" class="s-bold s-purple">B. 硬件执行对照 MSA-v1 (M3)：更高 Q/KV 共享比提升 Decode 利用率</text>

      <!-- MSA-v1 行 -->
      <text x="780" y="424" class="s-bold-sm s-muted">MSA-v1 (M3)</text>
      <text x="780" y="444" class="s-micro s-muted">64Q / 4KV</text>
      <rect x="900" y="406" width="60" height="38" rx="6" fill="#e9e5de" stroke="#655e55" stroke-width="1.4" />
      <text x="930" y="430" text-anchor="middle" class="s-xs s-ink">1 KV</text>
      <text x="978" y="430" text-anchor="middle" class="s-xs s-muted">→</text>
      <rect x="996" y="406" width="60" height="38" rx="6" fill="#9fb1ba" />
      <text x="1026" y="430" text-anchor="middle" class="s-bar-w">16 Q</text>
      <text x="1072" y="430" class="s-body-sm s-muted"><tspan class="s-mi-sm">G</tspan> = 16 · Decode 更易受限于 KV 读带宽</text>

      <!-- MSA2 行 -->
      <text x="780" y="488" class="s-bold-sm s-purple">MSA2 (M4)</text>
      <text x="780" y="508" class="s-micro s-purple">128Q / 1KV</text>
      <rect x="900" y="470" width="60" height="38" rx="6" fill="#dde9ef" stroke="#307da9" stroke-width="1.6" />
      <text x="930" y="494" text-anchor="middle" class="s-xs s-blue">1 KV</text>
      <text x="978" y="494" text-anchor="middle" class="s-xs s-purple">→</text>
      <rect x="996" y="470" width="302" height="38" rx="6" fill="#6b468f" />
      <text x="1147" y="494" text-anchor="middle" class="s-bar-w">128 Q · G=128 · Tensor Core 利用率+</text>
      <rect x="1310" y="470" width="94" height="38" rx="6" fill="#f1ebf7" stroke="#6b468f" stroke-width="1.8" />
      <text x="1357" y="494" text-anchor="middle" class="s-mono s-purple">8.00×</text>

      <text x="1404" y="542" text-anchor="end" class="s-micro s-muted">注：8.00× 为论文报告的 FP8 Decode Kernel TFLOP/s 综合提升（非 G 提升单一贡献）</text>
    </svg>
  </div>
</template>

<style scoped>
.sk-stage { display: flex; align-items: center; height: 100%; }
.sk-svg { width: 100%; height: auto; display: block; }

.s-sec     { font: 700 18.5px / 1 var(--title-font); }
.s-kv-lbl  { font: 700 28px / 1 var(--body-font); }
.s-bar-big { font: 700 23px / 1 var(--body-font); }
.s-bold    { font: 700 17px / 1 var(--body-font); }
.s-bold-sm { font: 700 15px / 1 var(--body-font); }
.s-body    { font: 400 15.5px / 1 var(--body-font); fill: #302f2c; }
.s-body-sm { font: 400 14.5px / 1 var(--body-font); fill: #302f2c; }
.s-mono    { font: 700 16px / 1 var(--mono-font); }
.s-xs      { font: 600 14px / 1 var(--body-font); }
.s-micro   { font: 500 13px / 1 var(--body-font); }
.s-bar-w   { font: 700 14px / 1 var(--mono-font); fill: #faf8f4; }

.s-mi    { font: italic 700 18px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.s-mi-sm { font: italic 700 16px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.s-sub   { font: italic 700 12px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: sub; }

.s-ink    { fill: #302f2c; }
.s-muted  { fill: #6e6b64; }
.s-blue   { fill: #17516d; }
.s-mag    { fill: #8a2068; }
.s-ochre  { fill: #6a4316; }
.s-green  { fill: #1e4b36; }
.s-purple { fill: #4b2e68; }
</style>
