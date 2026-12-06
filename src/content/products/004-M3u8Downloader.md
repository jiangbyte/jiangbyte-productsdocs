---
title: "M3U8 Downloader"
description: "跨平台 m3u8 多线程下载器：AES-128、自定义请求、断点续传、边下边播，ffmpeg remux 为 MP4。"
cover: /images/covers/m3u8downloader.png
badge: "组织"
order: 3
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
    value: M3u8Downloader
    href: https://github.com/jiangfolio/M3u8Downloader
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangfolio/M3u8Downloader
    variant: primary
    external: true
---

## 概述

跨平台桌面端 m3u8 多线程下载器：解析 master / media playlist（master 可选清晰度），支持未加密与 AES-128（`#EXT-X-KEY`）分片下载与解密。

可配置 Headers、Cookie、Referer、HTTP(S) 代理、并发数与输出路径。多任务队列支持暂停 / 继续 / 取消 / 删除与按已下分片断点续传；任务详情可对单分片开始 / 停止 / 重试。

边下边播：本地 HLS 服务播放已连续下载的分片；完成后用 ffmpeg 将 TS remux 为 MP4（`-c copy`），可选清理临时分片。

技术栈：Tauri 2 · Rust（Tokio / reqwest）· React 19 · Ant Design · ffmpeg。跨 Windows / macOS / Linux。

- 仓库：<https://github.com/jiangfolio/M3u8Downloader>
