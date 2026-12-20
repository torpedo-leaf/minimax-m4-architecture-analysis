<script setup lang="ts">
/**
 * S3 · 生态位坐标：左 fig-2a-quadrant.svg（六模型 KV×状态象限）+ 右同源纯 SVG 坐标锚点与 500K→1M 严格线性扩容图
 */
</script>

<template>
  <div class="ec-stage">
    <div class="ec-left">
      <img src="/fig-2a-quadrant.svg" alt="六款前沿模型 KV 密度与常驻状态生态位象限" class="ec-img" />
    </div>

    <div class="ec-right">
      <svg class="ec-svg" viewBox="0 0 656 522" role="img" aria-label="主流前沿模型 KV 坐标锚点与 500K 到 1M 严格线性扩容">
        <rect x="4" y="4" width="648" height="514" rx="10" fill="#faf8f4" stroke="#d8d3cb" stroke-width="1.3" />
        <text x="26" y="34" class="e-sec e-blue">三个关键坐标反差</text>

        <!-- 锚点 1：vs K3.1 -->
        <rect x="26" y="48" width="604" height="82" rx="8" fill="#f0e3cd" stroke="#8c5c21" stroke-width="1.5" />
        <text x="44" y="72" class="e-bold e-ochre">对照 Kimi-K3.1-Pro：同档 KV，省掉固定显存税</text>
        <text x="44" y="97" class="e-mono e-ink">18.1–18.2 vs 17.0–18.5 KiB/tok · 直接省去 428.55 MiB/req KDA</text>
        <text x="44" y="118" class="e-dt e-ochre">精度：M4 FP8主+FP4索  vs  K3.1 FP8主+MXFP4/FP8索 · KDA 为 FP32 状态</text>

        <!-- 锚点 2：vs GLM-5.3 -->
        <rect x="26" y="140" width="604" height="82" rx="8" fill="#d9e8df" stroke="#2f6b4f" stroke-width="1.5" />
        <text x="44" y="164" class="e-bold e-green">对照 GLM-5.3：单位长度 KV 压至约 1/3</text>
        <text x="44" y="189" class="e-mono e-ink">18.1–18.2 vs 52.68 KiB/tok · 同样保持 0 B 线性状态</text>
        <text x="44" y="210" class="e-dt e-green">精度：M4 FP8主+FP4索  vs  GLM-5.3 全 FP8（MLA 主 KV + 索引）</text>

        <!-- 锚点 3：vs DS-V4.1-Flash -->
        <rect x="26" y="232" width="604" height="82" rx="8" fill="#dde9ef" stroke="#307da9" stroke-width="1.5" />
        <text x="44" y="256" class="e-bold e-blue">对照 DeepSeek-V4.1-Flash：仍大 21×，决定不同卸载路线</text>
        <text x="44" y="281" class="e-mono e-ink">18.1–18.2 vs 0.87 KiB/tok（2.80 MiB 滑窗）· 催生 MFlashKV</text>
        <text x="44" y="302" class="e-dt e-blue">精度：M4 FP8主+FP4索  vs  DS-V4.1-Flash FP4 持久 KV + FP8 SWA</text>

        <!-- 严格线性扩容示意图：500K -> 1M 精确翻倍 -->
        <line x1="26" y1="330" x2="630" y2="330" stroke="#d8d3cb" stroke-width="1.2" />
        <text x="26" y="358" class="e-sec e-purple">零常驻截距：单请求 KV 随长度严格线性翻倍</text>

        <!-- 500K 条（半宽） -->
        <text x="26" y="393" class="e-mono e-muted">500K</text>
        <rect x="92" y="373" width="230" height="30" rx="5" fill="#6b468f" opacity="0.72" />
        <text x="207" y="393" text-anchor="middle" class="e-bar-w">8.64 – 8.68 GiB</text>
        <text x="336" y="393" class="e-sm e-muted">× 1.0</text>

        <!-- 1M 条（精确 2 倍宽） -->
        <text x="26" y="437" class="e-mono e-purple">1M</text>
        <rect x="92" y="417" width="460" height="30" rx="5" fill="#6b468f" />
        <text x="322" y="437" text-anchor="middle" class="e-bar-w">17.29 – 17.35 GiB（精确 2.0×）</text>
        <text x="564" y="437" class="e-mono e-purple">× 2.0</text>

        <!-- 底部组成公式条 -->
        <rect x="26" y="466" width="604" height="32" rx="5" fill="#f6f3ed" />
        <text x="328" y="487" text-anchor="middle" class="e-xs e-muted">每 token 18.13–18.20 KiB = FP8 主 KV 17.00 KiB + 4:1 FP4 压缩索引 1.13–1.20 KiB</text>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.ec-stage {
  display: grid;
  grid-template-columns: 1.02fr 1fr;
  gap: 22px;
  align-items: center;
  height: 100%;
}
.ec-left, .ec-right { min-width: 0; }
.ec-img, .ec-svg { display: block; width: 100%; height: auto; }

.e-sec   { font: 700 17px / 1 var(--title-font); }
.e-bold  { font: 700 16px / 1 var(--body-font); }
.e-mono  { font: 600 14.5px / 1 var(--mono-font); }
.e-sm    { font: 600 14px / 1 var(--mono-font); }
.e-dt    { font: 500 12.2px / 1 var(--mono-font); opacity: 0.88; }
.e-xs    { font: 500 12.5px / 1 var(--mono-font); }
.e-bar-w { font: 700 14.5px / 1 var(--mono-font); fill: #faf8f4; }

.e-ink    { fill: #302f2c; }
.e-muted  { fill: #6e6b64; }
.e-blue   { fill: #17516d; }
.e-green  { fill: #1e4b36; }
.e-ochre  { fill: #6a4316; }
.e-purple { fill: #4b2e68; }
</style>
