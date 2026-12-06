---
title: "目录结构"
description: "ACOJ monorepo 布局"
---

# 目录结构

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

新增接口：改 `.api` → goctl → logic。主配置：`service/system/api/etc/system.yaml`。
