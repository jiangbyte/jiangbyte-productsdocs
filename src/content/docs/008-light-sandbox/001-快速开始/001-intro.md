---
title: "项目简介"
description: "light-sandbox Linux 代码沙箱概览"
---

# light-sandbox

基于 go-zero 的 Linux 代码沙箱：HTTP + gRPC 单二进制，面向 OJ / LLM 执行场景。

- 仓库：<https://github.com/jiangfolio/light-sandbox>
- 协议：Apache-2.0
- 说明：`main` 为 Go 重写版；旧版 Python+C++ 在 [`py-version`](https://github.com/jiangfolio/light-sandbox/tree/py-version) 分支

## 特性

| 能力 | 说明 |
| --- | --- |
| 强隔离 | user / mount / pid / ipc / uts / net namespace + cgroup + rlimit + seccomp |
| 双协议 | HTTP `/api/v1/*` + gRPC `sandbox.Sandbox`，同一引擎 |
| 同步 / 异步 | `POST /run` 同步；`POST /tasks` 轮询；终态 Callbacks 并行推送 |
| 多语言 | 无语言硬编码；请求传 `files` + `steps`（镜像内置 gcc/g++/go） |
| 多测点 | `test_case_dir`；编译一次按点跑；`stop_on_fail` 可短路 |
| 编译缓存 | 按语言/编译命令/源码哈希复用产物 |
| 签名鉴权 | 出入站类微信 HMAC；禁 Bearer |
| 可观测 | Prometheus；统一 JSON 包络 |

## 技术选型

- 运行时：Go 1.27 · go-zero · gRPC
- 隔离：`pkg/sandbox/linux`
- 契约：`desc/*.api` · `pb/sandbox.proto`
