---
title: "快速开始"
description: "light-sandbox 构建、运行与 Demo"
---

# 快速开始

## 环境要求

| 项 | 说明 |
| --- | --- |
| OS | Linux（推荐 x86_64）；需可用 user namespace |
| cgroup | v1 / v2 / hybrid 自动探测；控制器目录需可写 |
| Go | 1.27+ |

```bash
make check-cgroup
```

无 cgroup 写权限时安全测试会失败。容器内建议 `--privileged` + `--cgroupns=host`。

## 本地运行

```bash
make build
make run
# 等价：./bin/light-sandbox -f etc/sandbox.yaml
```

| 服务 | 默认地址 |
| --- | --- |
| HTTP | `http://127.0.0.1:8888` |
| gRPC | `127.0.0.1:8889` |
| Prometheus（HTTP） | `http://127.0.0.1:9091/metrics` |
| Prometheus（gRPC） | `http://127.0.0.1:9092/metrics` |

## Docker Demo

```bash
DEMO=registry.cn-beijing.aliyuncs.com/jiangbytecr/light-sandbox-demo:latest
docker pull "$DEMO"
docker run --rm --privileged --cgroupns=host \
  -p 8880:8880 -p 8888:8888 -p 8889:8889 \
  "$DEMO"
```

浏览器打开 http://127.0.0.1:8880 。demo **关闭鉴权**，仅用于演示；生产请用纯沙箱镜像并开启 `Auth`。

## 冒烟

```bash
curl -s localhost:8888/api/v1/health

curl -s localhost:8888/api/v1/run -H 'Content-Type: application/json' -d '{
  "language": "c",
  "files": [{"path": "main.c", "content": "#include <stdio.h>\nint main(){printf(\"%d\\n\",1+1);}\n"}],
  "steps": [
    {"name": "compile", "command": ["gcc", "-O2", "main.c", "-o", "main"]},
    {"name": "run", "command": ["./main"]}
  ],
  "artifacts": ["main"],
  "limits": {"cpu_ms": 1000, "clock_ms": 2000, "memory_kb": 65536, "output_kb": 1024, "proc": 16}
}'
```
