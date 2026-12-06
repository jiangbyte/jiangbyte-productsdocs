---
title: "目录结构"
description: "light-sandbox 仓库布局"
---

# 目录结构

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
├── demo/             浏览器 demo 静态页
├── deploy/           Docker / cgroup 检查脚本
└── test/
    ├── security/     安全回归（交付必过）
    └── integration/  HTTP/gRPC · 多测 · 鉴权回调 e2e
```
