---
title: "常用命令"
description: "make 目标：运行、生成、沙箱与前端"
---

# 常用命令

| 目标 | 说明 |
| --- | --- |
| `make tidy` / `build` / `test` | 依赖整理、编译、测试 |
| `make init-sql` | 导入初始化 SQL（默认 docker 容器 `mysql`，utf8mb4） |
| `make init-submodule` | 初始化 `.cursorrules` submodule |
| `make run-system` | system `:8888`（运营管理端） |
| `make run-portal` | portal `:8890`（用户侧 + 判题 worker） |
| `make sandbox-image` / `run-sandbox` / `stop-sandbox` | 本地 light-sandbox（`:18888`） |
| `make similarity-image` / `run-similarity` / `stop-similarity` | 本地 light-similarity |
| `make gen-system-api` / `gen-portal-api` | goctl 重新生成 API |
| `make web-install` / `web-dev` / `web-build` | 管理端前端（`:8081`；`/api/system`→`:8888`） |
| `make portal-web-install` / `portal-web-dev` | 门户前端（`:8082`；`/api/portal`→`:8890`） |
| `make smoke-system` / `smoke-system-sec` | system 冒烟 / 安全用例 |
| `make e2e-admin-full` / `e2e-portal-full` | 管理端 / 门户全量 E2E |

## 端口一览

| 服务 | 默认端口 |
| --- | --- |
| system | `8888`（Prometheus `9101`） |
| portal | `8890`（Prometheus `9102`） |
| 管理端 Vite | `8081` |
| 门户 Vite | `8082` |
| light-sandbox | `18888`（本仓库 make 约定） |
| light-similarity | 建议 `8892`（避免与 portal 冲突） |

## 开发约定

新增接口：改 `.api` → goctl 生成 → 在 logic 写业务。约定见 [`.cursorrules`](https://github.com/jiangbyte/acoj/tree/main/.cursorrules)。

主配置：

- [`service/system/api/etc/system.yaml`](https://github.com/jiangbyte/acoj/blob/main/service/system/api/etc/system.yaml)
- [`service/portal/api/etc/portal.yaml`](https://github.com/jiangbyte/acoj/blob/main/service/portal/api/etc/portal.yaml)
