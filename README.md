# jiangbyte-productsdocs

狐栈产品文档站：[products.jiangbyte.cn](https://products.jiangbyte.cn)

基于 [light-astrodocs](https://github.com/jiangfolio/light-astrodocs) 模板，汇集 `jiangbyte` / `jiangfolio` 开源与个人产品介绍。

## 开发

```bash
pnpm install
pnpm dev
```

## 构建与部署

静态构建后 rsync 到 Nginx 网关 `sites/products`：

```bash
pnpm run deploy
```

## 内容

- `src/content/products/` — 产品矩阵卡片
- `src/content/docs/` — 各产品 Markdown 文档（一级目录与产品卡同名）
- `src/content/home/` — 首页
- `src/data/site.ts` — 站点品牌 / 导航 / 备案

## License

MIT
