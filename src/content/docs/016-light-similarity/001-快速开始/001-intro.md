---
title: "项目简介"
description: "light-similarity 代码相似度检测"
---

# light-similarity

基于 go-zero 的代码相似度检测：结构 token · GST + Karp–Rabin · 大批量剪枝 · HTTP + gRPC + CLI。

- 仓库：<https://github.com/jiangfolio/light-similarity>
- 协议：Apache-2.0

## 特性

- **结构 token**：统一 ANTLR Go target；忽略标识符名，保留控制结构 / 运算符 / 字面量类别
- **精比**：Greedy String Tiling + Karp–Rabin（`MinMatch` 可配，默认 12）
- **大批量剪枝**：SourcererCC 风格部分倒排（θ 前缀 / size / 上界）；可选 MinHash + LSH
- **双协议 + CLI**：HTTP `/api/v1/*` + gRPC `similarity.Similarity` 同引擎；本地 `compare` / `batch`
- **同步 / 异步**：`POST /compare` 同步；`POST /jobs` + `GET /jobs/:id`（TTL 可配）；进度字段 `phase` / `submission_*` / `pair_*`
- **目录 / 压缩包**：`pkg/ingest` 统一摄入；HTTP `POST /jobs/upload`；JSON `source_dir`（需 `SubmissionRoot`）；CLI `--dir` / `--archive`
- **两级并发**：提交级 Tokenize 池 + GST worker 池；候选对可按 Shared 截断 `MaxCandidatePairs`
- **多语言可扩展**：内置 Java / Python / Go / C / C++；新语言 = 生成 parser + `Frontend` + 注册
- **逐任务参数**：`min_match` / `threshold` / `top_k` / `workers` / `tokenize_workers` / `ngram_size` / `enable_lsh` / `omit_matches` 等可请求或 CLI 覆盖；未传用代码默认
- **出站回调**：yaml `Callbacks[]`；job 终态并行 HMAC POST（与入站同算法、密钥独立）；请求不带 `callback_url`
- **签名鉴权**：类微信 HMAC，可开关；禁 Bearer
- **可观测**：Prometheus；统一 JSON 包络；请求体上限 / 超时可配

## 技术选型

- 运行时：Go 1.27 · [go-zero](https://github.com/zeromicro/go-zero) · gRPC
- 解析：[antlr4-go](https://github.com/antlr4-go/antlr) · [grammars-v4](https://github.com/antlr/grammars-v4)
- 算法：JPlag 结构 token 思路 · Wise GST+KR · SourcererCC 候选过滤
- 契约：`desc/similarity.api`（HTTP）· `pb/similarity.proto`（gRPC）

```text
.
├── common/           统一错误码与 HTTP 包络
├── desc/             goctl HTTP API 定义
├── pb/               gRPC protobuf
├── etc/              运行配置（similarity.yaml）
├── cmd/              CLI（compare / batch）
├── internal/         HTTP handler / logic / middleware / gRPC server
├── pkg/
│   ├── auth/         签名验签、密钥表、nonce 防重放
│   ├── tokenize/     统一 Token 模型
│   ├── lang/         Frontend 注册与各语言 ANTLR 前端
│   ├── index/        n-gram / 部分倒排 / LSH
│   ├── compare/      GST+KR、批量编排、引擎
│   ├── ingest/       目录 / zip / tar.gz 统一摄入
│   ├── callback/     出站 HMAC 回调调度
│   └── jobstore/     异步任务内存存储（进度 / in-flight / 终态回调）
├── grammars/         .g4 拉取与 generate.sh
└── test/
    ├── testdata/     Type-1～4 样例对
    └── integration/  克隆类型矩阵与端到端
```
