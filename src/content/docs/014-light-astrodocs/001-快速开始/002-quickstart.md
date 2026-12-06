---
title: "快速开始"
description: "用作模板与本地体验"
---

## 用作 Astro 模板

```bash
npm create astro@latest -- --template jiangfolio/light-astrodocs
# 或
pnpm create astro@latest -- --template jiangfolio/light-astrodocs
```

也可在 GitHub 仓库页点击 **Use this template**。说明见文档：[用作 Astro 模板](https://jiangfolio.github.io/light-astrodocs/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/template/)。

## 本地体验

本机需要 Node.js 与 [pnpm](https://pnpm.io/)。

```bash
git clone git@github.com:jiangfolio/light-astrodocs.git
cd light-astrodocs
pnpm install
pnpm dev
```

因配置了 Pages 的 `base`，请打开：

http://127.0.0.1:4321/light-astrodocs/

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 本地开发 |
| `pnpm build` | 静态构建（含 Pagefind 索引） |
| `pnpm preview` | 预览构建产物 |

- 本站文档：`/light-astrodocs/docs/light-astrodocs-wen-dang/kuai-su-kai-shi/intro/`
- Demo 产品（可删）：`/light-astrodocs/docs/demo-wen-dang/kuai-su-kai-shi/intro/`
- 部署说明：文档「[部署到 GitHub Pages](https://jiangfolio.github.io/light-astrodocs/docs/light-astrodocs-wen-dang/wen-dang-zhan/deploy/)」

磁盘目录可用中文，并用 `NNN-名称` 排序；构建后去掉序号并转拼音 URL。站点配置见 [`src/data/site.ts`](https://github.com/jiangfolio/light-astrodocs/blob/main/src/data/site.ts)；部署见 [`.github/workflows/deploy.yml`](https://github.com/jiangfolio/light-astrodocs/blob/main/.github/workflows/deploy.yml)。

自定义域名时：改 `site`、去掉 `base`，并按文档更新链接前缀。
