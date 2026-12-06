---
title: "测例与沙箱"
description: "ACOJ 与 light-sandbox 的测例约定"
---

# 测例与沙箱约定

- 对象存储源：`oj/testdata/{problem_id}/{case_key}.in|.out`
- 运行副本：`TestCaseRoot/p/{problem_id}/`（`*.in` + `info.json`；`*.out` 供 portal 比对，沙箱忽略）
- 判题请求传 `test_case_dir: "p/{id}"`；多测结果读共享 `OutputRoot/{output_dir}/cases.jsonl` + `*.stdout`
- 单机默认共享 `./data/acoj/cases` 与 `./data/acoj/outputs`（system/portal yaml 与 `make run-sandbox` 一致）

沙箱实现细节见本站 [light-sandbox](/docs/light-sandbox/快速开始/intro) 文档。
