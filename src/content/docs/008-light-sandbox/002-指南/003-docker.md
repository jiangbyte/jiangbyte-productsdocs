---
title: "Docker 镜像"
description: "官方镜像、端口与自建推送"
---

# Docker

镜像内置 gcc / g++ / Go（仅 C / C++ / Go）。运行必须加 `--privileged --cgroupns=host`，否则 cgroup 不可用。

仓库：`registry.cn-beijing.aliyuncs.com/jiangbytecr/`。

| 镜像 | 说明 |
| --- | --- |
| `light-sandbox` | 纯沙箱；默认开鉴权（`etc/sandbox.yaml`） |
| `light-sandbox-demo` | 沙箱 + `demo/index.html` + nginx；关鉴权（`etc/sandbox.demo.yaml`） |

## 纯 API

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
| `8888` | HTTP `/api/v1/*` |
| `8889` | gRPC `sandbox.Sandbox` |

也可按版本拉取：`v0.2.2` · `v0.2.1` · `v0.2.0` 等（两镜像共用同一 tag）。

## 自行构建 / 推送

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
