# 参与贡献

感谢愿意给「织页」添砖加瓦！不管是投稿一条好用的网页提示词，还是修个错别字，都欢迎。

## 方式一：提 Issue 投稿（最省事）

1. 打开 [投稿提示词](../../issues/new?template=submit-prompt.yml) 表单
2. 填标题、类型、分类、提示词内容和说明
3. 提交后维护者会整理并收录

## 方式二：提 Pull Request

1. Fork 本仓库并新建分支：`git checkout -b prompt/your-prompt-id`
2. 打开 `data/prompts.js`，在 `prompts` 数组末尾按格式加一条（字段说明见 [README](README.md#️-怎么加一条提示词)）
3. 本地打开 `index.html` 或用 `python -m http.server 8080` 检查页面是否正常显示
4. 提交 PR，说明新增 / 修改了什么

## 投稿要求

- **原创或可公开使用**：不要直接搬运别人的付费内容或带版权风险的原文
- **一条只做一件事**：一条提示词就针对一个组件 / 页面 / 动效 / 风格，写清楚要什么、不要什么
- **能直接跑**：建议提示词里明确「用单个 HTML 文件（内联 CSS 和 JS），输出完整代码」，最好再加一句「支持 prefers-reduced-motion」之类的细节
- **写清说明**：`note` 里写一句适合什么场景、可以怎么改（比如换颜色、换文案）
- **标注分类**：`cat` 必须是 `categories` 里已有的 id；新分类请在 PR 里说明
- **配一张预览图（加分项）**：在 `scripts/previews-a..j.mjs`（按分类分组）里加一段 640×400 的迷你演示页，运行 `node scripts/build-previews.mjs` 生成 `previews/<id>.html`，再截图到 `assets/previews/<id>.png`。这段迷你演示页同时会被站点弹窗当作「互动演示」直接加载，所以尽量给按钮、卡片、链接加上 hover / active 反馈，有动画的记得开个循环
- 检查 `id` 不重复

## 发现问题

- 提示词有错别字、AI 生成出来效果不对、描述有歧义 → 直接提 Issue 说明哪一条
- 页面 bug / 建议 → 也欢迎提 Issue