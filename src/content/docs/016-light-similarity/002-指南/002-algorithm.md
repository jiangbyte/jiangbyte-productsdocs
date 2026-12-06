---
title: "算法与扩展"
description: "相似度算法与语言扩展要点"
---

# 算法与语言扩展

## 算法要点

- 结构 token 化后做 GST + Karp–Rabin 精比
- 大批量场景用部分倒排剪枝；可选 LSH
- 两级并发：提交级 Tokenize 池 + GST worker 池；候选对可截断 `MaxCandidatePairs`

评测报告、论文引用与准确率数据见仓库 README「算法与论文 / 评测报告」。

## 语言扩展

内置 Java / Python / Go / C / C++。新增语言大致步骤：

1. 准备 / 生成 ANTLR grammar
2. 实现 `Frontend` 并注册
3. 用 `./grammars/generate.sh` 生成（需网络与 JDK）

详见仓库 README「语言扩展」。
