---
title: "项目简介"
description: "ACOJ 轻量在线评测（Online Judge）"
---

# ACOJ

轻量在线评测（Online Judge）：题库管理 · 在线提交 · 沙箱判题 · 竞赛赛制 · 公告答疑 · 评测复盘。管理端运营题目、测例与竞赛；门户端面向选手刷题与参赛。

- 仓库：<https://github.com/jiangbyte/acoj>
- 协议：Apache-2.0
- 默认分支：`main`（Go / go-zero）。历史 Java 线见 [`java-version`](https://github.com/jiangbyte/acoj/tree/java-version) 分支（legacy）

## 界面预览

<div align="center">

**登录页**

![](./assets/login.png)

</div>

| 首页 | 用户管理 |
|:---:|:---:|
| ![](./assets/home.png) | ![](./assets/user.png) |

| 角色管理 | 操作日志 |
|:---:|:---:|
| ![](./assets/role.png) | ![](./assets/oper-log.png) |

**门户端**

| 门户首页 | 个人中心 |
|:---:|:---:|
| ![](./assets/portal-home.png) | ![](./assets/portal-profile.png) |

## 能力概览

### 题库与提交

- **题库**：分类 / 标签 / 难度筛选；Markdown / HTML 题面；样例与测例管理；支持 FPS / Hydro 等导入
- **提交与评测**：多语言提交（C / C++ / Go）；多测点计时计内存；Pending → AC / WA / TLE / MLE / RE / CE / SE
- **评测状态**：按题目、语言、结果筛选；查看源码与测点摘要；管理端可重测

### 竞赛

- **赛制**：ACM / OI / IOI / 作业；公开或私有可见
- **报名**：公开报名 / 密码报名 / 邀请；组题、封榜、ACM 罚时
- **榜单**：常规赛制榜（ACM `+/用时` 与首杀底色；OI/IOI/作业分值格）；赛后 ACM **滚榜**（封榜快照 → 按 AC 时间线揭晓）
- **沟通**：管理员发布竞赛公告（Markdown）；已报名选手提问，管理端回复，可勾选公开答疑

### 判题与查重

- **沙箱**：对接 [light-sandbox](https://github.com/jiangfolio/light-sandbox)，测例落盘 `TestCaseRoot`，输出共享 `OutputRoot`
- **相似度**：可选对接 [light-similarity](https://github.com/jiangfolio/light-similarity)（管理端可触发查重）

### 账号与运维

- **账号**：门户 `biz_user` 自助注册；管理端 RBAC、组织、会话与审计
- **运维**：字典 / 动态配置 / 通知公告；登录与操作日志；公开接口限流

## 技术选型

- 后端：Go 1.27 · [go-zero](https://github.com/zeromicro/go-zero) · GORM / MySQL · Redis · BIGINT 自增主键
- 前端：Vue 3 · TypeScript · Vite · Pinia · [antdv-next](https://antdv-next.com/)（管理端 + 门户端，pnpm workspace）
- 约定：`.api` → goctl → logic（参考 [ai-context](https://github.com/zeromicro/ai-context)）

```text
.
├── common/              跨服务公共能力（含 oj / sandbox / 竞赛计分）
├── deploy/sql/          初始化库表、OJ/竞赛补丁、演示数据
├── web/
│   ├── admin/           管理端（题目 / 测例 / 竞赛 / 提交 / 系统管理）
│   ├── portal/          门户端（题库 / 竞赛 / 评测 / 个人中心）
│   └── shared/          共享组件（CodeEditor、Markdown、语言选项等）
└── service/
    ├── system/          运营侧（账号权限、题库测例、竞赛管理）
    └── portal/          用户侧（注册登录、题库、竞赛、提交、内置判题 worker）
```
