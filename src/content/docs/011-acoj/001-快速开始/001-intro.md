---
title: "项目简介"
description: "ACOJ 在线评测平台概览"
---

# ACOJ

轻量在线评测（Online Judge）：题库管理、在线提交、沙箱判题、竞赛赛制、公告答疑与评测复盘。管理端运营题目与竞赛；门户端面向选手。

- 仓库：<https://github.com/jiangbyte/acoj>
- 协议：Apache-2.0
- 判题沙箱：对接 [light-sandbox](https://github.com/jiangfolio/light-sandbox)

## 界面预览

![工作区](../_assets/workspace.png)

![账号](../_assets/iam-account.png)

![资源](../_assets/iam-resource.png)

![系统配置](../_assets/sys-config.png)

![审计](../_assets/sys-audit.png)

![主题](../_assets/theme-config.png)

## 能力概览

- **题库**：分类 / 标签 / 难度；Markdown / HTML 题面；样例与测例；支持 FPS / Hydro 等导入
- **提交与评测**：多语言（C / C++ / Go）；多测点；Pending → AC / WA / TLE / MLE / RE / CE / SE
- **竞赛**：ACM / OI / IOI / 作业；公开或私有；报名方式多样；封榜与 ACM 滚榜
- **沟通**：竞赛公告、选手提问与公开答疑
- **沙箱**：测例落盘 `TestCaseRoot`，输出共享 `OutputRoot`
- **账号与运维**：门户自助注册；管理端 RBAC、审计、限流

## 技术选型

- 后端：Go 1.27 · go-zero · GORM / MySQL · Redis
- 前端：Vue 3 · TypeScript · Vite · Pinia · antdv-next
