---
title: "项目简介"
description: "light-sandbox Linux 代码沙箱"
---

# light-sandbox

基于 go-zero 的 Linux 代码沙箱：HTTP + gRPC 单二进制。

- 仓库：<https://github.com/jiangfolio/light-sandbox>
- 协议：Apache-2.0
- 说明：`main` 为 Go 重写版；旧版见 [`py-version`](https://github.com/jiangfolio/light-sandbox/tree/py-version) 分支

## 特性

| 能力 | 说明 |
| --- | --- |
| 强隔离 | user / mount / pid / ipc / uts / net namespace + cgroup v1/v2/hybrid + rlimit + seccomp |
| 双协议 | HTTP `/api/v1/*` + gRPC `sandbox.Sandbox`，同一引擎 |
| 同步 / 异步 | `POST /run` 同步；`POST /tasks` 轮询（默认保留 7 天可查）；终态按 yaml `Callbacks` 并行推送 |
| 多语言 | 无语言硬编码；请求传 `files` + `steps`（镜像内置 gcc/g++/go） |
| 多测点 | `test_case_dir` 指向运维同步目录；编译一次按点跑，明细落盘；`stop_on_fail` 可短路 |
| 编译缓存 | 按语言/编译命令/源码哈希复用产物；默认 TTL 7 天，yaml 可配 |
| 签名鉴权 | 出入站统一类微信 HMAC；入站 `Auth.AccessKeys`，出站 `Callback` 独立密钥；禁 Bearer |
| 可观测 | Prometheus 指标；统一 JSON 包络；请求体上限 / 超时可配 |

## 技术选型

- 运行时：Go 1.27 · [go-zero](https://github.com/zeromicro/go-zero) · gRPC
- 隔离：`pkg/sandbox/linux`（namespaces / cgroup / mount mask / seccomp）
- 契约：`desc/*.api`（HTTP）· `pb/sandbox.proto`（gRPC）

```text
.
├── common/           统一错误码与 HTTP 包络
├── desc/             goctl HTTP API 定义
├── pb/               gRPC protobuf
├── etc/              运行配置（sandbox.yaml）
├── internal/         HTTP handler / logic / middleware / gRPC server
├── pkg/
│   ├── auth/         签名验签、密钥表、nonce 防重放
│   └── sandbox/      执行引擎 + linux 隔离实现
├── demo/             浏览器 demo 静态页（原生 HTML）
├── deploy/           Docker / cgroup 检查脚本
└── test/
    ├── security/     安全回归（交付必过）
    └── integration/  HTTP/gRPC · 多测 · 鉴权回调 e2e
```
