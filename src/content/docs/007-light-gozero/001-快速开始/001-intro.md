---
title: "项目简介"
description: "light-gozero 国密友好全栈脚手架概览"
---

# light-gozero

基于 go-zero 的国密友好全栈脚手架：组织与权限、登录与审计、国密传输、可扩展业务服务，以及门户端公开站点。

- 仓库：<https://github.com/jiangfolio/light-gozero>
- 协议：Apache-2.0

## 界面预览

![登录页](../_assets/login.png)

![首页](../_assets/home.png)

![用户管理](../_assets/user.png)

![角色管理](../_assets/role.png)

![操作日志](../_assets/oper-log.png)

### 门户端

![门户首页](../_assets/portal-home.png)

![个人中心](../_assets/portal-profile.png)

## 开箱能力

- 账号与登录：账密/邮箱验证码、忘记密码、验证码、失败锁定、密码策略、空闲超时、并发会话上限、会话踢出；传输国密密文，存储 bcrypt；Redis 不透明 Token
- 组织与权限：资源树（目录 / 菜单 / 按钮）、RBAC、数据范围
- 系统管理：组织、用户、角色、资源、字典、动态配置、通知公告
- 门户端：公开站点 + 自助注册 + 个人中心；独立 `biz_user` 体系
- 审计：登录日志、操作日志、中文摘要、敏感字段脱敏、CSV 导出
- 运行时防护：公开接口限流；请求体积 / 超时 / 熔断 / 卸载；批量上限
- 扩展：`system` 底座 + `portal` 门户 + `demoservice` 示例

## 技术选型

- 后端：Go 1.27 · go-zero · GORM / MySQL · Redis
- 前端：Vue 3 · TypeScript · Vite · Pinia · antdv-next（管理端 + 门户端，pnpm workspace）
- 约定：`.api` → goctl → logic（参考 [ai-context](https://github.com/zeromicro/ai-context)）
