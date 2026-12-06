---
title: Markdown 测试
description: 验证基础语法、Typora 图片路径、Mermaid 与 KaTeX
order: 2
---

本文用于验收 light-astrodocs 的 Markdown 渲染。搜索探针词：**LightMarkdownProbe**。

## 基础语法

这是一段普通段落，包含 **加粗**、*斜体* 与 [站内链接](/docs/light-astrodocs/kuai-su-kai-shi/intro)。

### 列表

- 无序一项
- 无序二项

1. 有序一项
2. 有序二项

### 代码

行内代码：`const light = true`

```ts
export function greet(name: string) {
  return `Hello, ${name}`;
}
```

> 这是引用块，用于测试 blockquote 样式。

### 表格

| 能力 | 状态 |
|------|------|
| Markdown | OK |
| 图片路径 | OK |
| Mermaid | OK |
| KaTeX | OK |

## 图片路径（Typora 常见写法）

### 同目录

![同目录 sample](./sample.svg)

### 相对子目录

![子目录 demo](./images/demo.svg)

无 `./` 前缀写法：

![子目录 demo 无点](images/demo.svg)

### Typora `.assets` 资源夹

![assets paste](./md-test.assets/paste.svg)

### 上级共享资源

![shared asset](../../_assets/shared.svg)

### public 静态路径

![public logo](/images/logo.png)

## 流程图（Mermaid）

```mermaid
flowchart TD
  A[编辑 MD] --> B[Content Collections]
  B --> C[页面渲染]
  C --> D[Pagefind 索引]
```

```mermaid
sequenceDiagram
  participant Author
  participant Astro
  participant Browser
  Author->>Astro: 保存 Markdown
  Astro->>Browser: 构建 / 开发服务
  Browser->>Author: 预览页面
```

## 公式（KaTeX）

行内公式：$E = mc^2$

块级公式：

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$
