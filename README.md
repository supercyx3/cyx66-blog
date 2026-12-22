# 66号记事本 · cyx66-blog

一个可以直接使用的中文个人博客模板。使用 Astro 7 静态生成，不依赖数据库；写作只需要 Markdown。

当前演示站配置的域名是 **`https://cyx66.cc.cd`**。

## 已经包含

- 首页：编辑式 Hero、最新文章、关于区、主题入口
- 文章列表：关键词搜索、标签筛选
- 文章详情：自动生成目录、代码高亮、上下篇导航、更新日期
- 标签索引与标签归档
- 深色模式，跟随系统并记住选择
- RSS、sitemap、robots.txt、Open Graph
- 404 页面与移动端适配
- 4 篇示例文章，可直接删除或替换

## 本地运行

需要 Node.js 22 或更高版本。

```bash
npm install
npm run dev
```

打开终端里显示的地址，通常是 `http://localhost:4321`。

检查并构建生产版本：

```bash
npm run check
npm run build
npm run preview
```

`npm run build` 会在 `dist/` 生成纯静态文件。

## 写一篇文章

在 `src/content/blog/` 新建 `my-post.md`：

```md
---
title: "文章标题"
description: "文章摘要"
date: 2026-12-22
tags: ["随笔", "生活"]
featured: false
draft: false
---

正文从这里开始。
```

字段说明：

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题 |
| `description` | 是 | 列表与分享卡片使用的摘要 |
| `date` | 是 | 发布时间，格式 `YYYY-MM-DD` |
| `updated` | 否 | 最后修改时间 |
| `tags` | 否 | 标签数组，用于标签页和筛选 |
| `featured` | 否 | 是否设为首页推荐，默认 `false` |
| `draft` | 否 | 草稿不会进入生产构建，默认 `false` |

## 修改站点信息

- `src/consts.ts`：站名、简介、作者、邮箱、导航
- `astro.config.mjs`：`site` 域名
- `public/CNAME`：GitHub Pages 自定义域名
- `src/styles/global.css`：颜色、字体、间距与响应式样式

如果以后更换域名，需要同时修改 `astro.config.mjs` 的 `site`、`src/consts.ts` 的 `url` 和 `public/CNAME`。

## 部署到 Cloudflare Pages

### 方式一：连接 GitHub 自动部署（推荐）

1. 在 GitHub 新建仓库 `cyx66-blog`，把本项目推送上去。
2. 打开 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
3. 选择仓库，填写构建配置：
   - Framework preset：`Astro`
   - Build command：`npm run build`
   - Build output directory：`dist`
   - Node.js version：`22`
4. 保存并部署，先获得一个 `https://<project>.pages.dev` 地址。
5. 进入该 Pages 项目 → **Custom domains** → **Set up a custom domain**，填写 `cyx66.cc.cd`。
6. 到你的 DNS 面板（DNSHE 或 `cc.cd` 的托管面板）添加记录：

   | 类型 | 主机记录 | 值 |
   | --- | --- | --- |
   | `CNAME` | `cyx66` | `<project>.pages.dev` |

   如果面板要求填写完整域名，主机记录就填 `cyx66.cc.cd`。保存后等待 DNS 生效，Cloudflare 会自动签发 HTTPS 证书。

> Cloudflare 官方文档确认：自定义子域名不需要把整个域名迁移为 Cloudflare zone，只要在 DNS 面板添加 CNAME，并在 Pages 项目里先绑定该域名即可。

### 方式二：本地上传，不用 GitHub

```bash
npm run build
npx wrangler pages deploy dist --project-name cyx66-blog
```

第一次会打开浏览器登录 Cloudflare。也可以在 Dashboard 创建 Pages 项目，选择 **Direct Upload**，把 `dist` 文件夹拖进去。

Direct Upload 项目之后不能切换成 Git 自动部署；长期维护更推荐方式一。

### 方式三：GitHub Pages

仓库已包含 `.github/workflows/deploy.yml` 和 `public/CNAME`。

1. 把代码推送到 GitHub 的 `main` 分支。
2. 仓库 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**。
3. 等待 Actions 完成首次部署。
4. 到 DNS 面板添加 CNAME：

   | 类型 | 主机记录 | 值 |
   | --- | --- | --- |
   | `CNAME` | `cyx66` | `<github-username>.github.io` |

5. 在 GitHub 仓库的 Pages 设置里填写 Custom domain：`cyx66.cc.cd`，并开启 **Enforce HTTPS**。

> GitHub Pages 对自定义域名只支持 `CNAME`，并且要求域名本身已有 CNAME 能力。不要添加 A 记录；如果 DNSHE 面板不支持该 CNAME，改用 Cloudflare Pages 或 Vercel。

## 部署到 Vercel（备选）

1. 把仓库导入 Vercel。
2. Framework Preset 选择 `Astro`，构建命令 `npm run build`，输出目录 `dist`。
3. 项目 **Settings → Domains** 添加 `cyx66.cc.cd`。
4. 根据 Vercel 给出的提示，在 DNS 面板添加它要求的 `CNAME` 或 `A` 记录。

不同平台给出的目标值不同，以控制台提示为准，不要混用 Cloudflare Pages 的 `pages.dev` 和 Vercel 的 `cname.vercel-dns.com`。

## DNS 检查

Windows：

```powershell
Resolve-DnsName cyx66.cc.cd
```

macOS / Linux：

```bash
dig cyx66.cc.cd CNAME +short
```

正常情况应看到平台给出的 CNAME 目标。DNS 生效通常需要几分钟到几小时，最长可能 24 小时。

## 常见问题

**网站打不开，提示 522 或证书错误？**

确认三件事：Pages 项目里已经绑定自定义域名；DNS 面板的 CNAME 指向正确；等待平台完成域名验证和证书签发。

**改完代码网站没变化？**

本地先运行 `npm run build`。使用 Git 部署时，确认改动已推送到生产分支。

**以后想换域名怎么办？**

修改 `astro.config.mjs`、`src/consts.ts`、`public/CNAME` 三处，重新部署，再在新平台绑定域名即可。

## 目录结构

```text
src/
├── components/     页头、页脚、文章卡片、文章列表、标签
├── content/blog/   Markdown 文章
├── layouts/        页面骨架与 SEO
├── pages/          首页、文章、标签、关于、RSS
├── styles/         全站样式
└── utils/          日期、阅读时间、文章排序
public/             图标、社交分享图、CNAME
astro.config.mjs    站点与构建配置
```

## License

MIT
