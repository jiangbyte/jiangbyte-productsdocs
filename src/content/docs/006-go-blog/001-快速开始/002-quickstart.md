---
title: "快速开始"
description: "环境依赖与本地四端启动"
---

# 环境依赖

| 依赖 | 说明 |
|------|------|
| Go 1.22+ | 后端 |
| Node 20+ / pnpm | 前端 monorepo |
| Docker | 本机 MySQL、Redis（本仓库**不**自起这两个容器） |
| 七牛（可选） | 对象存储；也可改回 MinIO（见 `.env.example`） |
| Chromium（可选） | 简历 PDF；Docker API 镜像已内置 |

默认约定本机已有：

| 容器 | 端口 | 示例凭证 |
|------|------|----------|
| `mysql` | 3306 | root / `infra123!`，库 `go_blog` |
| `redis` | 6379 | 密码 `infra123!` |

# 快速开始

```bash
git clone git@github.com:jiangfolio/go-blog.git
cd go-blog

make env          # 复制 .env.example → .env
# 按需编辑 .env：MySQL / Redis / 七牛 STORAGE_QINIU_* 等

make install      # go mod download + pnpm install
make sql          # 建库建表 + seed
make dev          # api + blog + admin + resume
```

默认管理员：**`admin` / `admin123`**（上线后请立刻修改）。

| 端 | 地址 |
|----|------|
| Blog | http://127.0.0.1:5173 |
| Admin | http://127.0.0.1:5174 |
| Resume | http://127.0.0.1:5175 |
| API | http://127.0.0.1:8000/health |

也可：`make api` / `make blog` / `make admin` / `make resume`。
