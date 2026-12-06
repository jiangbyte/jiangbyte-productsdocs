---
title: 配置说明
description: Demo 产品的示例配置项
order: 10
---

## 配置文件

Demo 假设使用 `demo.config.ts`：

```ts
export default {
  name: 'demo',
  env: 'development',
  features: {
    search: true,
    analytics: false,
  },
};
```

## 常用字段

| 字段 | 说明 |
|------|------|
| `name` | 产品标识 |
| `env` | 运行环境 |
| `features.search` | 是否开启搜索 |

## 注意

本页内容为演示数据，部署正式站点前可删除整个 `src/content/docs/demo文档/` 目录。
