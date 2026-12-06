---
title: "本地体验"
description: "本地启动管理端、门户与沙箱"
---

# 本地体验

本机需要 Go、MySQL、Redis，以及 Node（pnpm）。演示库名 `acoj_gozero`。

```bash
git clone git@github.com:jiangbyte/acoj.git
cd acoj
git submodule update --init --recursive

# 运营管理端
make init-sql          # 导入库表与种子数据（默认 docker 容器名 mysql）
make run-system        # system :8888
make web-dev           # 管理端 :8081

# 用户业务侧（portal 内含 OJ 判题 worker）
make run-portal        # portal :8890
make portal-web-dev    # 门户 :8082

# 判题沙箱
make sandbox-image
make run-sandbox       # :18888，挂载 ./data/acoj/cases|outputs
```

- 管理端 http://127.0.0.1:8081 ，演示账号 `superadmin` / `Admin@123456`  
  菜单「OJ」→ 题目管理 / 竞赛管理 / 提交记录
- 门户端 http://127.0.0.1:8082  
  题库 `/problems`、竞赛 `/contests`、评测 `/status`；游客可读公开内容，提交与提问需登录 / 报名

若库已存在，竞赛相关表可单独补丁：

```bash
# 示例（密码以本机为准）
docker exec -i mysql mysql -uroot -p'infra123!' --default-character-set=utf8mb4 acoj_gozero \
  < deploy/sql/patch_oj_contest_announce_qa.sql
```

仓库内密钥仅供本地演示。更多命令见 `make help`。

CI：推送 / PR 自动扫描与测试，见 [`.github/workflows/ci.yml`](https://github.com/jiangbyte/acoj/blob/main/.github/workflows/ci.yml)。

新增接口：改 `.api` → goctl 生成 → 在 logic 写业务。约定见 [`.cursorrules`](https://github.com/jiangbyte/acoj/tree/main/.cursorrules)。主配置：[`service/system/api/etc/system.yaml`](https://github.com/jiangbyte/acoj/blob/main/service/system/api/etc/system.yaml)。
