# 织页 · 网页提示词库

**60 条写给 AI 的网页制作提示词 · 12 大分类 · 4 类场景 · 打开即搜 · 一键复制 · 零依赖纯静态**

[在线体验](https://OWNER.github.io/REPO/) · [投稿提示词](https://github.com/OWNER/REPO/issues/new?template=submit-prompt.yml) · [参与贡献](CONTRIBUTING.md)

![织页 · 网页提示词库预览](assets/preview.png)

---

## ✨ 这是什么

「织页」是一个**纯静态的网页提示词素材站**：不需要注册、不需要后端，打开网页就能按分类浏览、搜索提示词，点一下直接复制，粘贴给 **豆包、Claude、Cursor、v0** 等能写代码的 AI，就能生成可以直接在浏览器里打开预览的 HTML。

不是让 AI 画图、也不是让 AI 拍视频——**是让 AI 给你做网页**：按钮、页脚、导航、首页首屏、卡片、表单、弹窗、开场动画、加载过渡、滚动动效、整站风格，都给你写好了提示词。

每条提示词都整理成了 **一段可以直接粘贴的中文指令 + 一条中文使用说明 + 适用工具 + 一张效果预览图**，先看画面再复制；把颜色、文案、品牌名换成自己的，一条提示词可以衍生出一整套网页。

## 🗂 内容一览

| 分类 | 类型 | 数量 | 内容方向 |
| ---- | ---- | ---- | ---- |
| 🏠 首页首屏 | 页面 | 5 | 居中光晕 Hero、左右分栏、深色科技极光、搜索型工具站、杂志感衬线大字 |
| 📄 整页模板 | 页面 | 5 | SaaS 官网单页、个人作品集、发布会倒计时、App 下载页、开源项目主页 |
| 🔘 按钮 | 组件 | 5 | 液态玻璃、渐变流光、新粗野硬阴影、提交三态、幽灵按钮组 |
| 🧱 页脚 | 组件 | 5 | 企业多栏、极简居中 CTA、深色巨型文字、邮件订阅、产品下载徽章 |
| 🧭 导航栏 | 组件 | 5 | 吸顶毛玻璃、胶囊悬浮指示器、Mega Menu、文档侧边栏、智能隐藏 |
| 🃏 卡片列表 | 组件 | 5 | 定价三档、博客卡片、评价墙、商品卡、数字滚动统计 |
| 📝 表单登录 | 组件 | 5 | 极简登录、分步注册、联系表单浮动标签、搜索联想、预约选日期 |
| 💬 弹窗反馈 | 组件 | 5 | 确认弹窗、图片灯箱、Toast 轻提示、购物车抽屉、⌘K 命令面板 |
| 🎬 开场动画 | 动效 | 5 | 线稿 Logo 开屏、进度数字揭幕、逐字浮现、分屏揭幕、Canvas 粒子汇聚 |
| ⏳ 加载过渡 | 动效 | 5 | 骨架屏、加载指示器、顶部进度条、页面切换过渡、图片模糊渐显 |
| 🎞️ 滚动动效 | 动效 | 5 | 渐显上浮、数字滚动计数、视差滚动、阅读进度目录、横向滚动画廊 |
| 🎨 风格主题 | 风格 | 5 | 液态玻璃、新粗野主义、苹果极简、暗黑高级感、新中式国风 |

按类型汇总：**组件 30 条 · 页面 10 条 · 动效 15 条 · 风格 5 条**。

## 🧰 功能

- **效果预览图**：60 条提示词每条都配一张 640×400 的预览画面，卡片上先看效果，详情弹窗里看大图
- **关键词搜索**：标题、提示词正文、标签、适用工具、分类名都能搜，多个关键词空格分隔
- **筛选**：组件 / 页面 / 动效 / 风格切换，12 个分类，加「我的收藏」筛选
- **一键复制**：卡片和详情弹窗里都能直接复制整段提示词
- **收藏**：点卡片上的 ♡ 收藏，保存在浏览器本地（localStorage）
- **随机灵感**：没思路时随机抽一条
- **详情弹窗**：提示词、使用说明、适用工具分块展示，支持逐块复制
- **深浅色主题**：默认跟随系统，可手动切换
- **单条分享**：`index.html#p=button-01` 这样的链接可以直接打开对应提示词
- **响应式**：手机、平板、桌面都能正常用；可加书签、可离线打开

## 🚀 在线体验

打开 GitHub Pages：<https://OWNER.github.io/REPO/>

## 🛠 本地运行

```bash
git clone https://github.com/OWNER/REPO.git
cd REPO
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

也可以直接双击 `index.html` 打开。

## 📁 项目结构

```
.
├── index.html                          # 页面结构
├── assets/
│   ├── style.css                       # 样式（深浅色主题变量）
│   ├── app.js                          # 交互逻辑（原生 JS，无任何依赖）
│   ├── favicon.svg                     # 站点图标
│   ├── previews/                       # 60 张效果预览缩略图（640×400 PNG）
│   ├── og-cover.png                    # 社交分享封面（1200×630）
│   └── preview.png                     # README 预览截图
├── data/
│   └── prompts.js                      # ★ 全部提示词数据，加内容只改这里
├── previews/
│   └── <id>.html                       # 每条提示词对应的迷你演示页（用来截图成缩略图）
├── scripts/
│   ├── build-previews.mjs              # 把 scripts/previews-*.mjs 写成 previews/*.html
│   └── previews-a/b/c.mjs              # 60 个迷你演示页的源码（按类型分组）
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── submit-prompt.yml           # 投稿表单
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## 🖼 预览图是怎么来的

每条提示词在 `scripts/previews-*.mjs` 里都有一小段迷你演示页（640×400 视口），`node scripts/build-previews.mjs` 会把它们写成 `previews/<id>.html`，再用无头浏览器截图成 `assets/previews/<id>.png`：

```bash
# 1. 改完/新增 previews-*.mjs 后，重新生成预览 HTML
node scripts/build-previews.mjs

# 2. 用 Edge / Chrome 无头模式逐张截图（640×400）
msedge --headless=new --window-size=640,400 --screenshot="assets/previews/button-01.png" "previews/button-01.html"
```

不想跑截图也行：只要 `assets/previews/<id>.png` 存在，页面卡片就会显示它；缺图时卡片顶部是占位底色。

## ✍️ 怎么加一条提示词

打开 `data/prompts.js`，在 `prompts` 数组里加一条（注意项与项之间用逗号隔开）：

```json
{
  "id": "button-06",
  "title": "标题（中文，10 个字左右最好）",
  "cat": "button",
  "type": "component",
  "tags": ["标签1", "标签2", "标签3"],
  "tools": ["豆包", "Claude", "Cursor", "v0"],
  "prompt": "请用单个 HTML 文件（内联 CSS 和 JS）做一个……要求：1. ……；2. ……；3. ……输出完整代码。",
  "note": "中文使用说明：适合什么场景、怎么改（可选）"
}
```

| 字段 | 必填 | 说明 |
| ---- | ---- | ---- |
| `id` | 是 | 唯一 ID，建议用「分类-序号」，也用于分享链接 `#p=id` |
| `title` | 是 | 中文标题 |
| `cat` | 是 | 分类 id（见 `categories`） |
| `type` | 是 | `component` 组件 / `page` 页面 / `motion` 动效 / `style` 风格 |
| `tags` | 否 | 标签数组，点标签可直接按标签搜索 |
| `tools` | 否 | 适用工具名称数组，如 `["豆包", "Claude", "Cursor", "v0"]` |
| `prompt` | 是 | 提示词正文（中文，一段可以直接粘贴给 AI 的完整指令） |
| `note` | 否 | 中文使用说明 |

新增分类：在 `categories` 里加一项 `{ "id": "xxx", "name": "分类名", "type": "component", "icon": "🎯", "desc": "一句话说明" }`，页面会自动生成分类按钮和计数。

## 🤝 参与贡献

欢迎提 Issue 或 PR 投稿提示词、修错别字、改进页面，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📄 License

[MIT](LICENSE) © 2026 ZhiYe Prompt Library Contributors

---

## English

**ZhiYe (织页) — Web Prompt Library** — a zero-dependency static gallery of 60 curated prompts for building websites with AI (buttons, footers, navbars, heroes, cards, forms, modals, splash screens, loaders, scroll effects and page styles). Search, filters, favorites, copy-to-clipboard, dark mode and shareable deep links. Plain HTML / CSS / JavaScript, hosted on GitHub Pages.

- Live demo: <https://OWNER.github.io/REPO/>
- Data lives in [`data/prompts.js`](data/prompts.js) — add an entry to contribute.
- License: MIT