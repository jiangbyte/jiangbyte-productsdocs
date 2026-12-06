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

## 概述

Linux 代码沙箱，面向 OJ / LLM 等场景：user / mount / pid / ipc / uts / net namespace + cgroup + rlimit + seccomp 强隔离；HTTP `/api/v1/*` 与 gRPC `sandbox.Sandbox` 同一引擎。

支持同步 `POST /run` 与异步 `POST /tasks`（终态可 HMAC 回调）；请求传 `files` + `steps`（镜像内置 gcc/g++/go），无语言硬编码。多测点经 `test_case_dir` 落盘跑批；编译缓存按哈希复用。出入站类微信 HMAC 签名鉴权（禁 Bearer）。

`main` 为 Go 重写版；旧 Python+C++ 线见 `py-version` 分支。Docker 需 `--privileged --cgroupns=host`。

- 文档：[快速开始](/docs/light-sandbox/快速开始/intro)
- 仓库：<https://github.com/jiangfolio/light-sandbox>
