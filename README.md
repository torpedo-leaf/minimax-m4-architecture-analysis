# MiniMax-M4 架构拆解（MiniMax-M4 Architecture Analysis）

> **体巨身轻：2.74T / 66B · 全稀疏 · 零线性状态**  
> 基于公开官方技术报告、伴生论文与开源核仓整理的独立架构拆解演示稿（共 13 页，含逐页讲者备注）。  
> **信息截止日期：`2026-12-10`（撰写时模型权重尚未发布）**。

---

## 阅读方式

- **在线交互版（GitHub Pages）**：直接访问 **[https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/)**
  - 浏览器打开后可使用键盘方向键翻页；按 `P`（或访问 [`/#/presenter/`](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/presenter/)）可查看逐页讲者文字讲解。
- **固定排版 PDF**：直接下载查看 [`pdf/minimax-m4-architecture.pdf`](pdf/minimax-m4-architecture.pdf)。
- **本地离线浏览交互版**：
  ```bash
  python3 -m http.server 8080 --directory docs
  # 打开 http://localhost:8080/
  ```
- **演示源码**：位于 [`slides/`](slides/)（Slidev Markdown + Vue 3 矢量图表组件 + SVG 资产），使用开源共享运行时 **[paper-ink-slides](https://github.com/torpedo-leaf/paper-ink-slides)** 构建。
  ```bash
  # 安装 paper-ink-slides 并将 pi-slides 链接到 PATH 后：
  pi-slides dev ./slides                                  # 本地热更新预览（讲者视图 /#/presenter/）
  pi-slides release ./slides --name minimax-m4 --out /tmp/minimax-m4-release
  ```

---

## 内容目录（13 页）

| 页码 | 章节 | 标题 | 核心议题 |
| :---: | --- | --- | --- |
| 1 | — | 封面 | 体巨身轻：MiniMax-M4 架构拆解（2.74T / 66B · 全稀疏 · 零线性状态） |
| 2 | 01 · 架构全景与坐标系 | 架构全景 | 68 层三段主干（4 Dense + 64 MoE）、3-slot 残差环与 2.4% 激活比 |
| 3 | 01 · 架构全景与坐标系 | 生态位坐标 | 与 Kimi-K3.1-Pro / GLM-5.3 / DeepSeek-V4.1-Flash 的 KV 密度与常驻状态对照 |
| 4 | 02 · MSA2 对照 DSA / CSA2 | 共享 KV 对照 MLA | 零吸收矩阵的单头共享 MQA 路径与 128K 单请求显存对比 |
| 5 | 02 · MSA2 对照 DSA / CSA2 | 共享 KV 机制 | 单份 256 维 FP8 向量（64d RoPE + 192d NoPE）两层复用与免反旋取舍 |
| 6 | 02 · MSA2 对照 DSA / CSA2 | 稀疏块与 4:1 索引 | 对照 `kpool=4` 的可学习 Probe Query 压缩与两级标量 Max 选块 |
| 7 | 02 · MSA2 对照 DSA / CSA2 | 16-token 块落地 | `16 × 256 B = 4 KiB` 存储页对齐与 `uint32` 打包 TopK 归约 |
| 8 | 02 · MSA2 对照 DSA / CSA2 | 1M 索引扫描 | 1M 上下文下五款模型的索引扫描理论算力与访存量对比 |
| 9 | 03 · 两层前瞻与存储协同 | 两层前瞻 | `n-2` pre-MoE 残差前瞻、3-slot 残差环与 28–31 ms 延迟隐藏窗 |
| 10 | 03 · 两层前瞻与存储协同 | 存储协同 | HiSparse（本地 KV Offloading）vs MFlashKV（跨机解耦式 KV Storage）三层对照 |
| 11 | 04 · MoE 与路由分叉 | MoE 对照 | 非路由主干权重体量与 EP All-to-All 双向通信量对比 |
| 12 | 04 · MoE 与路由分叉 | 视觉路由分叉 | `L4–L67` 文本 Token-Choice 与视觉 Block-Wise Expert-Choice 的变长扇出与零分派 |
| 13 | — | 尾页 | 感谢阅读 |

---

## 资料来源

本稿所有架构参数与对照数据均整理自以下公开材料与公开源码（截至 `2026-12-10`）：

- `MiniMax-AI/MiniMax-M4` 官方技术报告（`MiniMax_M4_Technical_Report.pdf`）
- MSA2 伴生论文：`arXiv:2612.07395` 及开源核仓 `MiniMax-AI/MSA`
- MFlashKV 伴生论文（`MFlashKV-MiniMax.pdf`）及开源仓 `MiniMax-AI/MFlashKV`
- 参照模型公开技术报告与开源配置（`DeepSeek-V4.1-Flash`、`GLM-5.3`、`Kimi-K3`、`Kimi-K3.1-Pro`）

---

## 仓库结构

```text
.
├── docs/                                # GitHub Pages 静态交互式网页构建产物
├── pdf/
│   └── minimax-m4-architecture.pdf      # 13 页固定排版 PDF
├── slides/                              # 演示文稿源码（含脱敏讲者备注）
│   ├── slides.md
│   ├── data/flow.ts                     # 右上角 4 节点导航数据
│   ├── components/                      # 12 个页面与矢量可视化 Vue 组件
│   └── public/                          # 6 张矢量 SVG 图表与标识
├── LICENSE
└── README.md
```

---

## 免责声明与协议

- **免责声明**：本仓库为独立技术分析与公开资料梳理，**非 MiniMax 官方出品**，亦不代表任何机构立场。文稿中引用的第三方模型名称、商标及 Logo（`minimax-logo.svg`）版权均归其各自权利人所有。
- **许可协议**：
  - 文稿内容、讲者备注、PDF 及原创技术图表采用 **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)** 许可协议（转载或引用请保留出处）。
  - 页面与图表组件代码（`slides/components/`、`slides/data/`）采用 **[MIT License](LICENSE)** 许可协议。
