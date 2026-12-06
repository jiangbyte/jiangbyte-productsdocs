---
title: "鉴权与配置"
description: "HMAC 鉴权与 sandbox.yaml 要点"
---

# 鉴权与配置

## 签名鉴权（类微信）

- **入站**：业务 → 沙箱，使用 `Auth.AccessKeys`
- **出站**：沙箱 → 业务 Callback，密钥可彼此独立
- 禁 Bearer；支持 nonce 防重放

详情见仓库 README「签名鉴权」与 `pkg/auth`。

## 主要配置

配置文件：[`etc/sandbox.yaml`](https://github.com/jiangfolio/light-sandbox/blob/main/etc/sandbox.yaml)。

关注项通常包括：`Auth`、`Callbacks`、`Sandbox.WorkDir` / `TestCaseRoot` / `OutputRoot`、`DefaultLimits` / `CompileLimits`、`MaxTestCases`、请求体上限与超时。

## Docker 镜像

仓库提供 `light-sandbox`（纯 API）与 `light-sandbox-demo`（带页面）。构建与推送命令见 README「Docker」节与 `make help`。
