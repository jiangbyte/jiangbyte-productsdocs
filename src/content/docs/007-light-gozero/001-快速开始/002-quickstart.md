---
title: "本地体验"
description: "本地启动管理端与门户"
---

# 本地体验

本机需要 Go、MySQL、Redis，以及 Node（pnpm）。演示库名 `light_gozero`。

```bash
git clone git@github.com:jiangfolio/light-gozero.git
cd light-gozero
git submodule update --init --recursive

# 管理端
make init-sql          # 导入库表与种子数据（默认 docker 容器名 mysql）
make run-system        # 后端  :8888
make web-dev           # 管理端 :8081

# 门户端（另开终端）
make run-portal        # 门户后端 :8890
make portal-web-dev    # 门户前端 :8082
```

- 管理端 http://127.0.0.1:8081 ，演示账号 `superadmin` / `Admin@123456`
- 门户端 http://127.0.0.1:8082 ，游客可访问公开页，注册后进入个人中心

仓库内密钥仅供本地演示。更多命令见 `make help`。

CI：推送 / PR 自动扫描与测试，见 [`.github/workflows/ci.yml`](https://github.com/jiangfolio/light-gozero/blob/main/.github/workflows/ci.yml)。

新增接口：改 `.api` → goctl 生成 → 在 logic 写业务。约定见 [`.cursorrules`](https://github.com/jiangfolio/light-gozero/tree/main/.cursorrules)。主配置：[`service/system/api/etc/system.yaml`](https://github.com/jiangfolio/light-gozero/blob/main/service/system/api/etc/system.yaml)。
