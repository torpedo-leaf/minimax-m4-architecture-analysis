<div align="center">

# MiniMax-M4 Architecture Analysis

*2.74T / 66B · Full Sparse Attention · Zero Linear State*

**An independent 13-slide architectural breakdown of MiniMax-M4 (with per-slide speaker notes in Chinese), compiled from public technical reports, companion papers, and open-source kernels.**

[![Live Slides](https://img.shields.io/badge/Live%20Slides-GitHub%20Pages-17516d?style=flat-square)](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/)
[![PDF Download](https://img.shields.io/badge/PDF-13%20Slides-7b4e1e?style=flat-square)](pdf/minimax-m4-architecture.pdf)
[![Built with paper-ink-slides](https://img.shields.io/badge/built%20with-paper--ink--slides-2d6a4f?style=flat-square)](https://github.com/torpedo-leaf/paper-ink-slides)
[![Cutoff 2026-12-10](https://img.shields.io/badge/cutoff-2026--12--10-6e6b64?style=flat-square)](#sources)
[![License: CC BY 4.0 / MITNC-1.0](https://img.shields.io/badge/license-CC%20BY%204.0%20%2F%20MITNC--1.0-8b2635?style=flat-square)](LICENSE)

[简体中文](README.md) · **English**

[Slide Previews](#slide-previews) · [Key Takeaways](#key-takeaways) · [Read & Build](#read-and-build-locally) · [Slide Outline](#slide-outline-13-slides) · [Sources](#sources)

</div>

---

> **Read Online**: Open **[torpedo-leaf.github.io/minimax-m4-architecture-analysis](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/)** — use arrow keys to navigate, and press `P` (or visit [`/#/presenter/`](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/presenter/)) for slide-by-slide speaker notes. Note: slide text and notes are written in Chinese. Information cutoff: `2026-12-10` (model weights unreleased at time of writing).

## Slide Previews

| 01 · Architecture Overview (68L Backbone) | 01 · Serving Landscape (KV Density vs. Linear State) |
| :---: | :---: |
| [![Architecture Overview](assets/preview-overview.png)](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/2) | [![Serving Landscape](assets/preview-landscape.png)](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/3) |
| **03 · 2-Layer Lookahead (3-Slot Ring & 28–31 ms Window)** | **03 · Storage Co-Design (HiSparse vs. MFlashKV)** |
| [![2-Layer Lookahead](assets/preview-lookahead.png)](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/9) | [![Storage Co-Design](assets/preview-storage.png)](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/#/10) |

## Key Takeaways

| Section | Core Question | Architectural Mechanism & Comparison |
| --- | --- | --- |
| **01 · Overview & Landscape** | How does a 2.74T model stay lightweight at inference? | 68 layers (4 Dense + 64 MoE), 66B active (2.4%), 0 B linear recurrent state; compared against Kimi-K3.1-Pro, GLM-5.3, and DeepSeek-V4.1-Flash on KV footprint and per-request state. |
| **02 · MSA2 vs. DSA / CSA2** | How do shared KV and 4:1 indexing cut memory & scan cost? | Single 256d FP8 shared KV vector (64d RoPE + 192d NoPE) reused across paired layers, learnable probe-query 4:1 compression with two-level scalar Max selection, and `16 × 256 B = 4 KiB` storage-page alignment. |
| **03 · 2-Layer Lookahead & Storage** | How is sparse KV recall hidden behind compute? | `n-2` pre-MoE 3-slot fixed residual ring opens a 28–31 ms overlap window; compares local KV offloading (HiSparse) against disaggregated cross-node NVMe KV storage (MFlashKV). |
| **04 · MoE & Vision Routing** | What changes in non-routed weights and multimodal dispatch? | Non-routed backbone footprint and EP All-to-All communication comparison; `L4–L67` text Token-Choice vs. vision Block-Wise Expert-Choice routing. |

## Read and Build Locally

- **Interactive Web Deck (GitHub Pages)**: [https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/](https://torpedo-leaf.github.io/minimax-m4-architecture-analysis/)
- **Fixed-Layout PDF**: [`pdf/minimax-m4-architecture.pdf`](pdf/minimax-m4-architecture.pdf)
- **Serve static output locally**:
  ```bash
  python3 -m http.server 8080 --directory docs
  # Open http://localhost:8080/
  ```
- **Edit or rebuild from source**: [`slides/`](slides/) is a pure-content Slidev deck built with **[paper-ink-slides](https://github.com/torpedo-leaf/paper-ink-slides)**:
  ```bash
  # After installing paper-ink-slides and symlinking pi-slides into PATH:
  pi-slides dev ./slides                                  # Local hot-reload preview (/#/presenter/)
  pi-slides release ./slides --name minimax-m4 --out /tmp/minimax-m4-release
  ```

## Slide Outline (13 Slides)

| Slide | Section | Topic | Focus |
| :---: | --- | --- | --- |
| 1 | — | Cover | MiniMax-M4 Architecture Breakdown (2.74T / 66B · Full Sparse · Zero Linear State) |
| 2 | 01 · Overview & Landscape | Architecture Overview | 68-layer backbone (4 Dense + 64 MoE), 3-slot residual ring, 2.4% active ratio |
| 3 | 01 · Overview & Landscape | Serving Landscape | KV density & persistent state vs. Kimi-K3.1-Pro, GLM-5.3, DeepSeek-V4.1-Flash |
| 4 | 02 · MSA2 vs. DSA / CSA2 | Shared KV vs. MLA | Absorption-free single-head shared MQA path & 128K single-request memory |
| 5 | 02 · MSA2 vs. DSA / CSA2 | Shared KV Mechanics | Single 256d FP8 vector (64d RoPE + 192d NoPE) reused across 2 layers |
| 6 | 02 · MSA2 vs. DSA / CSA2 | Sparse Blocks & 4:1 Index | Learnable probe-query compression vs. `kpool=4` & two-level scalar Max selection |
| 7 | 02 · MSA2 vs. DSA / CSA2 | 16-Token Block Alignment | `16 × 256 B = 4 KiB` storage-page alignment & `uint32`-packed TopK reduction |
| 8 | 02 · MSA2 vs. DSA / CSA2 | 1M Index Scan | Theoretical FLOPs and memory reads at 1M context across five models |
| 9 | 03 · Lookahead & Storage | 2-Layer Lookahead | `n-2` pre-MoE residual lookahead, 3-slot ring & 28–31 ms overlap window |
| 10 | 03 · Lookahead & Storage | Storage Co-Design | Three-tier comparison: HiSparse (local offloading) vs. MFlashKV (disaggregated storage) |
| 11 | 04 · MoE & Vision Routing | MoE Comparison | Non-routed backbone footprint & EP All-to-All communication volume |
| 12 | 04 · MoE & Vision Routing | Vision Routing Split | Text Token-Choice vs. Vision Block-Wise Expert-Choice in `L4–L67` |
| 13 | — | Closing | Thank you |

## Sources

All architectural parameters and comparisons are compiled from public documents and open-source repositories as of `2026-12-10`:

- `MiniMax-AI/MiniMax-M4` technical report (`MiniMax_M4_Technical_Report.pdf`)
- MSA2 companion paper (`arXiv:2612.07395`) and kernel repo (`MiniMax-AI/MSA`)
- MFlashKV companion paper (`MFlashKV-MiniMax.pdf`) and repo (`MiniMax-AI/MFlashKV`)
- Reference model public technical reports and configs (`DeepSeek-V4.1-Flash`, `GLM-5.3`, `Kimi-K3`, `Kimi-K3.1-Pro`)

## Disclaimer & License

- **Disclaimer**: This repository is an independent technical analysis compiled from public materials. It is **not affiliated with or endorsed by MiniMax**. All third-party model names, trademarks, and logos (`minimax-logo.svg`) remain the property of their respective owners.
- **Dual License**:
  - Slides, speaker notes, PDF, and original diagrams: **[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)**
  - Slide & visualization component source code (`slides/components/`, `slides/data/`): **[MIT + NO CLAUDE License (`MITNC-1.0`)](LICENSE)** (SPDX: `LicenseRef-MITNC-1.0`, derived from [`the-shop/mitnc`](https://github.com/the-shop/mitnc))
