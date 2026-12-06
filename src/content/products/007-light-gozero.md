---
title: "light-gozero"
description: "基于 go-zero 的国密友好全栈脚手架：组织权限、登录审计、门户端与可扩展业务服务。"
cover: /images/covers/light-gozero.png
badge: "组织"
order: 6
status: "开源"
audience: "开发者"
price: "免费"
pricing: "开源免费"
license: "Apache-2.0"
meta:
  - label: Owner
    value: jiangfolio
    href: https://github.com/jiangfolio
    external: true
  - label: 仓库
    value: light-gozero
    href: https://github.com/jiangfolio/light-gozero
    external: true
actions:
  - label: 阅读文档
    href: /docs/light-gozero/快速开始/intro
    variant: primary
  - label: GitHub
    href: https://github.com/jiangfolio/light-gozero
    variant: secondary
    external: true
---

## 概述

基于 go-zero 的国密友好全栈脚手架：账密 / 邮箱验证码登录、忘记密码、失败锁定、密码策略与会话控制；敏感字段 SM2 密文传输，存储 bcrypt，Redis 不透明 Token。

组织与权限走资源树（目录 / 菜单 / 按钮）+ RBAC + 数据范围；系统管理覆盖组织、用户、角色、字典、动态配置、通知公告与审计（登录 / 操作日志、脱敏、CSV）。门户端独立 `biz_user`：公开站点 + 自助注册 + 个人中心。

扩展形态：`system` 底座 + `portal` 门户 + `demoservice` 样例；公共能力在 `common/`。约定：`.api` → goctl → logic。应用侧对齐等保三级基线（测评边界为 system + portal）。

- 文档：[快速开始](/docs/light-gozero/快速开始/intro)
- 仓库：<https://github.com/jiangfolio/light-gozero>
