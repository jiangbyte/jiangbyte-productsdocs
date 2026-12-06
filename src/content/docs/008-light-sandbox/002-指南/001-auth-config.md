---
title: "鉴权与配置"
description: "HMAC 鉴权、yaml 与 Docker"
---

## 签名鉴权（类微信）

**默认开启**：`Auth.Enabled: true`。开启后 `/run`、`/tasks` 与对应 gRPC 必须带签；**不支持** `Authorization: Bearer`。`/health` 始终免鉴权。本地可显式 `Auth.Enabled: false`。

**Header（推荐）**，也可用 query / JSON body 同名字段（Header 优先）：

| 含义 | Header | Body / query |
| --- | --- | --- |
| 应用 ID | `X-Access-Key` | `access_key` |
| Unix 秒 | `X-Timestamp` | `timestamp` |
| 随机串（建议 ≥16） | `X-Nonce` | `nonce` |
| 签名 hex 小写 | `X-Sign` | `sign` |

待签串（字段名字典序）：

```text
access_key=<id>&body_sha256=<sha256_hex(body)>&nonce=<nonce>&timestamp=<unix_sec>
```

无 body（如 GET）时对**空串**做 sha256。签名：

```text
X-Sign = hex(hmac_sha256(secret, 待签串))   # 小写
```

gRPC 使用同名 **metadata**（小写：`x-access-key` 等）；消息体不参与哈希（与空 body 一致）。

```yaml
# 入站：业务 → 沙箱
Auth:
  Enabled: true
  SkewSeconds: 300
  AccessKeys:
    - Id: demo
      Secret: "change-me"

# 出站：沙箱 → 业务（可多个；终态并行扇出，密钥可各不相同）
Callbacks:
  - Name: primary
    URL: "https://biz.example/sandbox/hook"
    AccessKeyId: sandbox-out
    SignSecret: "outbound-secret"
    AllowPrivateIP: false
  - Name: audit
    URL: "https://audit.example/hook"
    AccessKeyId: sandbox-audit
    SignSecret: "audit-secret"
```

或入站密钥环境变量（同 Id 时覆盖 yaml）：

```bash
export SANDBOX_ACCESS_KEYS='demo:change-me,app2:secret2'
```

## 主要配置

见 [`etc/sandbox.yaml`](https://github.com/jiangfolio/light-sandbox/blob/main/etc/sandbox.yaml)。

| 段 | 关键项 |
| --- | --- |
| `Sandbox` | `PoolSize` / `MaxConcurrent` / `WorkDir` / `Seccomp` / `RequireCgroup` / `TaskTTLSeconds`（默认 `604800`=7d）/ `MaxTestCases`（默认 2048）/ `TestCaseRoot`（空则 `WorkDir/cases`）/ `OutputRoot`（空则 `WorkDir/outputs`）/ `CompileCache` / `DefaultLimits`（运行）/ `CompileLimits`（编译） |
| `Sandbox.CompileCache` | `Enabled`（默认 true）/ `TTLSeconds`（默认 `604800`=7d）/ `MaxEntries`（默认 1024）/ `Dir`（空则 `WorkDir/compile-cache`） |
| `Auth` | `Enabled`（默认 true）/ `SkewSeconds` / `AccessKeys` / `NonceMax` |
| `Callbacks[]` | `Name` / `URL` / `AccessKeyId` / `SignSecret` / `TimeoutMs` / `MaxRetries` / `RetryBackoffMs` / `AllowPrivateIP` |
| 全局 | `MaxBytes`（默认 16MB）· `Timeout` · `Prometheus` · `Http`/`Grpc` 开关 |

启动时会 `Validate()`：`Auth.Enabled=true` 时至少一把 AccessKey；任一 `Callbacks[].URL` 非空时必须配置对应 `SignSecret`，否则进程退出。

## Docker

镜像内置 gcc / g++ / Go（仅 C / C++ / Go）。运行必须加 `--privileged --cgroupns=host`，否则 cgroup 不可用。

仓库：`registry.cn-beijing.aliyuncs.com/jiangbytecr/`。

| 镜像 | 说明 |
| --- | --- |
| `light-sandbox` | 纯沙箱；默认开鉴权（`etc/sandbox.yaml`） |
| `light-sandbox-demo` | 沙箱 + [`demo/index.html`](https://github.com/jiangfolio/light-sandbox/blob/main/demo/index.html) + nginx；关鉴权（`etc/sandbox.demo.yaml`） |

带页面体验见上文 [开箱体验](#开箱体验)。纯 API：

```bash
IMG=registry.cn-beijing.aliyuncs.com/jiangbytecr/light-sandbox:latest
docker pull "$IMG"
docker run --rm --privileged --cgroupns=host \
  -p 8888:8888 -p 8889:8889 \
  "$IMG"
curl -s localhost:8888/api/v1/health
```

| 端口 | 用途 |
| --- | --- |
| `8880` | demo 页面 + `/api` 反代（仅 demo 镜像） |
| `8888` | HTTP `/api/v1/*`（demo / 纯沙箱均暴露） |
| `8889` | gRPC `sandbox.Sandbox`（demo / 纯沙箱均暴露） |

也可按版本拉取：`v0.2.2` · `v0.2.1` · `v0.2.0` 等（两镜像共用同一 tag）。

### 自行构建 / 推送

```bash
# 一次构建两个镜像（统一 IMAGE_TAG，默认 latest）
make docker-build
# 推送到阿里云仓库（需先 docker login registry.cn-beijing.aliyuncs.com）
make docker-push

# 指定版本
make docker-build IMAGE_TAG=v0.2.3
make docker-push IMAGE_TAG=v0.2.3
```

本地跑 demo：

```bash
docker run --rm --privileged --cgroupns=host \
  -p 8880:8880 -p 8888:8888 -p 8889:8889 \
  light-sandbox-demo:local
```

跑安全 + e2e 测试镜像：

```bash
docker build -f deploy/docker/Dockerfile.test -t light-sandbox:test .
docker run --rm --privileged --cgroupns=host \
  -e LIGHT_SANDBOX_BIN=/src/bin/light-sandbox \
  light-sandbox:test \
  go test ./test/security/ ./test/integration/ -count=1 -timeout 400s -v
```
