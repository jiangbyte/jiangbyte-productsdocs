---
title: "常用命令"
description: "make 目标：运行、生成、冒烟与前端"
---

# 常用命令

仓库根目录执行 `make help` 可查看完整列表。常用目标：

| 目标 | 说明 |
| --- | --- |
| `make tidy` | go mod tidy |
| `make build` | 编译 system / demoservice / portal / common |
| `make test` | 跑全仓 go test |
| `make init-sql` | 导入自增主键初始化 SQL（默认 docker 容器名 `mysql`；务必 utf8mb4） |
| `make init-submodule` | 初始化 `.cursorrules` submodule |
| `make run-system` | 启动 system（`:8888`） |
| `make run-portal` | 启动 portal（`:8890`） |
| `make run-demo` | 启动 demoservice（默认 s3 存储） |
| `make run-demo-local` | 启动 demoservice（local 存储） |
| `make gen-system-api` | goctl 重新生成 system API（需本机 goctl） |
| `make gen-portal-api` | goctl 重新生成 portal API |
| `make gen-demo-api` | goctl 重新生成 demoservice API |
| `make web-install` / `web-dev` / `web-build` | 管理端前端（`:8081`） |
| `make portal-web-install` / `portal-web-dev` | 门户前端（`:8082`） |
| `make smoke-system` | system HTTP 冒烟（需已启动 + MySQL/Redis） |
| `make smoke-system-sec` | system 安全用例 |
| `make e2e-admin-full` | 管理端接口全量 E2E（可选 `E2E_SECTION=file`） |
| `make e2e-portal-full` | 门户接口全量 E2E |

## 开发约定

新增接口：改 `.api` → `make gen-*-api` → 在 logic 写业务。约定见 [`.cursorrules`](https://github.com/jiangfolio/light-gozero/tree/main/.cursorrules)。

主配置：

- [`service/system/api/etc/system.yaml`](https://github.com/jiangfolio/light-gozero/blob/main/service/system/api/etc/system.yaml)
- portal / demoservice 各自 `etc/*.yaml`

CI：推送 / PR 自动扫描与测试，见 [`.github/workflows/ci.yml`](https://github.com/jiangfolio/light-gozero/blob/main/.github/workflows/ci.yml)。
