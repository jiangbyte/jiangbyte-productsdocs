---
title: "本地体验"
description: "ACOJ 管理端、门户与沙箱启动"
---

# 本地体验

需要 Go、MySQL、Redis、Node（pnpm）。演示库名 `acoj_gozero`。

```bash
git clone git@github.com:jiangbyte/acoj.git
cd acoj
git submodule update --init --recursive

# 运营管理端
make init-sql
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
  题库 `/problems`、竞赛 `/contests`、评测 `/status`

仓库内密钥仅供本地演示。更多命令见 `make help`。
