---
title: "输入约定"
description: "提交目录布局与摄入方式"
---

# 请求与输入约定

三种入口（HTTP / gRPC / CLI）共用同一套「提交」模型；协议只回**摘要**，明细落盘。

## 目录 / 压缩包布局（`pkg/ingest`）

**推荐：顶层一目录 = 一份提交（多文件）**

```text
subs.zip 或 ./subs/
├── alice/
│   ├── Main.java
│   └── Util.java
├── bob/
│   └── Main.java
└── carol/
    └── Main.java
```

- 提交 `id` = 顶层目录名
- 文件 `path` 保留相对路径，会出现在结果 match 明细中

**扁平**：无顶层子目录时，每个源文件 = 一份提交。

HTTP 还可：`POST /jobs/upload`，或 JSON `source_dir`（需配置 `Compare.SubmissionRoot`）。CLI：`--dir` / `--archive`（互斥）。
