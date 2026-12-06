---
title: 首页配置
description: home 集合驱动英雄区与 features
order: 31
---

## 效果预览

首页由英雄区文案、CTA 与下方 features 图文区组成：

![首页英雄区与 features](../_assets/feature-home.png)

## 配置文件

编辑 `src/content/home/index.md`：

- `brand` / `headline` / `description`：英雄区文案
- `actions`：GitHub、全部产品、立即阅读等按钮
- `features`：下方左右交替图文区块；配图放在同级 `assets/`（如 `./assets/feature-docs.png`）

## 行为说明

- 无预览大图，仅英雄区 + features
- features 进入视口时播放入场动画
- 可选 Markdown 正文：有内容时显示在 features 下方

## 站点级配置

导航、footer 版权、编辑仓库等仍在 `src/data/site.ts`。
