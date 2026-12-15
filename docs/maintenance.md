# 站点维护

站点使用 Next.js + Fumadocs，文章位于 `content/docs/`。日常编辑方法见 [贡献指南](../CONTRIBUTING.md)。

## 本地预览

使用 Node.js 24.22.1（版本见 `.nvmrc`），在项目根目录运行：

```sh
corepack enable
corepack prepare pnpm@12.11.2 --activate
pnpm install --frozen-lockfile
pnpm dev
```

打开 `http://localhost:3000` 即可预览。

## 常用文件

- `content/docs/`：普通文章为 `.md`，带交互组件的文章为 `.mdx`；`meta.json` 管理分类和顺序。
- `public/brewguide-help/`：教程图片。
- `app/`、`components/`：页面、样式和交互组件。
- `lib/site.ts`：站点域名和 GitHub 编辑地址。

两种文章格式共用页面、搜索和图片样式。文件名不含扩展名的部分决定文章地址；同名的 `.md` 和 `.mdx` 不要同时保留。GitHub 编辑入口会使用文章的实际文件名。

## 待发布文章

文章 frontmatter 的 `status` 支持 `draft` 和 `published`，省略时默认为 `published`。待发布文章可以只保留 `title`、`module` 和 `status: draft`，不需要占位正文或日期。

首页主题列表统一使用 `<HelpTopic slug="文件名（不含扩展名）" />`，标题与状态从文章读取；分类与顺序仍需在首页和 `meta.json` 中对应维护。待发布主题仅显示浅灰色标题，鼠标悬停时使用禁止指针，没有链接地址，也不进入键盘 Tab 顺序。

`lib/source.ts` 在公共数据源入口排除草稿，页面路由、搜索索引和站点地图共用这一规则。补齐正文后将 `status` 改为 `published`（或移除该字段），首页入口会自动变为链接，并恢复页面、搜索和站点地图收录。

## 页面转场

首页、教程和 404 页共用 [HelpPage](../components/HelpPage.tsx)。它在页面的 `main` 上使用 React `ViewTransition`，只在路由切换时进出。正文中指向已发布教程的链接会自动使用 Next.js `Link`，无需在 Markdown 中添加动效代码。

首页的 `HelpTopic` 和教程的 `h1` 都用 `TopicTitle` 包裹标题文字。两端用相同的文章 slug 配对，同一页面的每个 slug 只用一次。点击主题时，文字移到文章标题位置。点击「返回帮助首页」时，文字移回可见的主题行。没有可见的配对标题时，文字随页面淡入或淡出。

[转场样式](../transitions/help-page.css) 集中管理时长、方向和缓动。标题移动 300 毫秒，其余内容先淡出再淡入，位移不超过 8 像素。首次加载直接显示内容。开启「减少动态效果」或浏览器不支持转场时，页面直接切换。

页面进出选择器保留 `:only-child`，让只有旧快照的页面淡出，只有新快照的页面淡入。修改后在 Safari 和 Chrome 中连续往返首页与「安装」至少两次，检查搜索栏和设备列表是否重叠，尤其注意第二次进入。

## 返回列表

站内返回首页统一使用 [HomeLink](../components/HomeNavigation.tsx)。离开首页时，`HelpPage` 中的 `HomeScrollRestoration` 记录列表的垂直滚动位置。点击返回时，`HomeLink` 关闭这次导航的默认滚动，首页在转场取景前恢复位置。中途跳转到其他教程不会覆盖这条记录。

位置只在当前页面会话中保留。刷新教程或在新标签页直接打开教程后，返回首页从顶部开始。浏览器前进、后退仍按各自的历史记录恢复位置。

修改后，用鼠标和键盘从列表下方打开教程并返回，确认主题行仍在原来的屏幕位置。再检查连续查看多篇教程、浏览器后退、搜索结果和减少动态效果模式。

## 构建与发布

```sh
pnpm typecheck
pnpm build
```

构建结果在 `out/`，可直接用于静态托管。EdgeOne 配置保存在 `edgeone.json`，已连接 GitHub，推送可能触发部署。
