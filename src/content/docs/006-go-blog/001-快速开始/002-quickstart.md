---
title: "本地启动"
description: "go-blog 本地依赖与 make 启动"
---

# 本地启动

## 环境依赖

需要 Go、Node（pnpm）、MySQL、Redis。按需准备七牛 Kodo（或改存储引擎）。

## 安装与启动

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

也可拆开跑：`make api` / `make blog` / `make admin` / `make resume`。
