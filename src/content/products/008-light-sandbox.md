---
title: "light-sandbox"
description: "基于 go-zero 的 Linux 代码沙箱：HTTP + gRPC、强隔离、多测点、签名鉴权。"
cover: /images/covers/light-sandbox.png
badge: "组织"
order: 7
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
    value: light-sandbox
    href: https://github.com/jiangfolio/light-sandbox
    external: true
actions:
  - label: 阅读文档
    href: /docs/light-sandbox/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangfolio/light-sandbox
    variant: secondary
    external: true
---

## 简介

基于 go-zero 的 Linux 代码沙箱：HTTP + gRPC 单二进制。面向 OJ / LLM 等需要隔离执行用户代码的场景。`main` 为 Go 重写版；旧 Python+C++ 线见 [`py-version`](https://github.com/jiangfolio/light-sandbox/tree/py-version) 分支。

## 功能特性

| 能力 | 说明 |
| --- | --- |
| 强隔离 | user / mount / pid / ipc / uts / net namespace + cgroup + rlimit + seccomp |
| 双协议 | HTTP `/api/v1/*` + gRPC `sandbox.Sandbox`，同一引擎 |
| 同步 / 异步 | `POST /run` 同步；`POST /tasks` 轮询（默认保留 7 天）；终态 HMAC 回调 |
| 多语言 | 无语言硬编码；请求传 `files` + `steps`（镜像内置 gcc/g++/go） |
| 多测点 | `test_case_dir` 指向运维同步目录；编译一次按点跑；`stop_on_fail` 可短路 |
| 编译缓存 | 按语言 / 编译命令 / 源码哈希复用；默认 TTL 7 天 |
| 签名鉴权 | 出入站类微信 HMAC；禁 Bearer |
| 可观测 | Prometheus；统一 JSON 包络 |

## 技术选型

- 运行时：Go 1.27 · go-zero · gRPC
- 隔离：`pkg/sandbox/linux`
- 契约：`desc/*.api` · `pb/sandbox.proto`

## 快速开始

需 Linux + 可写 cgroup。Demo 镜像：

```bash
DEMO=registry.cn-beijing.aliyuncs.com/jiangbytecr/light-sandbox-demo:latest
docker pull "$DEMO"
docker run --rm --privileged --cgroupns=host \
  -p 8880:8880 -p 8888:8888 -p 8889:8889 "$DEMO"
```

浏览器打开 http://127.0.0.1:8880 。本机编译：`make build && make run`。

- 文档：[快速开始](/docs/light-sandbox/快速开始/intro) · [API](/docs/light-sandbox/参考/api) · [Docker](/docs/light-sandbox/指南/docker)
- 仓库：<https://github.com/jiangfolio/light-sandbox>
