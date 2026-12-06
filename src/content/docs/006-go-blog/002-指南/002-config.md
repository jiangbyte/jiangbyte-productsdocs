---
title: "配置说明"
description: "环境变量配置"
---

# 配置说明

根目录 [`.env.example`](https://github.com/jiangfolio/go-blog/blob/main/.env.example) → 复制为 `.env`（`make env`）。常用项：

| 变量 | 作用 |
|------|------|
| `MYSQL_*` / `REDIS_*` | 数据库与缓存 |
| `PUBLIC_SITE_URL` | 对外站点根（sitemap 等） |
| `CORS_ALLOWED_ORIGINS` | 允许的前端 Origin（逗号分隔） |
| `DEFAULT_FILE_ENGINE` | 默认 `QINIU`；需填 `STORAGE_QINIU_*` |
| `STORAGE_QINIU_BASE_URL` | CDN / 图床访问前缀 |
| `INDEXNOW_KEY` | 空则关闭；非空需在 `web/apps/blog/public/{key}.txt` 放验证文件 |
| `AUTH_RSA_KEY_PATH` | RSA 私钥；可落到 `data/`（已 gitignore） |
| `TOKEN_COOKIE_SECURE` | `true` / `false` / `auto` |

Docker 环境另见 [`deploy/.env.example`](https://github.com/jiangfolio/go-blog/blob/main/deploy/.env.example)。
