---
title: "目录结构"
description: "go-blog 仓库目录"
---

# 目录结构

```text
cmd/server/          API 入口
cmd/jb-md/           Markdown 上传 CLI
internal/            config / auth / blog / resume / file / storage …
docs/sql/            MySQL schema + seed
docs/seed/           Markdown 厨房水槽正文等种子资源
docs/screenshots/    README 截图
deploy/              Docker Compose、Caddy、镜像构建
web/apps/blog/       前台（:5173）
web/apps/admin/      管理端（:5174）
web/apps/resume/     简历站（:5175）
web/packages/        shared / markdown
```
