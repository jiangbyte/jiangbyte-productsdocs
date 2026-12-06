---
title: "Docker 部署"
description: "go-blog Compose + Caddy 部署"
---

# Docker 部署

编排在 **`deploy/`**，网关 **Caddy**：未设 `SITE_DOMAIN` 仅 HTTP；生产设域名可自动 HTTPS。

```bash
cd deploy
cp .env.example .env    # 填 MySQL / Redis / 七牛等
docker compose up -d --build
# 或仓库根：make docker-up
```

本地入口：`http://127.0.0.1:8088/` · `/admin/` · `/api/health`。

生产 DNS、图床回源、简历子域、镜像推送见仓库 [`deploy/README.md`](https://github.com/jiangfolio/go-blog/blob/main/deploy/README.md)。
