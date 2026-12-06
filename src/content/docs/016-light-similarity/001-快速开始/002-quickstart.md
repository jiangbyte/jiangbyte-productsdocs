---
title: "快速开始"
description: "light-similarity 构建运行与健康检查"
---

# 快速开始

## 环境要求

| 项 | 说明 |
| --- | --- |
| Go | 1.27+ |
| JDK | 11+（仅重新生成 ANTLR 解析器时需要） |

```bash
make tidy
make build
make build-cli
make run
# 等价：./bin/light-similarity -f etc/similarity.yaml
```

| 服务 | 默认地址 |
| --- | --- |
| HTTP | `http://127.0.0.1:8890` |
| gRPC | `127.0.0.1:8891` |
| Prometheus（HTTP） | `http://127.0.0.1:9093/metrics` |
| Prometheus（gRPC） | `http://127.0.0.1:9094/metrics` |

```bash
curl -s localhost:8890/api/v1/health
```
