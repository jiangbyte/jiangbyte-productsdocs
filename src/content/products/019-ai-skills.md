---
title: "ai-skills"
description: "个人 AI Agent skills / rules 配置仓：Cursor · Claude · Codex，路径与本机配置同构。"
cover: /images/covers/ai-skills.png
badge: "个人"
order: 12
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
meta:
  - label: Owner
    value: jiangbyte
    href: https://github.com/jiangbyte
    external: true
  - label: 仓库
    value: ai-skills
    href: https://github.com/jiangbyte/ai-skills
    external: true
actions:
  - label: GitHub
    href: https://github.com/jiangbyte/ai-skills
    variant: primary
    external: true
---

## 概述

个人 AI Agent 的 skills / rules 配置仓库：按工具分目录存放，路径与本机配置同构，方便在多个项目间复用与同步。

| 目录 | 工具 | 说明 |
| --- | --- | --- |
| `.cursor/rules` | Cursor | 项目级 Rules（`.mdc`） |
| `.cursor/skills` | Cursor | Agent Skills（`*/SKILL.md`） |
| `.claude/` | Claude Code | skills / rules 预留 |
| `.codex/` | Codex | skills 预留 |

可复制 Rules 到目标项目，或 `ln -s` 挂接整棵 `.cursor` 配置。

- 仓库：<https://github.com/jiangbyte/ai-skills>
