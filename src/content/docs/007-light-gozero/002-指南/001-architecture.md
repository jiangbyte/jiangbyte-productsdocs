---
title: "目录与扩展"
description: "light-gozero 仓库结构与扩服务方式"
---

# 目录与扩展

```text
.
├── common/              跨服务公共能力
├── deploy/sql/          初始化库表（含种子账号）
├── web/
│   ├── admin/           管理端
│   ├── portal/          门户端（公开站点 + 个人中心）
│   └── shared/          前端共享工具（http、auth-token、sm2 等）
└── service/
    ├── system/          账号、权限、字典、配置、审计
    ├── portal/          门户后端（注册、登录、资料、改密）
    └── demoservice/     扩服务时的最小样例
```

扩业务服务时可参考 `demoservice`：复制目录 → 改 `.api` → goctl → 实现 logic，并复用 `common/` 与 `web/shared`。
