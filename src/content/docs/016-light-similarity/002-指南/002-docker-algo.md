---
title: "Docker 与算法"
description: "镜像、算法论文与评测"
---

## Docker

仓库：`registry.cn-beijing.aliyuncs.com/jiangbytecr/light-similarity`。

```bash
IMG=registry.cn-beijing.aliyuncs.com/jiangbytecr/light-similarity:latest
docker pull "$IMG"
docker run --rm -p 8890:8890 -p 8891:8891 "$IMG"
curl -s localhost:8890/api/v1/health
```

| 端口 | 用途 |
| --- | --- |
| `8890` | HTTP `/api/v1/*` |
| `8891` | gRPC `similarity.Similarity` |

### 自行构建 / 推送

```bash
make docker-build
# 推送（需先 docker login registry.cn-beijing.aliyuncs.com）
make docker-push

# 指定版本
make docker-build IMAGE_TAG=v0.1.0
make docker-push IMAGE_TAG=v0.1.0
```

## 算法与论文

流水线：ANTLR 结构 token → n-gram / 部分倒排剪枝 → GST+KR → 相似度与匹配片段。

```mermaid
flowchart TD
  A[提交集] --> B[并行 Tokenize<br/>ANTLR 结构 token]
  B --> C{可比对提交 ≥ 2?}
  C -->|否| Z[返回 parse_errors]
  C -->|是| D[指纹 + n-gram]
  D --> E[SourcererCC 部分倒排<br/>θ 前缀 / size / 上界]
  E --> F{EnableLSH 且 N≥8?}
  F -->|是| G[MinHash LSH 补强候选]
  F -->|否| H[候选集合]
  G --> H
  H --> I{候选为空?}
  I -->|是且 N≤32| J[全量对 + size filter]
  I -->|是且 N>32| K[强制 LSH]
  I -->|否| L[按 Shared 截断<br/>MaxCandidatePairs]
  J --> L
  K --> L
  L --> M[并行预筛 n-gram<br/>+ GST / Karp–Rabin]
  M --> N{sim ≥ threshold?}
  N -->|是| O[保留 pair / matches]
  N -->|否| P[丢弃]
  O --> Q[按相似度排序取 TopK]
  P --> Q
  Q --> R[输出 pairs]
```

SourcererCC 风格前缀长度（对 bag 规模 `|b|`、阈值 θ）：

```math
\mathrm{prefix}(|b|, \theta) = |b| - \lceil \theta \cdot |b| \rceil + 1
```

Size filter（两侧指纹长度 `|A|`、`|B|`）：

```math
\min(|A|, |B|) \ge \lceil \theta \cdot \max(|A|, |B|) \rceil
```

相似度（Dice；`covA` / `covB` 为 GST 覆盖的 token 数）：

```math
\mathrm{sim}(A, B) = \frac{\mathrm{cov}A + \mathrm{cov}B}{|A| + |B|}
```

| 类型 | 说明 | 本引擎 |
| --- | --- | --- |
| Type-1 | 空白 / 注释 / 布局 | 目标：高召回 |
| Type-2 | 改名标识符 / 字面量 | 目标：高召回 |
| Type-3 | 有限增删语句 | 目标：中高相似可检出 |
| Type-4 | 同语义不同写法 | **非目标**（无语义 / LLM）；测试仅观测 |

样例：`test/testdata/clones/` · 矩阵 / e2e：`test/integration/clone_types_test.go`、`e2e_accuracy_test.go`、`e2e_http_test.go`。

## 评测报告

复现：

```bash
go test ./test/integration/ -v -count=1
go test ./test/integration/ -run TestE2ELargeScaleSpeed -count=1 -timeout 30m -v
```

环境（本机实测）：Linux · Go 1.27 · 12th Gen Intel Core i5-1240P（16 逻辑核）。

### 准确率

| 类型 | Java | Python | Go | C | 门槛 / 说明 |
| --- | ---: | ---: | ---: | ---: | --- |
| Type-1 | 1.00 | 1.00 | 1.00 | 1.00 | ≥ 0.95 |
| Type-2 | 1.00 | 1.00 | 1.00 | 1.00 | ≥ 0.85 |
| Type-3 | 0.84 | 0.76 | 0.82 | — | ≥ 0.50 |
| Type-4 | 0.30 | 0.25 | 0.54 | — | 观测（非目标） |
| 无关对（vs Type-2 orig） | 0.00 | 0.00 | 0.19 | — | 均应 < 0.85 |

同批 Java 排序：`type1 (1.00) ≥ type2 (1.00) ≥ type3 (0.84) > unrelated (0.00)`。`omit_matches=false` 时 pairs.jsonl 含带文件地址的 tiles；五语言 smoke 通过。HTTP：`health → compare → results → jobs → upload → 回调` 全链路通过。

参数敏感（Type-3 Go）：

| `min_match` | sim | tiles |
| ---: | ---: | ---: |
| 4 | 0.92 | 3 |
| 8 | 0.82 | 2 |
| 12 | 0.65 | 1 |
| 20 | 0.65 | 1 |

`threshold=0.95` 时该对不再进入结果（被正确过滤）。

### 检测速度（大规模）

小样例对（几份提交）的墙钟几乎只剩进程启动，看不出 tokenize / 剪枝 / GST 的真实成本。下表为 **引擎进程内** `Engine.Run` 全流程（ANTLR tokenize → SourcererCC/LSH → 预筛 → 并行 GST），语料为合成 **多簇 Java Type-2**（同簇改名、跨簇改骨架），单文件约 **1.8～2.8 KB**，`MinMatch=12`、`Threshold=0.3`、`OmitMatches=true`、`MaxCandidatePairs` 封顶候选，预热后测一次墙钟。

| N（提交） | 簇数 | methods | workers | maxCand | avg bytes | 墙钟 | GST 候选 | ms/提交 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 100 | 10 | 8 | 8 | 20k | 1798 | **2.0 s** | 4950 | 20.0 |
| 200 | 20 | 8 | 8 | 20k | 1798 | **7.9 s** | 19900 | 39.5 |
| 500 | 25 | 8 | 8 | 20k | 1861 | **13.8 s** | 20000 | 27.7 |
| 1000 | 40 | 8 | 16 | 20k | 1876 | **13.9 s** | 20000 | 14.0 |
| 2000 | 50 | 8 | 16 | 20k | 1895 | **23.0 s** | 20000 | 11.5 |
| 500 | 25 | 12 | 16 | 20k | 2783 | **33.7 s** | 20000 | 67.5 |

读表要点：

- **N=100→2000**：在候选封顶 2 万时，千级提交可在约 **14～23 s** 跑完；加大 `workers` 后 ms/提交下降（1000/2000 用 16 worker）。
- **N=200** 候选未顶满（19900）时墙钟随 GST 对数上升更明显；之后受 `MaxCandidatePairs` 截断，GST 量近似恒定，增量主要来自 tokenize / 索引。
- **更大单文件**（methods=12，约 905 tokens）：同 N=500、2 万候选时墙钟约 **33.7 s**，GST 成为主导。

复现用例：[`test/integration/e2e_scale_bench_test.go`](https://github.com/jiangfolio/light-similarity/blob/main/test/integration/e2e_scale_bench_test.go)。生产可用 `workers` / `tokenize_workers` / `MaxCandidatePairs` 在召回与时延间折中。

## 语言扩展

```bash
./grammars/generate.sh all   # 或 java | python3 | golang | c | cpp14
```

1. 在 `generate.sh` 增加语法路径；生成到 `pkg/lang/<lang>/parser/`
2. 实现 `lang.Frontend`（映射只放在该语言包内）并 `Registry.Register`
3. 补充 `test/testdata` 样例

**C/C++ 限制**：语言包内跳过 `#` 预处理行，面向单文件 / 少依赖提交；不展开系统头。

## 引用

- Prechelt, Malpohl, Philippsen — *Finding Plagiarisms among a Set of Programs with JPlag* (JUCS 2002)
- Wise — *Running Karp-Rabin Matching and Greedy String Tiling* (1993)
- Sajnani et al. — *SourcererCC* (ICSE 2016)
- Karp & Rabin — 滚动哈希
