---
title: "输入约定"
description: "目录/压缩包与提交模型"
---

# 请求与输入约定

三种入口（HTTP / gRPC / CLI）共用同一套「提交」模型与目录布局；协议只回**摘要**，明细一律落盘（见「结果外置」）。

### 目录 / 压缩包布局（`pkg/ingest`）

目录与 **zip / tar.gz** 规则相同。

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

- 提交 `id` = 顶层目录名（`alice` / `bob`）
- 文件 `path` 保留相对路径（如 `alice/Main.java`），会出现在结果 `a_files` / match 的 `a_file`

**扁平：无顶层子目录时，每个源文件 = 一份提交**

```text
a.java
b.java
```

- 提交 `id` = 文件名；适合两两小样例

其它：

- 扩展名：`.java` / `.py` / `.go` / `.c|.h` / `.cpp|.cc|.cxx|.hpp|.hh`；可再按请求 `language` 过滤
- 忽略 `__MACOSX`、`.DS_Store`、隐藏名；拒绝 Zip Slip（`..` / 绝对路径）
- 体积上限：`Compare.MaxSourceBytes` / `MaxArchiveBytes` / `MaxSubmissions` / `MaxFilesPerSubmission`

### HTTP

| 场景 | 方法 | 说明 |
| --- | --- | --- |
| 小批量（正文在 JSON） | `POST /api/v1/compare` | 同步；返回摘要 |
| JSON 异步 | `POST /api/v1/jobs` | `submissions` 与 compare 同形 |
| 压缩包 | `POST /api/v1/jobs/upload` | multipart：`file` + 比对参数字段 |
| 服务器本地目录 | `POST /api/v1/jobs` | `source_dir` 相对 `Compare.SubmissionRoot` |
| 查任务 | `GET /api/v1/jobs/:id` | 进度 + 摘要（无 pairs 正文） |
| 下明细 | `GET /api/v1/results/:run_id?file=…` | `pairs` / `manifest` / `parse_errors`；异步时 job id = run_id |

同步 compare 请求体：

```json
{
  "language": "java",
  "min_match": 8,
  "threshold": 0.3,
  "omit_matches": false,
  "submissions": [
    {"id": "a", "files": [{"path": "a.java", "content": "class A { ... }"}]},
    {"id": "b", "files": [{"path": "b.java", "content": "class B { ... }"}]}
  ]
}
```

响应 `data` 为摘要（`run_id` / `pair_count` / `max_similarity` / `pairs_file` / `manifest_file` 等），**不含** `pairs[]`。拉明细：

```bash
curl -s "localhost:8890/api/v1/results/<run_id>?file=pairs"
```

压缩包上传与 `source_dir`：

```bash
curl -s localhost:8890/api/v1/jobs/upload \
  -F file=@subs.zip -F language=java -F min_match=8 -F threshold=0.3 -F workers=4

# 需配置 Compare.SubmissionRoot
curl -s localhost:8890/api/v1/jobs -H 'Content-Type: application/json' -d '{
  "language": "go",
  "source_dir": "contest-a/p100",
  "threshold": 0.3,
  "workers": 8,
  "omit_matches": true
}'
```

### gRPC

与 HTTP 同语义（见 [`pb/similarity.proto`](https://github.com/jiangfolio/light-similarity/blob/main/pb/similarity.proto)）：

| RPC | 对应 |
| --- | --- |
| `Compare` | 同步比对 → 摘要 |
| `Submit` | 异步（`submissions` 或 `source_dir`） |
| `GetJob` | 任务进度 + 摘要 |
| `GetResult` | 流式下载明细（`file=pairs|manifest|parse_errors`） |

**无 upload RPC**；大二进制请用 HTTP `POST /api/v1/jobs/upload`。

### CLI

```bash
# 两文件精比：stdout 打印摘要；明细在 --output-dir/<run_id>/
./bin/light-similarity-cli compare a.java b.java --lang java --omit-matches=false

# 目录或压缩包（布局同上）；--dir 与 --archive 互斥
./bin/light-similarity-cli batch --dir ./subs --lang java --workers 8 --output-dir ./similarity-out
./bin/light-similarity-cli batch --archive ./subs.zip --lang java --threshold 0.4 --top-k 50
```

### 逐任务 Compare 参数

HTTP JSON / multipart / gRPC / CLI 均可覆盖；未传则用 `pkg/compare` 代码默认（如 `MinMatch=12`、`Threshold=0.3`）。

| 请求字段 | 覆盖规则 | 说明 |
| --- | --- | --- |
| `language` | 非空 | 语言提示 / 扩展过滤 |
| `min_match` / `threshold` / `top_k` | `>0` | GST / 阈值 / TopK |
| `workers` | `>0` | GST 并发（默认 `MaxConcurrent=8`） |
| `tokenize_workers` | `>0` | tokenize 并发；0 复用 workers |
| `ngram_size` / `max_candidate_pairs` / `max_matches` | `>0` | n-gram、候选截断、tiles 上限 |
| `enable_lsh` / `omit_matches` | 显式布尔 | 指针语义：缺省不覆盖；同步 compare 默认保留 matches |

仍仅 yaml：`MaxSourceBytes`、`MaxArchiveBytes`、`MaxSubmissions`、`MaxFilesPerSubmission`、`SubmissionRoot`、`OutputRoot`、`MaxInFlightJobs`、`TaskTTLSeconds` 等。

### 结果外置（统一 pairs_file）

同步 / 异步 / CLI **一律落盘**；协议与回调只回摘要，**不内联** `pairs[]`。

目录：`{OutputRoot}/{run_id}/`

| 文件 | 内容 |
| --- | --- |
| `manifest.json` | 参数快照；每份提交的文件列表（`path` / `bytes` / **`content` 源码正文**） |
| `pairs.jsonl` | 一行一对：`a`/`b` + **必填** `a_files`/`b_files` + `similarity` + `matches`（`a_file`/`b_file`、文件内 token 下标、源码起止行/列） |
| `parse_errors.jsonl` | 解析失败（有错才写） |

**前端展示建议**（业务系统解析）：

1. 拉 `manifest`：按提交 id 取文件 `content`，渲染完整源码
2. 拉 `pairs`：列表展示谁和谁、`similarity`
3. 点开一对：用 `matches[]` 的 `a_file`/`b_file` + `a_start_line`~`a_end_line`（及 B 侧）在两侧源码上高亮「哪里相似」

### 出站回调（异步 jobs）

任务进入 `done` / `failed` 且 yaml `Callbacks` 配置了有效目标时，向**全部**目标并行 `POST`（各目标独立密钥/重试）。签名算法与入站相同，密钥与 `Auth.AccessKeys` 分离。**请求不携带回调地址。**

推送体对齐 `GET /jobs/:id` 摘要：`job_id`、`status`、进度、`pair_count` / `pairs_file` / `manifest_file` 等（**无** pairs 数组）、`error`（failed 时）。Header：`Idempotency-Key`、`X-Similarity-Job-Id`、`X-Access-Key`、`X-Timestamp`、`X-Nonce`、`X-Sign`。
