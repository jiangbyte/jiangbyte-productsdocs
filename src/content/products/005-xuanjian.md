---
title: "玄鉴"
description: "AI 桌面运维工作台：主机、终端、SFTP、脚本笔记，内置 LangGraph Agent 可观测执行。"
cover: /images/covers/xuanjian.png
badge: "组织"
order: 4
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
    value: xuanjian
    href: https://github.com/jiangfolio/xuanjian
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangfolio/xuanjian
    variant: primary
    external: true
---

## 概述

面向运维与现场排查的 AI 桌面运维工作台：主机清单、本地 / SSH / WSL 终端、SFTP、脚本与笔记、会话录制回放、本机网络工具与终端侧栏 Docker。

内置 **玄鉴 Agent**（LangGraph 本地编排）：终端上下分屏，下方 Agent 下栏多标签实时可见命令输出；右侧对话支持 ReAct 轨迹、工具确认与 SubAgent 派发，按步骤完成排查与运维任务。

数据本地 SQLite 持久化。技术栈：Tauri 2 · React · Rust · LangGraph。跨 Windows / macOS / Linux。

- 仓库：<https://github.com/jiangfolio/xuanjian>
