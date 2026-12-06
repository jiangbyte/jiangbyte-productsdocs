---
title: "用作 Astro 模板"
description: "用 create astro --template 从本仓库脚手架新项目"
---

## 一键创建

本仓库可作为 [Astro](https://astro.build/) 的 GitHub 模板使用：

```bash
npm create astro@latest -- --template jiangfolio/light-astrodocs
```

或：

```bash
pnpm create astro@latest -- --template jiangfolio/light-astrodocs
```

按提示选择项目目录后：

```bash
cd <你的项目名>
pnpm install
pnpm dev
```

本地默认在 [http://127.0.0.1:4321/light-astrodocs/](http://127.0.0.1:4321/light-astrodocs/)（因配置了 GitHub Pages 所需的 `base`）。

## 仓库模板入口

也可在 GitHub 仓库页点击 **Use this template**，生成属于你的仓库后再克隆。

## 创建后建议

1. 修改 [`src/data/site.ts`](https://github.com/jiangfolio/light-astrodocs/blob/main/src/data/site.ts)：站点名、导航、GitHub、`docsRepo`
2. 清空或改写 `src/content/docs/`、`products/`、`home/`
3. 若部署到**自定义域名根路径**，去掉 `astro.config.mjs` 中的 `base`，并改 `site` 为你的域名
4. 若继续用 **GitHub Pages 项目页**，保留 `site` / `base`，只把仓库名对应的 `base` 改成你的仓库名

部署细节见仓库 [`.github/workflows/deploy.yml`](https://github.com/jiangfolio/light-astrodocs/blob/main/.github/workflows/deploy.yml) 与 README。
