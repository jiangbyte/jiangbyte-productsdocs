---
title: "项目简介"
description: "light-similarity 代码相似度检测概览"
---

# light-similarity

基于 go-zero 的代码相似度检测：结构 token · GST + Karp–Rabin · 大批量剪枝 · HTTP + gRPC + CLI。

- 仓库：<https://github.com/jiangfolio/light-similarity>
- 协议：Apache-2.0

## 特性

- **结构 token**：统一 ANTLR Go target；忽略标识符名，保留控制结构 / 运算符 / 字面量类别
- **精比**：Greedy String Tiling + Karp–Rabin（`MinMatch` 可配，默认 12）
- **大批量剪枝**：SourcererCC 风格部分倒排；可选 MinHash + LSH
- **双协议 + CLI**：HTTP `/api/v1/*` + gRPC；本地 `compare` / `batch`
- **同步 / 异步**：`POST /compare`；`POST /jobs` + 轮询；进度字段 `phase` 等
- **目录 / 压缩包**：`pkg/ingest`；HTTP upload / `source_dir`；CLI `--dir` / `--archive`
- **多语言**：内置 Java / Python / Go / C / C++；可扩展 Frontend
- **签名鉴权与回调**：类微信 HMAC；job 终态并行回调

## 技术选型

- 运行时：Go 1.27 · go-zero · gRPC
- 解析：antlr4-go · grammars-v4
- 算法：JPlag 结构 token 思路 · Wise GST+KR · SourcererCC 候选过滤
