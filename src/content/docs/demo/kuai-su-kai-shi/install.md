---
title: 安装与预览
description: 示例产品的假想安装步骤
order: 2
---

## 安装

以下为 demo 占位步骤，仅用于展示文档样式：

```bash
pnpm add @acme/demo-sdk
```

## 最小示例

```ts
import { createDemo } from '@acme/demo-sdk';

const app = createDemo({ name: 'hello' });
app.start();
```

## 下一步

继续阅读 [配置说明](/docs/demo/shi-li-zhi-nan/config)。
