---
title: "imgkit"
description: "即时图像处理 · 不存储 · 处理完即丢。FastAPI + Vue3 单进程：Favicon / 压缩 / 缩放 / 码生成与扫描。"
cover: /images/covers/imgkit.png
badge: "组织"
order: 1
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
license: "MIT"
meta:
  - label: Owner
    value: jiangfolio
    href: https://github.com/jiangfolio
    external: true
  - label: 仓库
    value: imgkit
    href: https://github.com/jiangfolio/imgkit
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangfolio/imgkit
    variant: primary
    external: true
---

## 概述

本地或内网随手起一个图像小工具：上传即处理、结果先预览再下载，全程内存、不写磁盘、不需要账号。

**基础处理**：Favicon 包（ICO + 多尺寸 PNG + apple-touch-icon + `site.webmanifest` → ZIP）；压缩（可调质量 / 格式 / 最长边，默认剥 EXIF）；缩放（`contain` / `cover` / `stretch`）；格式转换（WebP / JPEG / PNG）。

**图像组合**：多图水平 / 垂直拼接；九宫格导出 ZIP；中位切分取主色（HEX / RGB / 占比）。

**码生成与扫描**：二维码 / 条形码生成；浏览器本地扫码（ZXing，支持上传或摄像头）。

技术栈：Python · FastAPI · Uvicorn · Pillow · Vue 3 · Ant Design Vue。单进程 `make run` 构建前端并由 Uvicorn 一并托管。

- 仓库：<https://github.com/jiangfolio/imgkit>
