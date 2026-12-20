<script setup lang="ts">
/**
 * S4a · 两两对称机制图：MLA 吸收态（GLM-5.3 / K3.1 DSA 主干） vs MSA2 单头共享（MiniMax-M4）
 * 视觉语言直接表达对称中的不对称：
 * - 两栏共享结构用中性纸墨，差异核心用色框 + 中央「≠」视觉冲突标记直接点出，零“不对称点”文字自述；
 * - 底部跨栏三根并行水平条，直观同时展示「每请求固定常驻（K3.1 428.6 MiB KDA）」与「随 token 线性增长（500K 口径）」。
 */
</script>

<template>
  <div class="mvm-stage">
    <!-- 上半区：严格对称两两机制对比 + 中央 ≠ 差异锚点 -->
    <div class="mvm-compare">
      <!-- 左：MLA 吸收态（含 DSA 主注意力） -->
      <section class="mvm-col">
        <header class="mvm-head">
          <span class="mvm-pill mvm-pill-slate">MLA 吸收态（含 DSA 主干）</span>
          <span class="mvm-models">GLM-5.3 · Kimi-K3.1-Pro</span>
        </header>

        <div class="mvm-row">
          <div class="mvm-rlabel">① 单层 KV 缓存向量（1px = 1 维等比例尺）</div>
          <svg class="mvm-svg" viewBox="0 0 600 80">
            <rect x="10" y="12" width="512" height="44" rx="5" fill="#e9e5de" stroke="#655e55" stroke-width="2" />
            <text x="266" y="40" text-anchor="middle" class="sv-t-bold sv-ink">潜向量 <tspan class="sv-mi">c</tspan><tspan class="sv-sub">KV</tspan> · 512d (FP8)</text>
            <rect x="526" y="12" width="64" height="44" rx="5" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2" />
            <text x="558" y="40" text-anchor="middle" class="sv-t-mono sv-ochre">64d</text>
            <text x="10" y="73" class="sv-t-sub">576 维 FP8 (fp8_ds_mla) / 层 · K3.1 24L DSA 底层仍存 MLA 潜向量</text>
          </svg>
        </div>

        <div class="mvm-row">
          <div class="mvm-rlabel">② 推理期 Attention 计算路径</div>
          <svg class="mvm-svg" viewBox="0 0 600 108">
            <rect x="10" y="14" width="84" height="60" rx="6" fill="#dde9ef" stroke="#307da9" stroke-width="1.8" />
            <text x="52" y="40" text-anchor="middle" class="sv-mi-lg sv-blue">Q</text>
            <text x="52" y="61" text-anchor="middle" class="sv-t-sm sv-blue"><tspan class="sv-mi-sm">H</tspan> 头</text>

            <text x="107" y="50" text-anchor="middle" class="sv-t-bold sv-muted">×</text>

            <!-- 差异高亮：赭色虚框吸收矩阵 -->
            <rect x="120" y="10" width="102" height="68" rx="6" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2.4" stroke-dasharray="6 3" />
            <text x="171" y="39" text-anchor="middle" class="sv-mi-lg sv-ochre">W<tspan class="sv-sub">UK</tspan></text>
            <text x="171" y="61" text-anchor="middle" class="sv-t-sm sv-ochre">吸收升维</text>

            <line x1="222" y1="44" x2="252" y2="44" stroke="#655e55" stroke-width="2" />
            <polygon points="258,44 248,38 248,50" fill="#655e55" />

            <rect x="262" y="14" width="128" height="60" rx="7" fill="#faf8f4" stroke="#302f2c" stroke-width="2" />
            <text x="326" y="40" text-anchor="middle" class="sv-t-bold sv-ink">潜空间点积</text>
            <text x="326" y="61" text-anchor="middle" class="sv-t-sm sv-muted"><tspan class="sv-mi-sm">Q</tspan>′ · <tspan class="sv-mi-sm">c</tspan><tspan class="sv-sub-sm">KV</tspan> (512d)</text>

            <line x1="390" y1="44" x2="420" y2="44" stroke="#655e55" stroke-width="2" />
            <polygon points="426,44 416,38 416,50" fill="#655e55" />

            <!-- 差异高亮：赭色虚框吸收矩阵 -->
            <rect x="430" y="10" width="102" height="68" rx="6" fill="#f0e3cd" stroke="#8c5c21" stroke-width="2.4" stroke-dasharray="6 3" />
            <text x="481" y="39" text-anchor="middle" class="sv-mi-lg sv-ochre">W<tspan class="sv-sub">UV</tspan></text>
            <text x="481" y="61" text-anchor="middle" class="sv-t-sm sv-ochre">吸收还原</text>

            <line x1="532" y1="44" x2="552" y2="44" stroke="#655e55" stroke-width="2" />
            <polygon points="558,44 548,38 548,50" fill="#655e55" />
            <rect x="562" y="20" width="28" height="48" rx="4" fill="#d9e8df" stroke="#2f6b4f" stroke-width="1.8" />
            <text x="576" y="50" text-anchor="middle" class="sv-mi-lg sv-green">O</text>

            <text x="10" y="100" class="sv-t-sub sv-ochre">依赖潜空间吸收矩阵乘（FlashMLA / FlashMLA-Sparse 核）</text>
          </svg>
        </div>
      </section>

      <!-- 中央视觉冲突轴（对准两行差异，纯符号无废话） -->
      <div class="mvm-axis" aria-hidden="true">
        <div class="mvm-axis-spacer"></div>
        <div class="mvm-clash mvm-clash-r1">≠</div>
        <div class="mvm-clash mvm-clash-r2">≠</div>
      </div>

      <!-- 右：MSA2 单头共享 -->
      <section class="mvm-col mvm-col-focus">
        <header class="mvm-head">
          <span class="mvm-pill mvm-pill-purple">MSA2 单头共享</span>
          <span class="mvm-models">MiniMax-M4（全 68 层）</span>
        </header>

        <div class="mvm-row">
          <div class="mvm-rlabel">① 单层 KV 缓存向量（同比例尺：窄 56%）</div>
          <svg class="mvm-svg" viewBox="0 0 600 80">
            <rect x="10" y="12" width="64" height="44" rx="5" fill="#f5e1ee" stroke="#b8348c" stroke-width="2" />
            <text x="42" y="40" text-anchor="middle" class="sv-t-mono sv-mag">64R</text>
            <rect x="78" y="12" width="192" height="44" rx="5" fill="#dde9ef" stroke="#307da9" stroke-width="2.2" />
            <text x="174" y="40" text-anchor="middle" class="sv-t-bold sv-blue">192N（K/V 共用）</text>
            <rect x="276" y="12" width="314" height="44" rx="5" fill="none" stroke="#b6b2ab" stroke-width="1.6" stroke-dasharray="6 5" />
            <text x="433" y="40" text-anchor="middle" class="sv-t-sm sv-muted">比 576d 省去 320 维（−56%）</text>
            <text x="10" y="73" class="sv-t-sub sv-purple">256 维 FP8 / 层 · 显式存储 K/V，零潜空间解压</text>
          </svg>
        </div>

        <div class="mvm-row">
          <div class="mvm-rlabel">② 推理期 Attention 计算路径</div>
          <svg class="mvm-svg" viewBox="0 0 600 108">
            <rect x="10" y="10" width="124" height="68" rx="6" fill="#dde9ef" stroke="#307da9" stroke-width="2" />
            <g fill="#307da9" opacity="0.26">
              <rect x="18" y="17" width="10" height="54" rx="1.5" />
              <rect x="32" y="17" width="10" height="54" rx="1.5" />
              <rect x="46" y="17" width="10" height="54" rx="1.5" />
              <rect x="60" y="17" width="10" height="54" rx="1.5" />
              <rect x="74" y="17" width="10" height="54" rx="1.5" />
              <rect x="88" y="17" width="10" height="54" rx="1.5" />
              <rect x="102" y="17" width="10" height="54" rx="1.5" />
              <rect x="116" y="17" width="10" height="54" rx="1.5" />
            </g>
            <text x="72" y="40" text-anchor="middle" class="sv-t-bold sv-ink">128 Q 头</text>
            <text x="72" y="62" text-anchor="middle" class="sv-t-sm sv-blue">256d</text>

            <!-- 差异高亮：无吸收矩阵直通 -->
            <line x1="134" y1="44" x2="226" y2="44" stroke="#6b468f" stroke-width="2.6" />
            <polygon points="232,44 221,37 221,51" fill="#6b468f" />
            <text x="181" y="33" text-anchor="middle" class="sv-t-sm sv-purple">零吸收直连</text>

            <rect x="236" y="10" width="166" height="68" rx="7" fill="#f1ebf7" stroke="#6b468f" stroke-width="2.4" />
            <text x="319" y="39" text-anchor="middle" class="sv-t-bold sv-purple">128<tspan class="sv-mi">Q</tspan> × 1<tspan class="sv-mi">KV</tspan> 点积</text>
            <text x="319" y="61" text-anchor="middle" class="sv-t-sm sv-purple"><tspan class="sv-mi-sm">G</tspan> = 128 高算术强度</text>

            <line x1="402" y1="44" x2="486" y2="44" stroke="#2f6b4f" stroke-width="2.6" />
            <polygon points="492,44 481,37 481,51" fill="#2f6b4f" />
            <text x="449" y="33" text-anchor="middle" class="sv-t-sm sv-green">直乘 <tspan class="sv-mi-sm">V</tspan></text>

            <rect x="496" y="16" width="94" height="56" rx="6" fill="#d9e8df" stroke="#2f6b4f" stroke-width="2" />
            <text x="543" y="40" text-anchor="middle" class="sv-t-bold sv-green"><tspan class="sv-mi">O</tspan> (192d)</text>
            <text x="543" y="60" text-anchor="middle" class="sv-t-sm sv-green">省 3.99B</text>

            <text x="10" y="100" class="sv-t-sub sv-purple">全显式 MQA（论文报 FP8 Decode 核 8.00× TFLOP/s）· 须换 MSA2 专用核</text>
          </svg>
        </div>
      </section>
    </div>

    <!-- 下半区（框外）：三根并行严格等比横条 —— 128K 口径直观展现「固定常驻截距 + 随 token 线性增长」 -->
    <section class="mvm-bars-card">
      <div class="mvm-bars-head">
        <span class="mvm-bars-title">单条 128K 请求显存构成对照（严格等比：固定常驻状态 + 随 token 线性 KV）</span>
        <span class="mvm-bars-legend">
          <span class="mvm-lg-item"><span class="mvm-lg-dot mvm-dot-fixed"></span>每请求固定常驻（KDA · FP32）</span>
          <span class="mvm-lg-item"><span class="mvm-lg-dot mvm-dot-kv"></span>128K 线性增长 KV</span>
        </span>
      </div>

      <div class="mvm-bar-rows">
        <!-- 1. GLM-5.3: 0 B 固定 + 6.43 GiB KV (严格等比满标 88.0%) -->
        <div class="mvm-bar-row">
          <div class="mvm-bar-name"><b>GLM-5.3</b><span>78L MLA+DSA · FP8</span></div>
          <div class="mvm-bar-track">
            <div class="mvm-seg-kv mvm-kv-slate" style="width: 88%;">
              <span>52.68 KiB/tok × 128K（全 FP8）</span>
            </div>
          </div>
          <div class="mvm-bar-val"><b>6.43 GiB</b><span>0 B 固定</span></div>
        </div>

        <!-- 2. Kimi-K3.1-Pro: 0.4185 GiB 固定 KDA (严格等比 5.7%) + 2.254 GiB KV (严格等比 30.9%) -->
        <div class="mvm-bar-row">
          <div class="mvm-bar-name"><b>Kimi-K3.1-Pro</b><span>24L DSA + 69L KDA</span></div>
          <div class="mvm-bar-track">
            <div class="mvm-seg-fixed" style="width: 5.7%;" title="428.55 MiB FP32 固定 KDA"></div>
            <div class="mvm-seg-kv mvm-kv-ochre" style="width: 30.9%;">
              <span>18.47 KiB/tok (FP8)</span>
            </div>
            <span class="mvm-bar-callout mvm-callout-crimson">← 428.6M FP32 KDA（占 16%；MX4 索总 2.49 GiB）</span>
          </div>
          <div class="mvm-bar-val"><b>2.67 GiB</b><span class="txt-crimson">含 428.6M FP32</span></div>
        </div>

        <!-- 3. MiniMax-M4: 0 B 固定 + 2.21–2.22 GiB KV (严格等比 30.3%) -->
        <div class="mvm-bar-row">
          <div class="mvm-bar-name"><b>MiniMax-M4</b><span>68L 全 MSA2</span></div>
          <div class="mvm-bar-track">
            <div class="mvm-seg-kv mvm-kv-purple" style="width: 30.3%;">
              <span>18.1–18.2 KiB/tok</span>
            </div>
            <span class="mvm-bar-callout mvm-callout-purple">FP8 主 + FP4 索 · 零固定截距 · 1M 线性 17.3 GiB</span>
          </div>
          <div class="mvm-bar-val"><b class="txt-purple">2.21–2.22 GiB</b><span class="txt-purple">0 B 固定</span></div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.mvm-stage {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 16px;
}
.mvm-compare {
  display: grid;
  grid-template-columns: 1fr 44px 1fr;
  align-items: stretch;
  gap: 0;
  flex: 1;
  min-height: 0;
}
.mvm-col {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  background: var(--surface);
  border: 1.5px solid var(--rule);
  border-radius: 12px;
  padding: 15px 20px 14px;
}
.mvm-col-focus {
  border: 2.5px solid var(--tone-operator);
  box-shadow: 0 6px 20px #6b468f12;
}
.mvm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 9px;
  border-bottom: 1px solid var(--rule);
}
.mvm-pill {
  font: 700 17px / 1.25 var(--body-font);
  padding: 4px 11px;
  border-radius: 5px;
  color: #faf8f4;
}
.mvm-pill-slate  { background: var(--tone-branch); }
.mvm-pill-purple { background: var(--tone-operator); }
.mvm-models { font: 500 15.5px / 1.3 var(--mono-font); color: var(--muted); }

.mvm-row { display: flex; flex-direction: column; }
.mvm-rlabel { font: 600 15.5px / 1.3 var(--body-font); color: var(--muted); margin-bottom: 3px; }
.mvm-svg { width: 100%; height: auto; display: block; }

/* Central visual clash column */
.mvm-axis {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  padding: 58px 0 22px;
}
.mvm-axis-spacer { display: none; }
.mvm-clash {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font: 700 20px / 1 var(--mono-font);
  color: #a3202c;
  background: #efdcda;
  border: 1.8px solid #a3202c;
}

/* Bottom 3 parallel bars card */
.mvm-bars-card {
  flex: none;
  background: var(--surface);
  border: 1.5px solid var(--rule);
  border-radius: 10px;
  padding: 14px 20px 15px;
}
.mvm-bars-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 11px;
}
.mvm-bars-title {
  font: 700 16.5px / 1.3 var(--body-font);
  color: var(--ink);
}
.mvm-bars-legend {
  display: inline-flex;
  align-items: center;
  gap: 18px;
  font: 500 14.5px / 1.3 var(--body-font);
  color: var(--muted);
}
.mvm-lg-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.mvm-lg-dot {
  display: inline-block;
  width: 13px;
  height: 13px;
  border-radius: 3px;
  flex: none;
}
.mvm-dot-fixed { background: #a3202c; }
.mvm-dot-kv    { background: #6b468f; opacity: 0.72; }

.mvm-bar-rows {
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.mvm-bar-row {
  display: grid;
  grid-template-columns: 300px 1fr 252px;
  align-items: center;
  gap: 18px;
}
.mvm-bar-name {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  white-space: nowrap;
}
.mvm-bar-name b { font: 700 16px / 1.25 var(--body-font); color: var(--ink); }
.mvm-bar-name span { font: 500 13.5px / 1.25 var(--mono-font); color: var(--muted); }

.mvm-bar-track {
  display: flex;
  align-items: center;
  height: 30px;
  background: var(--page);
  border: 1px solid var(--rule);
  border-radius: 5px;
  padding: 2px;
  gap: 2px;
}
.mvm-seg-fixed {
  height: 100%;
  min-width: 16px;
  background: #a3202c;
  border-radius: 3px;
  flex: none;
}
.mvm-seg-kv {
  height: 100%;
  border-radius: 3px;
  display: flex;
  align-items: center;
  padding: 0 10px;
  font: 600 14px / 1 var(--mono-font);
  color: #faf8f4;
  white-space: nowrap;
  overflow: hidden;
  flex: none;
}
.mvm-kv-slate  { background: #655e55; }
.mvm-kv-ochre  { background: #8c5c21; }
.mvm-kv-purple { background: #6b468f; }

.mvm-bar-callout {
  margin-left: 10px;
  font: 500 14px / 1.2 var(--body-font);
  white-space: nowrap;
}
.mvm-callout-crimson { color: #8b1a25; font-weight: 600; }
.mvm-callout-purple  { color: #4b2e68; font-weight: 600; }

.mvm-bar-val {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 8px;
  white-space: nowrap;
  font: 400 14px / 1.2 var(--mono-font);
  color: var(--muted);
}
.mvm-bar-val b { font: 700 16px / 1.2 var(--mono-font); color: var(--ink); }
.txt-crimson { color: #a3202c !important; font-weight: 600; }
.txt-purple  { color: #4b2e68 !important; font-weight: 600; }

/* Scoped SVG text & math typography */
.sv-t-bold   { font: 700 16.5px / 1 var(--body-font); }
.sv-t-sm     { font: 500 14px / 1 var(--body-font); }
.sv-t-sub    { font: 500 13.5px / 1 var(--mono-font); fill: #6e6b64; }
.sv-t-mono   { font: 700 15px / 1 var(--mono-font); }
.sv-mi       { font: italic 700 18.5px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.sv-mi-lg    { font: italic 700 20px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.sv-mi-sm    { font: italic 700 16px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; }
.sv-sub      { font: normal 700 12.5px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: sub; }
.sv-sub-sm   { font: normal 700 11px / 1 'STIXGeneral', 'Cambria Math', 'Times New Roman', Georgia, serif; baseline-shift: sub; }
.sv-ink      { fill: #302f2c; }
.sv-muted    { fill: #6e6b64; }
.sv-blue     { fill: #17516d; }
.sv-ochre    { fill: #6a4316; }
.sv-green    { fill: #1e4b36; }
.sv-purple   { fill: #4b2e68; }
.sv-mag      { fill: #702b4a; }
</style>
