---
title: "项目简介"
description: "light-gozero 国密友好全栈脚手架"
---

# light-gozero

基于 go-zero 的国密友好全栈脚手架：组织与权限 · 登录与审计 · 国密传输 · 可扩展业务服务 · 门户端公开站点。

- 仓库：<https://github.com/jiangfolio/light-gozero>
- 协议：Apache-2.0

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

## 开箱能力

- 账号与登录：账密/邮箱验证码、忘记密码、验证码、失败锁定、密码策略、空闲超时、并发会话上限、会话踢出；传输国密密文，存储 bcrypt；Redis 不透明 Token
- 组织与权限：资源树（目录 / 菜单 / 按钮）、RBAC、数据范围
- 系统管理：组织、用户、角色、资源、字典、动态配置、通知公告
- 门户端：公开站点 + 自助注册 + 个人中心；独立 `biz_user` 体系
- 通知公告：管理端 CRUD；登录用户可读已发布列表与详情
- 审计：登录日志、操作日志、中文摘要、敏感字段脱敏、CSV 导出
- 运行时防护：公开接口限流（含门户注册）；请求体积 / 超时 / 熔断 / 卸载；批量上限
- 管理端：登录、工作台、个人中心；侧边 / 顶部布局；菜单与按钮权限跟资源树走
- 扩展：`system` 底座 + `portal` 门户 + `demoservice` 示例；公共能力在 `common/`；前端共享工具在 `web/shared`

## 技术选型

- 后端：Go 1.27 · [go-zero](https://github.com/zeromicro/go-zero) · GORM / MySQL · Redis · BIGINT 自增主键
- 前端：Vue 3 · TypeScript · Vite · Pinia · [antdv-next](https://antdv-next.com/)（管理端 + 门户端，pnpm workspace）
- 约定：[zeromicro/ai-context](https://github.com/zeromicro/ai-context)（`.api` → goctl → logic）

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
