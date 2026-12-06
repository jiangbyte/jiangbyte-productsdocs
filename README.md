# jiangbyte-productsdocs

狐栈产品文档站：[products.jiangbyte.cn](https://products.jiangbyte.cn)

基于 [light-astrodocs](https://github.com/jiangfolio/light-astrodocs) 模板，汇集 `jiangbyte` / `jiangfolio` 开源与个人产品介绍。

## 环境

- Node.js（建议 ≥ 22）
- pnpm 10.28.2（`packageManager` 字段，可用 corepack）

## 开发

```bash
pnpm install
pnpm dev           # http://localhost:4321
# 或
make install
make dev
```

## 构建与部署

静态构建后 rsync 到 Nginx 网关 `sites/products`（默认 SSH Host `jiangbyte`）：

```bash
pnpm run deploy    # 构建并 rsync → /opt/nginx-gateway/sites/products；勿用 pnpm deploy
# 或
make deploy        # 等价于 pnpm run deploy
make deploy-g      # 先 git add/commit/push，再部署
```

环境变量可覆盖（与博客 / 简历站相同约定）：

```bash
DEPLOY_SSH_HOST=myserver DEPLOY_REMOTE_DIR=/opt/nginx-gateway/sites/products pnpm run deploy
```

> **注意**：请使用 `pnpm run deploy` 或 `make deploy`。裸命令 `pnpm deploy` 是 pnpm 自带的包发布命令，行为不同，不要用。

## 内容

- `src/content/products/` — 产品矩阵卡片
- `src/content/docs/` — 各产品 Markdown 文档（一级目录与产品卡同名）
- `src/content/home/` — 首页
- `src/data/site.ts` — 站点品牌 / 导航 / 备案
- `scripts/deploy.sh` — 构建 + rsync
- `Makefile` — `dev` / `build` / `deploy` / `deploy-g`

## License

MIT
