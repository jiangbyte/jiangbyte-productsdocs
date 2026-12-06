---
title: "部署与命令"
description: "Docker 部署与常用 make 命令"
---

## Docker 部署

编排在 **`deploy/`**，网关 **Caddy**：未设 `SITE_DOMAIN` 仅 HTTP；生产设域名可自动 HTTPS。

```bash
cd deploy
cp .env.example .env    # 填 MySQL / Redis / 七牛等
docker compose up -d --build
# 或仓库根：make docker-up
```

本地入口：`http://127.0.0.1:8088/` · `/admin/` · `/api/health`。

生产 DNS、图床回源、简历子域、镜像推送见 **[deploy/README.md](https://github.com/jiangfolio/go-blog/blob/main/deploy/README.md)**。

## 常用命令

| 命令 | 说明 |
|------|------|
| `make env` | 生成 `.env` |
| `make install` | 安装前后端依赖 |
| `make sql` | 执行 `docs/sql/*.sql` + Markdown 种子正文 |
| `make sql-list` / `make sql-one F=…` | 列出 / 执行单个 SQL |
| `make dev` | 本地四端 |
| `make build` | 构建 API 与前端 |
| `make jb-md` | 构建 Markdown 上传 CLI → `bin/jb-md` |
| `make docker-up` / `down` / `logs` | Compose |
| `make docker-push IMAGE_VERSION=1.0.0` | 推送镜像（需配置 registry） |

`jb-md` 详见 [`cmd/jb-md/README.md`](https://github.com/jiangfolio/go-blog/blob/main/cmd/jb-md/README.md)。
