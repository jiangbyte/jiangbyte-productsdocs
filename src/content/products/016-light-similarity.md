---
title: "light-similarity"
description: "基于 go-zero 的代码相似度检测：结构 token · GST+KR · 大批量剪枝 · HTTP/gRPC/CLI。"
cover: /images/covers/light-similarity.png
badge: "组织"
order: 11
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
license: "Apache-2.0"
meta:
  - label: Owner
    value: jiangfolio
    href: https://github.com/jiangfolio
    external: true
  - label: 仓库
    value: light-similarity
    href: https://github.com/jiangfolio/light-similarity
    external: true
actions:
  - label: 阅读文档
    href: /docs/light-similarity/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangfolio/light-similarity
    variant: secondary
    external: true
---

## 概述

代码相似度检测服务：ANTLR 结构 token（忽略标识符名，保留控制结构 / 运算符 / 字面量类别）→ SourcererCC 风格剪枝（可选 MinHash + LSH）→ Greedy String Tiling + Karp–Rabin 精比。

双协议 + CLI：HTTP `/api/v1/*` 与 gRPC 同引擎；同步 `compare` / 异步 `jobs`（进度可轮询，终态 HMAC 回调）。支持目录 / zip / tar.gz 摄入；结果外置落盘（`manifest` + `pairs.jsonl`），协议只回摘要。内置 Java / Python / Go / C / C++，可扩展新语言前端。

- 文档：[快速开始](/docs/light-similarity/快速开始/intro)
- 仓库：<https://github.com/jiangfolio/light-similarity>
