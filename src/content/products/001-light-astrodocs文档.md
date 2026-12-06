---
title: Light Astro Docs
description: 本站自身产品文档：Astro 文档站能力、内容约定、布局、搜索与错误页。
cover: https://picsum.photos/seed/light-astrodocs-product/960/540
badge: 本站
tags:
  - 文档站
  - Astro
  - 开源
group: 文档与站点
groupOrder: 1
version: v1.0
status: 稳定
audience: 文档作者 / 站点维护者
price: 免费
pricing: 开源免费 · 企业可定制
license: MIT
licenseUrl: /docs/light-astrodocs文档/快速开始/license
meta:
  - label: 交付
    value: 静态站点 / 自托管
  - label: 支持
    value: GitHub Issues
    href: https://github.com/jiangfolio/light-astrodocs/issues
    external: true
actions:
  - label: 阅读文档
    href: /docs/light-astrodocs文档/快速开始/intro
    variant: primary
  - label: Markdown 测试
    href: /docs/light-astrodocs文档/内容编写/md-test
    variant: secondary
---

## 概述

**Light Astro Docs** 用于产品详情页滚动与左侧信息卡 sticky 联调。以下为加长说明，便于在桌面宽度下连续滚动正文，观察侧栏是否保持固定、目录是否跟随。

本段重复叙述产品定位：面向文档站 / 产品矩阵演示场景，内容可随时替换为真实业务文案。构建后的详情页布局为「左侧信息卡 + 中间 Markdown + 可选本页目录」。

## 背景与目标

在多产品门户里，详情页需要同时承载简介、元信息与操作入口。信息卡放在左侧后，正文变长时更依赖滚动体验：卡片应吸顶，正文独立滚动，本页目录同步高亮。

目标包括：

1. 验证长文滚动时布局不抖动
2. 验证 sticky 卡片不遮挡返回链接
3. 验证有 / 无本页目录两种栅格
4. 为 Demo 分组提供可删的占位正文

## 能力清单

| 模块 | 说明 |
|------|------|
| 产品矩阵 | `group` / `groupOrder` 分组展示 |
| 详情页 | 封面、角标、价格、协议、操作按钮 |
| 文档联动 | 有 docs 目录时可跳转文档轨 |
| 搜索 | 站点级 Pagefind（构建后） |
| 静态托管 | GitHub Pages / 任意静态服务器 |

## 使用场景

- 开源项目矩阵门户
- 内部产品线一览
- 文档站首页「全部产品」入口
- 模板仓库自带的 Demo 填充数据

滚动测试时请继续向下浏览，确认中部正文足够长。

## 结构说明

典型文件：`src/content/products/NNN-名称.md`。frontmatter 控制卡片与侧栏字段；Markdown 正文渲染在中间栏。Demo 产品可不创建 docs 目录，仅矩阵与详情存在。

序号命名、拼音 URL、分组标题等约定见文档站「产品矩阵」页。此处不展开实现细节，只保留足够段落以触发滚动。

## 验收要点

- 桌面宽度：左侧卡片 sticky，正文可滚动超过一屏
- 窄屏：卡片在上方，正文在下方，自然流式滚动
- 含二级标题时：右侧出现本页目录，点击可锚点跳转
- 操作按钮与协议链接可点击，不随滚动错位

## 补充说明一

占位段落：文档站脚手架强调内容驱动，产品页同样由 Markdown 驱动。替换本段即可缩短或加长页面。重复强调——这是为滚动联调准备的加长概述，不是最终业务文案。

占位段落：构建、预览、Pages 部署流程与文档站一致。本地 `pnpm dev` 后打开对应 `/products/<id>/` 即可观察。重复强调——侧栏吸顶与正文滚动应互不干扰。

占位段落：若只需短文，删除本节及以下各节即可。矩阵分组不受正文长度影响。重复强调——Demo 卡片可整文件删除。

## 补充说明二

再补一组列表，拉长页面：

- 滚动位置恢复（同页锚点）
- 图片预览（若正文含图）
- 页脚版权与可选备案（默认关闭）
- 顶栏搜索与产品入口
- 移动端本页目录抽屉

继续滚动……

## 补充说明三

最后一段填充：产品概述需要足够垂直空间，才能发现 sticky 失效、双滚动条、或卡片高度大于视口时的问题。若卡片本身过高，应允许卡片区域内部滚动或取消吸顶——当前实现以常规高度卡片为准。

到此概述加长结束，可用于滚动测试。


## 文档入口

- [项目简介](/docs/light-astrodocs文档/快速开始/intro)
- [目录结构](/docs/light-astrodocs文档/快速开始/structure)
- [开源协议（MIT）](/docs/light-astrodocs文档/快速开始/license)
- [文档布局](/docs/light-astrodocs文档/文档站/layout)
- [全文搜索](/docs/light-astrodocs文档/文档站/search)
- [错误页](/docs/light-astrodocs文档/文档站/errors)

## 许可

本项目以 **MIT** 协议开源，详见 [开源协议](/docs/light-astrodocs文档/快速开始/license) 与仓库根目录 `LICENSE`。

