---
title: "扩展业务服务"
description: "demoservice 样例与扩服务路径"
---

# 扩展业务服务

脚手架默认三块：

| 模块 | 职责 |
| --- | --- |
| `service/system` | 账号、权限、字典、配置、审计（管理端底座） |
| `service/portal` | 门户注册 / 登录 / 资料 / 改密（独立 `biz_user`） |
| `service/demoservice` | 扩服务时的最小样例（文件上传等） |

公共能力在 `common/`；前端共享工具在 `web/shared`（http、auth-token、sm2 等）。

## 建议步骤

1. 复制 `demoservice` 为新服务目录，改模块名与端口。
2. 在 `desc/*.api` 定义 HTTP 契约，执行对应 `make gen-*-api`。
3. 在 `logic` 写业务；需要鉴权时复用 system 会话约定。
4. 管理端在 `web/admin` 增加菜单资源（资源树驱动），门户侧按需接 `web/portal`。
5. 跑 `make smoke-*` / `e2e-*` 冒烟后再合入。

生产环境不要把 `demoservice` 直接公网暴露；它不在等保测评边界内。
