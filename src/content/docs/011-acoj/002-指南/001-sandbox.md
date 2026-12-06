---
title: "测例与沙箱"
description: "测例落盘与 light-sandbox 约定"
---

# 测例与沙箱约定

判题沙箱对接 [light-sandbox](https://github.com/jiangfolio/light-sandbox)。system / portal / 沙箱容器需共享同一测例与输出目录。

## 目录约定

| 路径概念 | 说明 |
| --- | --- |
| 对象存储源 | `oj/testdata/{problem_id}/{case_key}.in|.out` |
| 运行副本 | `TestCaseRoot/p/{problem_id}/`（`*.in` + `info.json`；`*.out` 供 portal 比对，沙箱忽略） |
| 判题请求 | `test_case_dir: "p/{id}"` |
| 多测结果 | `OutputRoot/{output_dir}/cases.jsonl` + `*.stdout` |

单机默认共享 `./data/acoj/cases` 与 `./data/acoj/outputs`（system / portal yaml 与 `make run-sandbox` 一致）。

## 本地拉起沙箱

```bash
make sandbox-image
make run-sandbox       # :18888，挂载 ./data/acoj/cases|outputs
make stop-sandbox
```

portal 配置示例（与沙箱鉴权对齐）：

```yaml
Oj:
  TestCaseRoot: ./data/acoj/cases
  OutputRoot: ./data/acoj/outputs
  PollIntervalMs: 1500

Sandbox:
  BaseURL: http://127.0.0.1:18888
  AccessKey: demo
  Secret: change-me
  AuthEnabled: true
  TimeoutMs: 120000
```

沙箱镜像默认 `Auth.Enabled=true`，密钥需与 `etc/sandbox.yaml` 的 `Auth.AccessKeys` 一致。

## 相似度（可选）

```bash
make similarity-image
make run-similarity    # HTTP 建议 :8892（避免与 portal :8890 冲突）
make stop-similarity
```

system 侧 `Oj.Similarity.BaseURL` 指向 similarity 服务；结果目录 `ResultRoot` 自行规划。
