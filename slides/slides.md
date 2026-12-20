---
theme: none
lang: zh-CN
colorSchema: light
canvasWidth: 1600
aspectRatio: 16/9
fonts:
  provider: none
download: false
drawings:
  enabled: false
transition: none
routerMode: hash
title: 体巨身轻：MiniMax-M4 架构拆解
layout: talk
hero: true
---

<div class="m4-hero-shell">
  <div class="m4-hero-main">
    <div class="m4-hero-brand">
      <img src="/minimax-logo.svg" alt="MiniMax" class="m4-logo-img" />
    </div>
    <div class="m4-hero-divider" aria-hidden="true"></div>
    <div class="m4-hero-copy">
      <h1 class="m4-hero-title">体巨身轻：<br />MiniMax-M4 架构拆解</h1>
      <p class="m4-hero-detail">2.74T / 66B · 全稀疏 · 零线性状态</p>
    </div>
  </div>
  <footer class="m4-hero-foot">
    <span class="m4-hero-note">2026-12-11 · 基于公开报告与开源核（信息截至 2026-12-10，权重待发布）</span>
    <span class="m4-hero-next">2.74T 巨参下的三重结构减负</span>
  </footer>
</div>

<style scoped>
.m4-hero-shell {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 760px;
  padding: 20px 0 0;
}
.m4-hero-main {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 72px;
}
.m4-hero-brand {
  flex: 0 0 380px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 52px 32px;
  background: var(--surface);
  border: 1.5px solid var(--rule);
  border-radius: 16px;
}
.m4-logo-img {
  width: 288px;
  height: auto;
  display: block;
}
.m4-hero-divider {
  width: 2px;
  height: 240px;
  background: var(--rule);
  flex: none;
}
.m4-hero-copy {
  flex: 1;
  min-width: 0;
}
.m4-hero-title {
  font: 600 72px / 1.18 var(--title-font);
  letter-spacing: 0.01em;
  color: var(--ink);
  margin: 0;
}
.m4-hero-detail {
  margin-top: 26px;
  font: 500 30px / 1.45 var(--mono-font);
  color: var(--muted);
  letter-spacing: 0.02em;
}
.m4-hero-foot {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid var(--rule);
}
.m4-hero-note {
  font: 400 15px / 1.4 var(--mono-font);
  color: var(--muted);
  opacity: 0.85;
}
.m4-hero-next {
  font: 400 22px / 1.3 var(--title-font);
  color: var(--muted);
}
.m4-hero-next::before {
  content: '▸ ';
}
</style>

<!--
本稿拆解 MiniMax 推出的大参数旗舰模型 MiniMax-M4 的核心架构设计。
截至 2026-12-10 模型权重尚未开源，以下内容基于公开官方技术报告、伴生论文及已开源核仓，梳理这个 2.74T 巨参模型如何通过一系列激进的结构改良维持轻量运行。
-->

---
layout: talk
eyebrow: 01 · 架构全景与坐标系
title: 架构全景
lead: 2.74T 巨参下的零线性状态三段主干
node: overview
tail: 主流前沿模型的 KV 坐标系
---

<OverviewSlide />

<!--
M4 全层均为 MSA2（MiniMax Sparse Attention v2），原生支持文本、图片和视频输入。主干共 68 层：前 4 层 Dense，后 64 层是 384 选 4 加 1 个 FP8 共享专家的极稀疏路由；3-slot 残差环配合 2-Layer Lookahead，只留最近 3 层循环覆写，让第 0 层算完注意力就能提前替第 2 层启动选块（后续详细展开）。2.74T 总参下单 token 只激活 66B（仅 2.4%），叠加零线性状态，相对同量级旗舰把单步运行开销压得很轻。下面将它放入主流前沿模型的坐标系中逐一对照。
-->

---
layout: talk
eyebrow: 01 · 架构全景与坐标系
title: 生态位坐标
lead: 与 K3.1 同档 KV 的零常驻生态位
node: overview
tail: 无吸收单头共享的 MSA2 机制
---

<EcosystemSlide />

<!--
把 M4 放进主流前沿旗舰模型之间，MSA2 在 KV 缓存上的优势很直观。对比同量级的 Kimi-K3.1-Pro，M4 无 KDA 线性层，单请求 0 B 固定占用、显存随 token 数严格线性增长（500K 8.6 GiB → 1M 17.3 GiB），且全 68 层 MSA2 的每 token KV 和 K3.1 仅 24 层 DSA 差不多。反直觉的是，2.74T 的 M4 每 token KV 只有 743B GLM-5.3 的三分之一——在留出足量 KV 余量时，M4 的并发容量反而会反超 GLM-5.3；不过相比 DeepSeek-V4.1-Flash（0.87 KiB）仍有约 21 倍差距。下面对照 MLA 拆开 MSA2。
-->

---
layout: talk
eyebrow: 02 · MSA2 对照 DSA / CSA2
title: 共享 KV 对照 MLA
lead: 零吸收矩阵的单头共享 MQA 路径
node: msa2
tail: 单份 256 维 FP8 共享 KV 的两层复用
---

<Msa2VsMlaVisual />

<!--
MSA2 分为 main 分支和 indexer 选择分支，整体可对照基于 MLA 的 DSA。
先看 main 分支：GLM-5.3 和 Kimi-K3.1-Pro 的 DSA 底层都是 MLA，通过矩阵结合律用 W_UK 升维、W_UV 还原，把多头 KV 的读写压力转移到少量当前 Query 和 Output 上。
既然 MLA 矩阵吸收后已经让所有 Query Head 共享一份 KV Cache，为什么不直接从架构层面做共享 KV？MSA2 直接采用单头共享 MQA，彻底省掉升降维吸收投影；具体 K 和 V 内部怎么复用，下一页拆开讲。共同点在于，二者都把压力转到 Q 侧，提高了矩阵乘相对 Softmax 的占比、缓解 SFU 瓶颈。落到下方 128K 等比条，M4 既把每 token KV 压到 GLM 的三分之一，又免去了 K3.1 428.6 MiB 的固定 FP32 KDA 占用（128K 下占 K3.1 单请求近 16%）。
-->

---
layout: talk
eyebrow: 02 · MSA2 对照 DSA / CSA2
title: 共享 KV 机制
lead: 单份 256 维 FP8 向量的两层共享与取舍
node: msa2
tail: 4:1 压缩索引对照 kpool 与 4 KiB 稀疏块
---

<SharedKvSlide />

<!--
进一步拆解 MSA2 的共享 KV 数据结构：Shared-KV 不仅体现在不同 Query Head 之间共享 KV，还体现在 K 和 V 之间的表征共享。
每个 token 的 KV 由 64d 的 RoPE 分量和 192d 的 NoPE 分量组成（HBM 物理仅存 1 份 256B FP8 无 scale）。计算 QK 时使用完整 256d，计算 PV 时直接使用 K 的 192d NoPE 分量——因为 K 需要 RoPE 引入位置信息，而 V 不希望受位置旋转影响（否则像 DeepSeek-V4.1-Flash 共享 RoPE 部分就需要额外 VO-RoPE 反旋）。
伴生结果是 Value Dim 从 256 缩到 192，PV 计算量与 o_proj 参数量/理论计算量同步下降 25%（省 3.99B）。代价是 K 和 V 职责不同却共享表征、单 Head 特征维少 25%，因此 MSA2 较上代将 Head Dim 从 128 扩到 256、Q 头扩到 128 缓解信息瓶颈；同时更高 Q/KV 共享比（G=16→128）提高 Decode 阶段 Tensor Core 利用率（论文报告 FP8 Decode Kernel TFLOP/s 综合提升 8.00×）。
-->

---
layout: talk
eyebrow: 02 · MSA2 对照 DSA / CSA2
title: 稀疏块与 4:1 索引
lead: 对照 kpool=4 的压缩与两级标量 Max 选块
node: msa2
tail: 为何定在 16-token：4 KiB 存储页对齐与 uint32 TopK
---

<SparseKpoolSlide />

<!--
说完 main 分支，切到 MSA2 的 Indexer 选择分支。这里的 4:1 压缩很容易联想到 GLM-5.3-Flash 的 kpool=4：二者底层都是把 4 个 token 压成 1 个 Pooled Key 来缩减扫描量，但直接 AvgPool 会稀释关键 token 信息。
为了防稀释，GLM-5.3-Flash 用逐通道门控加权池化存 FP8（132 B），随后直接对这些 4-token 池选 Top-512，所以它的压缩粒度和选择粒度都是 4 token。
M4 则用一个可学习的 Probe Query 对 4 个 Index Key 做点积 Softmax 加权并存 FP4（68/72 B）；更关键的区别在下一步——M4 并不直接对 4-token 池做最终 Top-K，而是把 4 个压缩键的标量得分取 Max，聚合成一个 16-token 块来竞争（看右图 0.3/0.9/0.2/0.4 → Max=0.9 选中整块 16 token）。注意第二级 Max 聚合的是标量分数，不是再压缩一次 Key 向量，这样既避免 16→1 过度稀释，又把选择粒度对齐到了 16 token。那为什么偏偏要对齐 16 token？下一页看它的存储和 Kernel 落地。
-->

---
layout: talk
eyebrow: 02 · MSA2 对照 DSA / CSA2
title: 16-token 块落地
lead: 4 KiB 存储页对齐与 uint32 打包 TopK 归约
node: msa2
tail: 五款模型的 1M 索引扫描开销
---

<TopkKernelSlide />

<!--
上一页已经讲清楚了 MSA2 如何选块，这一页看这种选块方式怎么和硬件配合。
前文提到 M4 每 token 单层主 KV 是 256 字节 FP8，16 个连续 token 刚好拼成 4 KiB，与 4 KiB 存储页对齐、减少潜在读放大；叠加 4:1 压缩和 FP4 精度，68 层全量压缩索引在 1M 下仅约 1.15 GiB，可以全量常驻 HBM，为后面的冷块按需换入打好基础。
而在 Kernel 侧，相比 MSA-v1 的 128-token 块，块长切细 8 倍后 1M 上下文对应 65,536 个候选块（刚好顶满 2^16）。MSA2 直接用单个 uint32 打包一个候选块：高 16 位存 FP16 保序得分，低 16 位存块 ID（0..65,535，恰好覆盖 1M 全部候选块）。这样 Kernel 可以直接用原生 uint32 比较与归约指令，在比较得分的同时带出对应的 Block ID，简化 Top-K 执行路径。
-->

---
layout: talk
eyebrow: 02 · MSA2 对照 DSA / CSA2
title: 1M 索引扫描
lead: 较 GLM-5.3 / K3.1 降六成的索引扫描开销
node: msa2
tail: 两层前瞻残差环的跨层隐藏窗
---

<IndexerButterflyChart />

<!--
将几款主流前沿模型放在同一 1M 上下文下对比：左侧是单 decode token 的索引扫描算力，右侧是对应需要读取的字节量（Kimi-K3 为 24 层稠密 MLA 无 Indexer，未列入）。
反直觉的是，虽然 M4 是 68 层全层独立做索引，但靠 4:1 压缩和 16 个 Index Head 把理论算力压到了 69.6 GFLOPs，叠加 FP4 存储把读取量压到约 1.2 GB（FP4 本身不降理论 FLOPs，主要省读取量并利于实际计算吞吐）——相比只有二十来层索引、但按 1:1 扫描的 GLM-5.3 和 K3.1-Pro，算力低了约六成，读取量也明显更轻。
不过对比靠跨层共享加两级候选的 DeepSeek-V4.1-Flash，M4 依然要多出 3 倍以上算力和 6 到 7 倍的读取量。接下来看 M4 如何利用两层前瞻机制，将 Indexer 扫描和 KV 读取与其他计算重叠，进一步隐藏这部分延迟。
-->

---
layout: talk
eyebrow: 03 · 两层前瞻与存储协同
title: 两层前瞻
lead: 撬出 28–31 ms 隐藏窗的 3-slot 残差环
node: storage
tail: 4 KiB 与两层前瞻催生的 MFlashKV
---

<LookaheadSlide />

<!--
常规无前瞻路径里，Indexer 扫描、冷 KV 拉取和 Attention 是串行依赖的，KV 没就绪 Attention 就只能等。为进一步隐藏索引扫描和冷 KV 读取的时间，M4 采用 2 层 Lookahead 方案，将索引、IO 与主计算解耦。
在架构上，模型允许第 n 层的 Indexer 在 n-2 层的 Attention 结束后，直接利用其 pre-MoE 残差进行索引扫描和选块，并通过 DMA 将选中的冷 KV Block 异步搬运至 GPU。与此同时，GPU 计算单元顺序完成 n-2 的 MoE、n-1 的 Attn 以及 n-1 的 MoE 计算，用主计算把索引和 IO 延迟隐藏掉。
当然，提前用前层残差选块并非没有代价，MiniMax 在这里通过 mid-training 续训让模型适应这种残差选择。官方在 64 req/rank 的测试配置下，每个 Decode Step 隐藏了 28 到 31 毫秒的选块、IO 规划和读盘开销，仅暴露约 2.2 到 2.4 毫秒。
在残差管理上，M4 仅需通过固定地址的 3-slot 残差环维护当前及最近两层的残差状态，不但完整兼容 CUDA Graph，跨 PP 的传输开销（42 KiB/tok）也低于 Kimi-K3 / K3.1-Pro 的 Block AttnRes（112 KiB/tok）。至此，前面介绍的 Shared-KV、4 KiB 稀疏块、轻量化索引以及两层前瞻，共同为 MFlashKV 的落地创造了条件。
-->

---
layout: talk
eyebrow: 03 · 两层前瞻与存储协同
title: 存储协同
lead: 从单机稀疏换入到跨机共享 KV 存储
node: storage
tail: 后半层 MoE 的通信反转与权重对比
---

<MflashkvCliffVisual />

<!--
前文介绍了 MiniMax 如何把 SSD Offloading 变成可行；当它真正可行之后，推理服务的系统架构会发生什么变化？这里拿业界熟悉的 HiSparse 做对照，二者都针对类 DSA 的 KV 选择机制优化存储容量，沿三个层次展开：
第一层是存储介质变化：HiSparse 把冷 KV 放在本机 Host DRAM，聚焦扩展单机 Decode 容量；MFlashKV 则把冷 Main KV 直接沉到跨机共享的 NVMe SSD 池，冷 Main KV 的数据路径绕过 Host DRAM 中转。
第二层在于数据路径变化：HiSparse 在 Decode 步经 PCIe 从本地内存按需搬运；MFlashKV 借助前面讲的 4 KiB 对齐块和 n−2 两层前瞻，由 GPU warp 经 RoCEv2/DOCA 直接向跨机 SSD 发起异步 IO，把冷块拉进 HBM 的全局精确 LRU 热池，且在途无轮询核、兼容 CUDA Graph 执行。
最终，第三层直接改变 KV 的存储归属与生命周期：HiSparse 下冷 KV 生命周期主要与本地实例关联，跨机前缀共享与 PD 传输由 Mooncake 等独立外接系统按需组合；而 MFlashKV 把 KV 从计算实例解耦出来，用同一套跨机底座统一承接 Decode 稀疏换入、跨机前缀共享与 PD 协作，既避免 P 到 D 的全量历史 KV 迁移，也让会话暂停后可以在其他节点续跑。接下来看 MoE 部分。
-->

---
layout: talk
eyebrow: 04 · MoE 与路由分叉
title: MoE 对照
lead: 反向轻 2.875× 的 MoE 拓扑与通信开销
node: moe
tail: L4–L67 视觉 Expert-Choice 路由分叉
---

<MoeCompareSlide />

<!--
MoE 部分在文本路径上并没有过多花哨创新，这里主要对照 Kimi-K3.1-Pro 和 GLM-5.3，看非路由主干权重和 EP 通信量。
非路由主干权重在纯 DP+EP 下每张卡都要完整复制一份。虽然 M4 和 K3.1-Pro 总参量级相当，但 K3.1 非路由部分保持 BF16，再加上 69 层 KDA（57 GiB）和 Latent 升降维投影，总重 106.8 GiB；M4 把非路由主体压到了 FP8，主干仅 43.3 GiB（加上 5 层 DSpark 约 46.3 GiB），轻了 2.47 倍。不过反过来和 GLM-5.3（19.6 GiB）比，M4 依然重了两倍多。
再把 K3.1-Pro 和 M4 的 EP 通信量拆开对比：K3.1 的 LatentMoE 把传输隐维砍半到 3584，但专家扇出量（16 vs 4）大得多，MoE 层数（92 vs 64）也更多，最终双向原始通信量反而是 M4 的近三倍（2.875×；GLM-5.3 也是 M4 的两倍）。不过以上是文本路径，M4 在 MoE 层里还给视觉 token 开了另一条路由分叉，下一页来看。
-->

---
layout: talk
eyebrow: 04 · MoE 与路由分叉
title: 视觉路由分叉
lead: 视觉 Expert-Choice 的变长扇出与零分派
node: moe
tail: 感谢阅读与交流讨论
---

<VisionMoeSlide />

<!--
M4 的多模态处理机制和过往模型大不相同：ViT 处理后，视觉 token 和文本 token 走不一样的路径。在专家路由上非常反直觉——不是 token 选专家，而是专家选 token。文本 token 走标准 Token-Choice，每个 token 固定选 4 个专家；而连续视觉块 B 反过来，由 384 个专家各自从块内反选最高分 token（每专家选 c_B 个）。当视觉块只有 16 个 token 时，384 个专家每人选 1 个，摊下来平均每个视觉 token 要进 24 个专家，同时允许部分 token 完全不被选中、出现 0 路由分派（这些 token 只走共享专家）。
之所以对视觉 token 采用反向路由，是因为视觉 token 之间往往具有较高相似性，沿用传统 Token-Choice 容易集中到少数专家形成 Expert Hotspot；Expert-Choice 直接约束每个专家接收的 token 数量，从路由机制上实现视觉计算的负载均衡。
但这种设计也给推理框架带来了新的挑战：传统 MoE Kernel 通常围绕固定 Top-K 路由设计，而视觉 Expert-Choice 下每个 token 激活的专家数量不再固定，甚至可能没有 Routed Expert 分派，因此路由数据结构、Dispatch 和 Combine 路径都需要适配；此外，由于专家是在完整视觉块内竞争选 token，Chunked Prefill 和 Prefix Cache 也需要考虑视觉块的完整性。
-->

---
layout: talk
hero: true
---

<div class="m4-end-shell">
  <div class="m4-end-main">
    <p class="m4-end-eyebrow">MINIMAX-M4 · 架构拆解</p>
    <h1 class="m4-end-title">感谢阅读</h1>
    <div class="m4-end-rule" aria-hidden="true"></div>
    <p class="m4-end-sub">欢迎交流与指正 · Q &amp; A</p>
  </div>
  <footer class="m4-end-foot">
    <span class="m4-end-meta">MiniMax-M4 Architecture Analysis</span>
    <span class="m4-end-meta">2026-12-11 · 信息截至 2026-12-10</span>
  </footer>
</div>

<style scoped>
.m4-end-shell {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 760px;
  padding: 20px 0 0;
}
.m4-end-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.m4-end-eyebrow {
  font: 600 16px / 1.2 var(--mono-font);
  letter-spacing: 0.14em;
  color: var(--muted);
  margin: 0 0 26px;
}
.m4-end-title {
  font: 600 84px / 1.15 var(--title-font);
  letter-spacing: 0.08em;
  color: var(--ink);
  margin: 0;
}
.m4-end-rule {
  width: 96px;
  height: 2px;
  background: var(--tone-operator);
  margin: 34px 0 28px;
  opacity: 0.72;
}
.m4-end-sub {
  font: 500 26px / 1.4 var(--body-font);
  letter-spacing: 0.06em;
  color: var(--muted);
  margin: 0;
}
.m4-end-foot {
  flex: none;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding-top: 14px;
  border-top: 1px solid var(--rule);
}
.m4-end-meta {
  font: 500 17px / 1.4 var(--mono-font);
  color: var(--muted);
}
</style>

<!--
以上就是本次 MiniMax-M4 架构拆解的全部内容，感谢阅读，欢迎交流与指正！
-->
