---
title: "主要配置"
description: "etc/sandbox.yaml 关键段"
---

# 主要配置

见 [`etc/sandbox.yaml`](https://github.com/jiangfolio/light-sandbox/blob/main/etc/sandbox.yaml)。

| 段 | 关键项 |
| --- | --- |
| `Sandbox` | `PoolSize` / `MaxConcurrent` / `WorkDir` / `Seccomp` / `RequireCgroup` / `TaskTTLSeconds`（默认 `604800`=7d）/ `MaxTestCases`（默认 2048）/ `TestCaseRoot`（空则 `WorkDir/cases`）/ `OutputRoot`（空则 `WorkDir/outputs`）/ `CompileCache` / `DefaultLimits`（运行）/ `CompileLimits`（编译） |
| `Sandbox.CompileCache` | `Enabled`（默认 true）/ `TTLSeconds`（默认 `604800`=7d）/ `MaxEntries`（默认 1024）/ `Dir`（空则 `WorkDir/compile-cache`） |
| `Auth` | `Enabled`（默认 true）/ `SkewSeconds` / `AccessKeys` / `NonceMax` |
| `Callbacks[]` | `Name` / `URL` / `AccessKeyId` / `SignSecret` / `TimeoutMs` / `MaxRetries` / `RetryBackoffMs` / `AllowPrivateIP` |
| 全局 | `MaxBytes`（默认 16MB）· `Timeout` · `Prometheus` · `Http`/`Grpc` 开关 |

启动时会 `Validate()`：`Auth.Enabled=true` 时至少一把 AccessKey；任一 `Callbacks[].URL` 非空时必须配置对应 `SignSecret`，否则进程退出。

入站密钥亦可环境变量覆盖（同 Id 时覆盖 yaml）：

```bash
export SANDBOX_ACCESS_KEYS='demo:change-me,app2:secret2'
```
