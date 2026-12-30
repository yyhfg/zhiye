# 织页 · 持续运营手册

这份文档回答一个问题：**这个静态站怎么长期运营下去**——内容怎么加、发布前检查什么、怎么被搜索引擎收录、怎么换独立域名、怎么复盘。

## 1. 定位与核心用户

- **核心用户**：想做 / 改自己生意网站、但不会写代码的小老板（尤其独立站、电商），以及帮他们做站的小型建站工作室、自由职业者。
- **两条硬标准**（写内容时不能破）：
  1. **交互排第一**：每条提示词都配一个真能操作的互动演示——按钮能按、悬停有反馈、倒计时真的走秒；提示词本身也写清 hover / active / focus-visible / 触摸反馈。
  2. **兼容客户原来的网站**：代码类提示词统一要求 class 加 `zy-` 前缀、只写 class 选择器、CSS 变量做主题、JS 包在 IIFE 里、不引任何第三方库，样式 / HTML / 脚本三段分开并注明粘贴位置。
- **验收标准**：一个不会写代码的店主，3 分钟内能走完「看到效果 → 试玩 → 复制 → 生成代码 → 贴进自己网站」。

## 2. 每周更新流程（加一条提示词）

1. 打开 `data/prompts.js`，在 `prompts` 数组里加一条（字段见 README「怎么加一条提示词」）；有增删时把 `version` 升一位、`updated` 改成当天。
2. 在 `scripts/previews-*.mjs` 里为这条 id 写一段 640×400 的迷你演示页——**必须真的能操作**，不能只是静态画。
3. 用无头 Edge 截缩略图到 `assets/previews/<id>.png`（640×400）：
   ```powershell
   & "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --window-size=640,400 --virtual-time-budget=3000 "--screenshot=assets\previews\<id>.png" "http://127.0.0.1:8765/previews/<id>.html"
   ```
   ⚠️ 页面里有无限 `requestAnimationFrame` 动画时不要用 `--virtual-time-budget`（会卡住），可给预览加一个 `?poster=1` 静态首帧模式再截（参考 `previews-f.mjs` 的 festival-04）。
4. 本地起服务 `python -m http.server 8765`，依次跑：
   ```bash
   node scripts/check-data.mjs       # 自检：字段、id 唯一、预览 / 缩略图是否齐全
   node scripts/build-previews.mjs   # 生成 previews/<id>.html
   node scripts/build-pages.mjs      # 生成 p/<id>.html、c/<cat>.html、categories.html、about.html、sitemap.xml
   ```
5. 浏览器检查三处：首页卡片、`p/<id>.html` 独立页（演示 iframe 能玩、复制按钮能用）、对应分类页 `c/<cat>.html`。
6. 提交推送：`git add -A && git commit -m "feat: 新增 xxx" && git push`。
7. 等 1–2 分钟看 Pages 构建：`GET https://api.github.com/repos/yyhfg/zhiye/pages/builds/latest` 返回 `status: built` 后，再等几秒线上验证 `https://yyhfg.github.io/zhiye/p/<id>.html` 200。

**总数变化时要一起改的统计位**（现在 121 条 / 22 分类）：
- `index.html`：meta description、og:description、JSON-LD description、hero-sub 的 `<strong>121</strong>`、`.stat` 的 121、`#resultCount`、`#tipDesc`，并把 `?v=` 版本号升一位（`style.css` / `prompts.js` / `app.js` 三处）。
- `og.html` 的 `<b>121</b>`，然后重截 `assets/og-cover.png`（1200×630）。
- `README.md` 顶部数字、类型汇总、结构说明。
- `scripts/site-config.mjs` 里 `SITE_URL`（换域名时才改）。

## 3. 换独立域名（一次配置，全站搬走）

1. 买一个短、好记的域名（比如 `zhiye.dev`、`zhiye.site`、`zhiye.art`——以注册商实时查询为准）。
2. 改 `scripts/site-config.mjs` 里的 `SITE_URL` 为新域名（结尾带 `/`）。
3. 全局搜索 `yyhfg.github.io/zhiye`，把 `index.html`、`og.html`、`README.md` 里的旧地址替换成新域名；然后重新执行：
   ```bash
   node scripts/build-previews.mjs && node scripts/build-pages.mjs
   ```
   （`p/`、`c/`、`categories.html`、`about.html`、`sitemap.xml` 里的 canonical / og:url / 结构化数据会自动用新 `SITE_URL` 重新生成。）
4. 在仓库根目录新建 `CNAME` 文件，内容只有一行域名（不带 `https://`，例如 `zhiye.dev`）。
5. 去域名 DNS 后台加记录：根域名加 4 条 A 记录指向 GitHub Pages 的 `185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`；`www` 子域名 CNAME 到 `yyhfg.github.io`。
6. GitHub 仓库 Settings → Pages → Custom domain 填域名保存，等 DNS 检查通过后勾选 Enforce HTTPS。
7. 推送后验证：`https://<新域名>/`、`/p/hero-01.html`、`/sitemap.xml` 都是 200，且 `robots.txt` 里的 Sitemap 已指向新域名。

## 4. 被搜索引擎收录

- `sitemap.xml` 已包含首页、categories、about、22 个分类页、121 个条目页，共 146 个 URL。
- 上线后到 **Google Search Console**、**Bing Webmaster Tools**、**百度站长平台** 提交 `https://<域名>/sitemap.xml`。
- 每条提示词都有独立静态页（完整提示词正文 + 互动演示 + 标题/描述/OG + JSON-LD 结构化数据），分类页和「同类提示词」互相内链，about 页带 FAQ 结构化数据——这些就是搜索流量的入口。
- 新加提示词并推送后，可在 GSC 的「网址检查」里对新的 `p/<id>.html` 点「请求编入索引」。
- 首页卡片标题已经是真实 `<a href="p/<id>.html">` 链接，即使用户不执行 JS 或爬虫抓取也能进独立页。

## 5. 数据与复盘（可选）

- 本站是纯静态的，默认不采集访问数据。想接统计时，在 `index.html` 的 `</body>` 前放一行 GoatCounter / Cloudflare Web Analytics 脚本即可（注册后拿站点代码）。
- 每周看三个数：访问量、试玩 / 独立页打开量、复制按钮点击量；在搜索后台看哪些词带来了曝光，下一条内容就补那个词。
- 内容节奏：**每周 2–3 条高质量新提示词**（先保证互动演示真能玩、提示词带交互与兼容硬要求），每月盘一次分类、标题和旧条目是否有失效的演示。

## 6. 收入与反馈

- 全站免费，收入只有页头 / 页脚的「☕ 打赏作者」弹窗（微信收款码 `assets/tip-qr.png`），换码直接替换该图片。
- 投稿入口：GitHub 仓库的 Issue 模板 `.github/ISSUE_TEMPLATE/submit-prompt.yml`。
- 反馈以 GitHub Issues 为准；重要问题修完后在 commit 里写清原因，方便复盘。