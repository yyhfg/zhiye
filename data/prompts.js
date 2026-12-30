/*
 * 织页 · 网页提示词库 —— 数据文件
 * ------------------------------------------------------------
 * 新增提示词：往 prompts 数组里加一条即可（字段说明见 README.md）。
 * 本文件是纯数据，方便网页直接双击打开；去掉 "window.PROMPT_LIBRARY =" 前缀与结尾分号即为合法 JSON。
 */
window.PROMPT_LIBRARY = {
  "name": "织页",
  "tagline": "网页提示词库",
  "version": "1.4.1",
  "updated": "2026-12-30",
  "types": [
    { "id": "all",       "name": "全部", "icon": "🗂" },
    { "id": "component", "name": "组件", "icon": "🧩" },
    { "id": "page",      "name": "页面", "icon": "📄" },
    { "id": "motion",    "name": "动效", "icon": "✨" },
    { "id": "style",     "name": "风格", "icon": "🎨" },
    { "id": "code",      "name": "代码", "icon": "💻" }
  ],
  "categories": [
    { "id": "hero",     "name": "首页首屏", "type": "page",      "icon": "🏠", "desc": "Hero 首屏的排版、文案与氛围" },
    { "id": "landing",  "name": "整页模板", "type": "page",      "icon": "📄", "desc": "官网、作品集、活动页整站结构" },
    { "id": "button",   "name": "按钮",     "type": "component", "icon": "🔘", "desc": "主次按钮、液态玻璃、加载态" },
    { "id": "footer",   "name": "页脚",     "type": "component", "icon": "🧱", "desc": "多栏页脚、订阅表单、巨型文字" },
    { "id": "navbar",   "name": "导航栏",   "type": "component", "icon": "🧭", "desc": "吸顶、胶囊、Mega Menu、侧边栏" },
    { "id": "card",     "name": "卡片列表", "type": "component", "icon": "🃏", "desc": "定价、文章、评价、商品、数据卡" },
    { "id": "form",     "name": "表单登录", "type": "component", "icon": "📝", "desc": "登录、注册、联系、搜索、预约" },
    { "id": "modal",    "name": "弹窗反馈", "type": "component", "icon": "💬", "desc": "确认框、灯箱、Toast、抽屉、命令面板" },
    { "id": "splash",   "name": "开场动画", "type": "motion",    "icon": "🎬", "desc": "Logo 开屏、进度揭幕、粒子汇聚" },
    { "id": "loader",   "name": "加载过渡", "type": "motion",    "icon": "⏳", "desc": "骨架屏、进度条、页面切换" },
    { "id": "scroll",   "name": "滚动动效", "type": "motion",    "icon": "🎞️", "desc": "渐显、数字滚动、视差、横向画廊" },
    { "id": "style",    "name": "风格主题", "type": "style",     "icon": "🎨", "desc": "液态玻璃、新粗野、苹果极简、国风" },
    { "id": "apple",    "name": "苹果系列", "type": "style",     "icon": "🍎", "desc": "Apple 官网同款：大留白、毛玻璃导航、胶囊按钮、发布会开场" },
    { "id": "ecom",     "name": "电商页面", "type": "page",      "icon": "🛒", "desc": "商城首页、商品详情、秒杀活动、购物车、支付成功" },
    { "id": "resume",   "name": "个人简历", "type": "page",      "icon": "📋", "desc": "极简简历、程序员终端风、作品集、时间线、A4 打印" },
    { "id": "festival", "name": "跨年特效", "type": "motion",    "icon": "🎆", "desc": "跨年倒计时烟花、跨年祝福贺卡、3D 粒子特效" },
    { "id": "ppt",      "name": "PPT 系列", "type": "page",      "icon": "📊", "desc": "个人会议、讲义、简历、课件、开会、项目总结的 PPT 提示词" },
    { "id": "icon",     "name": "图标组件", "type": "component", "icon": "💠", "desc": "线性 SVG 图标库、动态图标、图标选择器、可复用组件" },
    { "id": "utility",  "name": "实用代码", "type": "code",      "icon": "🧰", "desc": "复制就能用的前端工具：一键复制、防抖节流、本地存储、密码生成、金额大写、拖拽排序、JSON 工具、日历、无限滚动、图片压缩、抽奖转盘、颜色工具" },
    { "id": "frontend", "name": "前端开发", "type": "code",      "icon": "💻", "desc": "表单校验、列表分页、请求封装、弹窗组件、主题切换" },
    { "id": "backend",  "name": "后端开发", "type": "code",      "icon": "🗄️", "desc": "REST API、表设计、JWT 鉴权、文件上传、接口文档、限流缓存" },
    { "id": "deploy",   "name": "部署上线", "type": "code",      "icon": "🚀", "desc": "部署到自己的域名、DNS 解析、HTTPS、搜索引擎收录" }
  ],
  "prompts": [
    {
      "id": "hero-01",
      "title": "居中光晕 Hero · SaaS 官网首屏",
      "cat": "hero",
      "type": "page",
      "tags": ["首屏", "渐变", "SaaS", "CTA"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件（内联 CSS 和 JS，不引入第三方库，双击就能预览）做一个 SaaS 产品官网的首屏 Hero 区域。要求：1. 顶部一条极简导航（Logo + 4 个链接 + 一个主按钮）；2. 中间居中大标题（两行，第二行用紫到粉的渐变文字）+ 一句副标题 + 两个并排按钮（主按钮渐变实底、次按钮描边）；3. 背景是柔和的径向光晕 + 细网格线，标题上方加一条带小圆点的公告胶囊；4. 标题、副标题、按钮入场时依次淡入上浮（错开 80ms），并支持 prefers-reduced-motion；5. 移动端字号和间距自适应。输出完整代码，并在末尾用注释标出可以替换标题、颜色和按钮文字的位置。",
      "note": "把主色 #6d3bf5 / #e0428f 和文案换成你自己的即可。想要更克制的风格，把光晕透明度降到 0.1 以下。"
    },
    {
      "id": "hero-02",
      "title": "左右分栏 Hero · 文案 + 浮层产品卡",
      "cat": "hero",
      "type": "page",
      "tags": ["分栏", "产品截图", "首屏"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个左右分栏的官网首屏。左侧：小标签（如 NEW）、大标题、三行以内副标题、主次按钮和一行小字信任背书（如『已服务 1000+ 团队』）；右侧：一张略带透视倾斜的产品界面卡片，用纯 CSS 画出浏览器窗口顶栏和几行假数据（不要用图片），再叠加两张漂浮的小通知卡片，做轻微的上下浮动动画。整体浅色背景，圆角和阴影柔和。要求响应式：小于 900px 时改为上下堆叠，右侧卡片缩小居中。输出完整代码并注释可改文案的位置。",
      "note": "右侧卡片用纯 CSS 画，不依赖图片，复制就能看效果。想换成真实截图，把假数据块换成图片标签即可。"
    },
    {
      "id": "hero-03",
      "title": "深色科技感 Hero · 极光 + 网格",
      "cat": "hero",
      "type": "page",
      "tags": ["深色", "科技感", "极光", "网格"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个深色科技风的官网首屏。背景 #0a0a12，叠一层缓缓流动的极光渐变（紫、青、蓝，用 CSS 模糊光斑或 conic-gradient 动画实现）和一层带透视渐隐的网格线。内容居中：一行等宽字体的版本标签、超大标题（其中一两个词用亮色强调）、副标题、主按钮（带微光），按钮下方再放一排灰度 Logo 占位。整体用少量玻璃拟态的边框点缀。加入 prefers-reduced-motion 降级。输出完整代码。",
      "note": "深色首屏的质感来自『低对比背景 + 高对比主体』。极光动画用 CSS 实现，性能够用，不需要 canvas。"
    },
    {
      "id": "hero-04",
      "title": "搜索型 Hero · 工具站首页",
      "cat": "hero",
      "type": "page",
      "tags": ["搜索框", "工具站", "首页"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个工具站首页的首屏：居中大标题（8 个字以内）+ 一句说明 + 一个超大圆角搜索框（左侧放大镜图标、右侧『/』快捷键提示，聚焦时外圈发光）+ 一排彩色热门标签 chips，点击标签自动把文字填进搜索框。搜索框下方用三列展示 6 个精选工具卡片（图标块 + 名称 + 一句话说明，悬停轻微上浮）。按 / 键可以直接聚焦搜索框。浅色暖背景、卡片白底细描边。输出完整代码。",
      "note": "搜索框的『/ 快捷键』和标签点击填充都写了交互，AI 一次就能生成。换成你的真实工具列表即可发布。"
    },
    {
      "id": "hero-05",
      "title": "杂志感 Hero · 衬线大字 + 留白",
      "cat": "hero",
      "type": "page",
      "tags": ["杂志", "衬线", "极简", "留白"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个杂志编辑风格的首页首屏：左上角是极小的刊头文字和期号，中间偏左是占满宽度的超大衬线标题（3 行，字号 clamp(3rem, 9vw, 8rem)，行高 1.02），右侧一行竖排的小字说明，底部一条细分割线 + 一行『向下滚动』提示（带缓慢跳动的小箭头）。背景米白 #f7f5f0，文字近黑，强调色只用一个朱红圆点。不使用任何图片。输出完整代码。",
      "note": "越简单的版式越考验字体。中文衬线可用 Noto Serif SC，把字体栈写进 CSS 变量方便替换。"
    },
    {
      "id": "landing-01",
      "title": "SaaS 官网单页 · 全套结构",
      "cat": "landing",
      "type": "page",
      "tags": ["SaaS", "落地页", "定价", "FAQ"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个完整的 SaaS 产品官网单页，包含：1）吸顶导航（滚动后加毛玻璃背景）；2）首屏 Hero（大标题 + 副标题 + 两个按钮 + 右侧界面示意卡）；3）3 个特性卡片；4）产品截图占位 + 4 条卖点列表（左右交替布局）；5）三档定价卡片（中间推荐款高亮、月付/年付切换）；6）4 条 FAQ 折叠面板；7）带 CTA 的页脚。整体紫白配色、圆角 16px、细腻阴影，滚动进入视口时各区块淡入上浮。所有内容用占位文案。输出完整代码。",
      "note": "这是『一页交付』模板，适合直接改文案上线。想拆成多个页面，让 AI 把每个区块拆成独立文件即可。"
    },
    {
      "id": "landing-02",
      "title": "个人作品集 · 极简单页",
      "cat": "landing",
      "type": "page",
      "tags": ["作品集", "Portfolio", "个人主页"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个设计师个人作品集单页：顶部极简导航（名字 + 关于/作品/联系）；首屏一句自我介绍（名字超大 + 一句话定位 + 所在地）；作品区用 2 列卡片（6 个项目，纯色渐变占位封面 + 项目名 + 类别标签，悬停时封面微微放大、箭头出现）；关于区一段 3 行以内的自我介绍 + 技能标签；联系区一个大号邮箱链接 + 社媒链接。浅色、无衬线、留白充足，滚动淡入。输出完整代码。",
      "note": "把渐变封面换成图片标签就是真实作品集。想要暗色版，让 AI『把配色改成 #0e0e11 深色主题』即可。"
    },
    {
      "id": "landing-03",
      "title": "活动发布会 · 倒计时落地页",
      "cat": "landing",
      "type": "page",
      "tags": ["活动", "倒计时", "发布会"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个线上发布会活动落地页：顶部品牌 logo + 报名按钮；中间首屏是活动主题大字、时间地点、一个跳动的倒计时（天/时/分/秒，用 JS 实时计算到明年 1 月 1 日）；下方议程时间轴（4 个环节，左侧时间、右侧主题）、3 位嘉宾卡片、报名表单（姓名、邮箱，提交后变成成功提示）。深色渐变背景 + 玻璃卡片，强调色用亮青和紫。输出完整代码。",
      "note": "倒计时时间、议程和嘉宾都写在 JS 顶部常量里，改起来方便。适合年会、发布会、直播预告。"
    },
    {
      "id": "landing-04",
      "title": "App 下载落地页 · 手机模型 + 三屏介绍",
      "cat": "landing",
      "type": "page",
      "tags": ["App", "下载页", "手机模型"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个移动 App 下载落地页：首屏左侧是 App 名称、一句话卖点、两个下载按钮（App Store / Android 用 SVG 图标占位）和评分小字，右侧是一台用纯 CSS 画的手机模型（圆角外框 + 顶部灵动岛 + 里面放 2~3 行假 UI 卡片）；往下三列功能介绍（图标 + 标题 + 描述）；再往下是 3 条用户评价卡片；底部是再次下载的 CTA。浅色背景、主色橙红渐变。响应式：手机端先展示手机模型再展示文案。输出完整代码。",
      "note": "手机模型纯 CSS 实现，不用找素材图。把里面的假 UI 换成你自己的截图即可上线。"
    },
    {
      "id": "landing-05",
      "title": "开源项目主页 · README 风 Landing",
      "cat": "landing",
      "type": "page",
      "tags": ["开源", "README", "项目主页"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个开源项目的主页：首屏是项目名（等宽字体）+ 一句话介绍 + 安装命令代码块（带一键复制按钮，复制后显示对勾）+ GitHub 按钮和 Star 数占位；下面是特性网格（6 个卡片，每个配一个小图标）；再下面是最短快速开始（3 步代码块）；再来一个使用示例的终端窗口（纯 CSS 画的深色终端）；最后页脚。整体黑白灰极简 + 一个强调色，代码块用等宽字体。输出完整代码。",
      "note": "安装命令复制按钮和终端窗口都写了。适合 GitHub 项目主页、开发者工具官网。"
    },
    {
      "id": "button-01",
      "title": "液态玻璃按钮 · 高光 + 按压回弹",
      "cat": "button",
      "type": "component",
      "tags": ["液态玻璃", "毛玻璃", "高光", "回弹"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件（内联 CSS 和 JS）做一个液态玻璃质感的按钮。要求：1. 圆角 999px，半透明渐变底 + backdrop-filter: blur(16px) 毛玻璃，1px 半透明描边；2. 顶部一条从左上到右下的白色高光渐变，底部一点内阴影，外面一层柔和投影；3. 悬停时高光随手位方向滑动（用 JS 记录鼠标坐标更新 CSS 变量 --mx/--my）；4. 按下时 scale(0.96) 再回弹，带一点弹性 cubic-bezier；5. 键盘 focus-visible 有清晰的焦点环；6. 在 prefers-reduced-motion 下关闭动效，在 prefers-reduced-transparency 或不支持 backdrop-filter 时降级为实色底保证可读。页面上放浅色、深色两种背景各展示一个按钮。输出完整代码。",
      "note": "记得给毛玻璃按钮配实色降级：不支持 backdrop-filter 或用户开启『减少透明』时用纯色底，文字才看得清。"
    },
    {
      "id": "button-02",
      "title": "渐变主按钮 · 悬停流光扫过",
      "cat": "button",
      "type": "component",
      "tags": ["渐变", "流光", "主按钮", "CTA"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个渐变主按钮组：1. 主按钮：紫到粉的斜向渐变底、白字、圆角 12px、中等厚度阴影，悬停时一条高光斜向扫过（伪元素 + transform 动画），同时按钮微微上浮 1px；2. 次级按钮：白底、1.5px 描边、悬停时描边变色、文字变强调色；3. 禁用态：50% 透明度、无阴影、cursor: not-allowed；4. 带图标的按钮版本（文字 + 右箭头，悬停时箭头右移 3px）。用 flex 把四种按钮并排展示，写上 focus-visible 样式。输出完整代码。",
      "note": "流光扫过的关键是用 overflow: hidden 的伪元素色块做斜向位移。想要『呼吸光』可以让阴影反复渐变。"
    },
    {
      "id": "button-03",
      "title": "新粗野主义按钮 · 硬阴影位移",
      "cat": "button",
      "type": "component",
      "tags": ["新粗野主义", "硬阴影", "描边", "复古"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一组新粗野主义（Neo-brutalism）风格的按钮：粗黑描边 2.5px、直角或 6px 小圆角、高饱和撞色底（亮黄、亮蓝、亮粉）、右下角 4px 4px 的纯黑硬阴影。悬停时按钮向左上位移 2px、阴影拉到 6px 6px；按下时位移到阴影位置、阴影收为 0，形成『按下去』的手感。再做一个带左右箭头的图标按钮和一个加载中（转圈）的按钮。页面上用浅米色网格纸背景展示一排。输出完整代码。",
      "note": "新粗野主义的灵魂是『硬阴影 + 位移』，不要加任何模糊阴影。字体可选粗黑体或等宽体。"
    },
    {
      "id": "button-04",
      "title": "提交按钮 · loading → 成功 状态机",
      "cat": "button",
      "type": "component",
      "tags": ["加载态", "状态", "微交互", "表单"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个带完整状态机的提交按钮：默认显示『提交申请』；点击后按钮进入 loading（文字变『提交中』+ 左侧一个小转圈，按钮禁用）；2 秒后切换为成功态（绿色底 + 对勾从中间描出来 + 文字『已提交』）；再过 2 秒恢复默认。要求宽度变化用过渡动画、不跳动；按钮高 48px、圆角 12px；下面再放一个可点击的『重置』小链接方便反复演示。输出完整代码。",
      "note": "三态按钮是表单体验的关键。把 2 秒改成你真实的接口时间，成功后再跳转页面。"
    },
    {
      "id": "button-05",
      "title": "幽灵按钮组 · 主/次/图标/危险",
      "cat": "button",
      "type": "component",
      "tags": ["幽灵按钮", "描边", "按钮组", "状态"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套风格统一的幽灵描边按钮：1. 默认：透明底、1px 半透明描边、文字居中；2. 悬停：填充色从左到右滑入（伪元素宽度 0→100%），文字反色；3. 激活/选中：显示实心状态；4. 尺寸变体：小号 32px、中号 40px、大号 48px；5. 图标按钮：只有圆形图标；6. 危险按钮：红色描边，悬停填充红。深色背景上展示，间距均匀，每个按钮都写上 aria-label。输出完整代码。",
      "note": "滑入填充用伪元素 + transform: scaleX 更顺滑。深色背景上描边透明度建议 0.25 以上。"
    },
    {
      "id": "footer-01",
      "title": "企业官网 · 多栏页脚",
      "cat": "footer",
      "type": "component",
      "tags": ["企业", "多栏", "链接", "页脚"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个企业官网的多栏页脚：上半部分左列是 Logo、一句 slogan 和 3 个社媒圆形图标，右边 4 列链接（产品、解决方案、资源、公司，每列 4~5 个链接）；中间一条细分割线；下半部分是版权文字、隐私条款、服务条款、备案号占位，以及一个语言切换下拉。链接悬停变强调色并微微右移。浅色背景，底部留白充足。响应式：移动端两列堆叠。输出完整代码。",
      "note": "4 列链接和底部合规信息是企业站标配。备案号位置记得换成真实的。"
    },
    {
      "id": "footer-02",
      "title": "极简居中页脚 · 大字 CTA + 回顶",
      "cat": "footer",
      "type": "component",
      "tags": ["极简", "居中", "CTA", "回到顶部"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个极简居中页脚：最上面一条大号 CTA 文案『有想法？一起聊聊』+ 一个圆角邮箱按钮；下面是分割线；底部一行：左侧版权，中间 3 个文字链接，右侧『回到顶部 ↑』按钮（点击平滑滚回顶部）。整体大量留白，文字居中，背景与页面同色。CTA 文案用 clamp 字号随屏幕缩放，按钮悬停有轻微上浮。输出完整代码。",
      "note": "极简页脚适合作品集和品牌站。『回到顶部』用 window.scrollTo({top:0, behavior:'smooth'}) 即可。"
    },
    {
      "id": "footer-03",
      "title": "深色巨型文字页脚 · 品牌大字",
      "cat": "footer",
      "type": "component",
      "tags": ["深色", "巨型文字", "品牌", "渐变"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个深色页脚：主体是撑满整个宽度的超大品牌名文字（font-size: clamp(4rem, 16vw, 15rem)，字重 900，字距收紧，底部被页脚边缘裁切一半）；文字用从实到透明的渐变，悬停时有一层淡紫到粉的渐变光扫过。上方一行小字导航 + 版权，右上角一个『Back to top』小按钮。背景 #0b0b10，文字 #f5f3ee。输出完整代码。",
      "note": "巨型文字页脚很出片，适合品牌站结尾。文字溢出用 overflow: hidden 裁切，注意移动端别撑破布局。"
    },
    {
      "id": "footer-04",
      "title": "邮件订阅页脚 · 输入框 + 成功态",
      "cat": "footer",
      "type": "component",
      "tags": ["订阅", "表单", "Newsletter", "页脚"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个带订阅表单的深色页脚：左列是品牌名和一句说明；右列是『订阅我们的更新』标题 + 一行大号邮箱输入框（右侧内嵌一个『订阅』按钮）；输入为空或格式不对时在输入框下方显示红色提示；提交后 1 秒按钮变『已订阅』并把输入框替换成一句感谢文字；下方是版权和三列小链接。背景深蓝黑，强调色亮黄。表单要有 label 和 aria-live 提示。输出完整代码。",
      "note": "订阅表单是页脚里最实用的交互。校验用简单的正则即可，真实项目里再接后端接口。"
    },
    {
      "id": "footer-05",
      "title": "产品导航式页脚 · 下载徽章 + 语言切换",
      "cat": "footer",
      "type": "component",
      "tags": ["产品", "下载徽章", "语言切换", "页脚"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 App 产品的页脚：第一行左侧品牌 logo + 一句话，右侧两个应用商店下载徽章（纯 CSS 画：圆角黑底 + 图标 + 两行小字 App Store / Google Play）；第二行分割线；第三行左侧版权，右侧两排链接（产品、支持、隐私、条款）和一个语言切换下拉（中文/English，切换后只改标题几个字示意）。深色背景 + 细边框卡片风格。输出完整代码。",
      "note": "商店徽章不用真实图片，CSS 占位即可。语言切换只是前端示意，真实多语言需要接 i18n。"
    },
    {
      "id": "navbar-01",
      "title": "吸顶毛玻璃导航 · 滚动变实底",
      "cat": "navbar",
      "type": "component",
      "tags": ["吸顶", "毛玻璃", "移动端菜单", "导航"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个吸顶导航栏：1. 初始透明，页面滚动超过 40px 后加上半透明白底 + backdrop-filter 模糊 + 细底边；2. 左侧 Logo，中间 4 个链接（当前页有下划线指示），右侧一个主按钮；3. 视口小于 768px 时隐藏链接、显示汉堡按钮，点击展开全屏下拉菜单（含过渡动画，再点关闭）；4. 页面放几个占位内容区块让导航可以滚动演示；5. 链接悬停有过渡。输出完整代码。",
      "note": "『滚动变实底』用 scroll 监听切换 class 即可。记得给 body 留出导航高度的 padding-top。"
    },
    {
      "id": "navbar-02",
      "title": "胶囊悬浮导航 · 滑动激活指示器",
      "cat": "navbar",
      "type": "component",
      "tags": ["胶囊", "悬浮", "指示器", "导航"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个居中悬浮的胶囊导航：外部是一个半透明毛玻璃胶囊（圆角 999px、细描边、投影），里面 4 个链接横向排列；当前激活项有一块胶囊形背景，切换时平滑滑动到新位置（JS 计算 offsetLeft/offsetWidth 写入 CSS 变量）；鼠标悬停链接上浮一点；胶囊距顶部 20px，滚动页面时保持悬浮。下方放几段占位内容。输出完整代码。",
      "note": "滑动指示器是这类导航的点睛之笔：用绝对定位的色块 + transform 过渡，不要直接切背景色。"
    },
    {
      "id": "navbar-03",
      "title": "Mega Menu 导航 · 多列下拉面板",
      "cat": "navbar",
      "type": "component",
      "tags": ["Mega Menu", "下拉", "多列", "导航"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个带 Mega Menu 的导航栏：顶部一行链接，其中『产品』悬停或点击后展开一个宽 720px 的下拉面板（3 列：每列有小标题和 4 个带图标 + 名称 + 一句话的条目，面板底部一条横幅入口）；面板带淡入 + 上滑过渡，鼠标从链接移到面板上不消失（加 150ms 延迟）；点击页面空白关闭，ESC 也能关闭；小于 900px 时退化为普通折叠菜单。输出完整代码。",
      "note": "Mega Menu 的坑是鼠标移动时面板闪退，加一点关闭延迟就好。移动端一定要降级成手风琴菜单。"
    },
    {
      "id": "navbar-04",
      "title": "文档站侧边栏 · 滚动高亮目录",
      "cat": "navbar",
      "type": "component",
      "tags": ["侧边栏", "文档", "目录", "高亮"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个文档站布局：左侧固定侧边栏（分组目录 3 组共 9 条，当前项高亮）；右侧主内容是几段带 h2 的长文占位；滚动主内容时用 IntersectionObserver 自动高亮目录里对应的条目，点击目录平滑滚动到对应章节；顶部一个移动端才显示的菜单按钮，点开侧边栏以抽屉形式滑出。浅色、简洁、行高舒适。输出完整代码。",
      "note": "滚动高亮是文档站的易错点：观察的 rootMargin 设成 -20% 0px -70% 附近最稳。"
    },
    {
      "id": "navbar-05",
      "title": "智能隐藏导航 · 下滑隐藏上滑出现",
      "cat": "navbar",
      "type": "component",
      "tags": ["滚动", "隐藏", "导航", "交互"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个『会躲猫猫』的导航栏：向下滚动时导航上滑隐藏，向上滚动时立刻滑出并带背景毛玻璃；页面顶部时透明无背景；导航用 fixed 固定在顶部，过渡用 0.3s ease；再加一条 2px 的滚动进度条贴在导航底部（宽度 = 滚动百分比）。下方放足够长的占位内容来演示滚动。输出完整代码。",
      "note": "判断方向时比较当前 scrollY 与上次值即可，阈值设 8px 左右避免抖动。"
    },
    {
      "id": "card-01",
      "title": "定价卡片三档 · 推荐高亮 + 月付年付切换",
      "cat": "card",
      "type": "component",
      "tags": ["定价", "卡片", "Toggle", "SaaS"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 SaaS 定价区：顶部标题 + 月付/年付切换开关（年付打 8 折，切换时价格数字滚动变化）；下方 3 张等宽卡片（基础版 / 专业版 / 旗舰版），中间专业版高亮（描边渐变、顶部『最受欢迎』小标签、略微上移）；每张卡片有价格、一行说明、5 条带对勾的功能清单、一个购买按钮（高亮卡用实底，其余描边）。悬停卡片轻微上浮。输出完整代码。",
      "note": "年付/月付切换用一个 data 属性 + 数字动画即可。中间卡上移 12px 是常见的视觉焦点手法。"
    },
    {
      "id": "card-02",
      "title": "博客文章卡片 · 3 列网格 + 分类筛选",
      "cat": "card",
      "type": "component",
      "tags": ["博客", "文章", "网格", "标签"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个博客文章列表：3 列卡片网格，共 6 篇。每张卡片：16:10 的封面（用 CSS 渐变色块 + 大号 emoji 占位）、分类小标签、标题（最多两行截断）、摘要两行、底部作者头像（圆形色块 + 首字母）、日期和阅读时长。悬停时封面缓慢放大（overflow hidden）且卡片上浮。顶部一行分类筛选按钮（点击可过滤卡片，用 data-cat 属性 + JS 切换显示）。输出完整代码。",
      "note": "封面用渐变 + emoji 占位，不依赖图片。分类筛选逻辑只有十几行 JS，可以直接学。"
    },
    {
      "id": "card-03",
      "title": "用户评价墙 · 头像 + 星级 + 引号",
      "cat": "card",
      "type": "component",
      "tags": ["评价", "Testimonial", "星级", "头像"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个用户评价区：瀑布流风格 3 列（用 CSS columns 实现）排 6 张评价卡片；每张卡片：顶部 5 颗星星（用内联 SVG 或字符）、中间引用文字 3~4 行、底部圆形头像（CSS 渐变 + 首字母）和姓名/职位。卡片白底细边框圆角 16px，其中两张用深色底做反差；悬停卡片轻微上浮。顶部居中标题和一句副标题。输出完整代码。",
      "note": "CSS columns 做瀑布流最简单。想更均匀可以换 grid + JS 均分高度。"
    },
    {
      "id": "card-04",
      "title": "商品卡片 · 悬停放大 + 收藏 + 价格",
      "cat": "card",
      "type": "component",
      "tags": ["电商", "商品卡", "收藏", "价格"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 4 列的商品卡片网格（8 个商品）：每张卡片顶部 1:1 商品图占位（渐变色块 + 居中的商品 emoji 大图标），右上角圆形收藏按钮（点击切换空心/实心心形并变色），图片悬停时轻微放大；下方是商品名（一行截断）、副标题、价格（现价加大加粗 + 原价划线）、右下角一个圆形加号按钮。网格顶部有分类 tab 占位。整体浅色、圆角 16px、阴影柔和。输出完整代码。",
      "note": "电商卡片最重要的三件事：图、价、收藏按钮。emoji 占位换成真实商品图即可使用。"
    },
    {
      "id": "card-05",
      "title": "统计卡片 · 数字滚动动画",
      "cat": "card",
      "type": "component",
      "tags": ["统计", "数据卡", "数字滚动", "仪表盘"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一组数据统计卡片：4 张卡片横排（移动端 2×2），每张包含：左上角小图标（色块圆角）、标签名、大号数字（如 12,480 / 98.6% / 3.2s / 1,204），以及一行环比变化（绿色上升或红色下降的小字）。页面加载后数字从 0 滚动到目标值（easeOutExpo，1.2 秒），千分位和小数位格式要正确；卡片悬停上浮并轻微加深边框。浅色仪表盘风格。输出完整代码。",
      "note": "数字滚动用 requestAnimationFrame + 缓动函数；记得处理小数、百分号和千分位。"
    },
    {
      "id": "form-01",
      "title": "极简登录卡片 · 显示密码 + 记住我",
      "cat": "form",
      "type": "component",
      "tags": ["登录", "表单", "校验", "卡片"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个居中登录卡片：Logo、标题『欢迎回来』、副标题；邮箱输入框和密码输入框（右侧有眼睛图标切换显示/隐藏）；一行『记住我』复选框 + 『忘记密码？』链接；一个全宽主按钮『登录』；下方分割线『或』+ 两个第三方登录按钮（占位图标）；底部『还没有账号？立即注册』。提交时做非空和邮箱格式校验，错误提示显示在对应输入框下方（红色小字 + 红边），成功后按钮变 loading 再显示成功。卡片圆角 20px + 柔和阴影。输出完整代码。",
      "note": "显示密码的切换、错误提示、按钮 loading 都包含在需求里，生成的代码基本可以直接用。"
    },
    {
      "id": "form-02",
      "title": "分步注册表单 · 进度条 + 上下步",
      "cat": "form",
      "type": "component",
      "tags": ["分步", "注册", "进度条", "多步表单"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 3 步注册表单：顶部步骤指示器（1 账号 → 2 资料 → 3 完成，当前步高亮、已完成的打勾，中间有连接线）；第 1 步：邮箱 + 密码（带强度条）；第 2 步：昵称 + 头像选择（6 个 emoji 方块单选）；第 3 步：选择 3 个感兴趣的标签（可多选）+ 提交。每步有『上一步 / 下一步』按钮，校验不通过时当前步内有错误提示；提交后显示成功页和对勾动画。切换步骤有左右滑动过渡。输出完整代码。",
      "note": "多步表单的关键是校验只在点击下一步时触发。步骤状态用一个 step 变量控制显示即可。"
    },
    {
      "id": "form-03",
      "title": "联系表单 · 浮动标签 + 前端校验",
      "cat": "form",
      "type": "component",
      "tags": ["联系表单", "浮动标签", "校验", "textarea"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个联系表单：姓名、邮箱、主题（下拉选择）、留言（textarea，右下角显示字数 0/300 并限制输入）；输入框用『浮动标签』设计——有内容或聚焦时标签上浮变小并变色；实时校验：邮箱格式、必填项，错误时输入框红边 + 下方红色错误文案；提交按钮全宽，成功后表单区域替换为一句『收到！我们会在 1 个工作日内回复』+ 对勾。卡片白底、圆角 16px，居中放在浅灰背景上。输出完整代码。",
      "note": "浮动标签的实现要点是 label 绝对定位 + 聚焦或有内容时上移。记得写 label 的 for 属性。"
    },
    {
      "id": "form-04",
      "title": "搜索框 · 快捷键 + 联想下拉 + 最近搜索",
      "cat": "form",
      "type": "component",
      "tags": ["搜索框", "联想", "快捷键", "下拉"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个搜索框组件：大圆角输入框（左侧放大镜、右侧『/』快捷键提示、有内容时出现清空按钮）；聚焦或无内容时展开下拉面板：第一块『最近搜索』（3 条，可点击删除），第二块『热门搜索』（6 个彩色标签）；输入文字后实时过滤内置的 12 条假数据，匹配项高亮关键词，用上下方向键在结果间移动、Enter 选中、Esc 关闭；按 / 从页面任意位置聚焦搜索框。下拉面板带淡入和轻微上滑。输出完整代码。",
      "note": "命令式搜索框是提升整站质感的小技巧。数据写在 JS 数组里，方便换成真实接口。"
    },
    {
      "id": "form-05",
      "title": "预约表单 · 日期时间选择 + 成功页",
      "cat": "form",
      "type": "component",
      "tags": ["预约", "日期", "时间", "表单"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个预约/报名表单：左侧是服务介绍（标题、三点说明、头像 +『已预约 1,280 人』小字），右侧是表单卡片：姓名、手机号、日期选择（一行 7 个圆角日期按钮，选中高亮）、时间段选择（3 列按钮，已约满的显示删除线不可点）、备注 textarea、提交按钮。提交前校验必填，成功后卡片变成『预约成功』+ 显示所选日期时间 + 一个『再约一次』链接。浅色暖调，主色橙。输出完整代码。",
      "note": "日期/时间用按钮组而不是原生下拉框，移动端体验好很多。真实项目里需要对接后端。"
    },
    {
      "id": "modal-01",
      "title": "确认弹窗 · 危险操作二次确认",
      "cat": "modal",
      "type": "component",
      "tags": ["确认弹窗", "危险操作", "对话框", "无障碍"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个删除确认弹窗：页面上一个『删除项目』红色按钮，点击后弹出居中的确认弹窗（背景遮罩变暗 + 模糊）：左侧红色警告图标，标题『确认删除这个项目？』，说明文字『删除后不可恢复，请确认。』，底部两个按钮『取消』『确认删除』（危险操作红色）。弹窗出现有缩放 + 淡入动画；点遮罩、按 Esc、点取消都能关闭；打开时焦点落到『取消』上，关闭后焦点回到触发按钮；用 dialog 元素或 role=dialog + aria-modal 实现。点确认后弹窗关闭并显示一条 toast『已删除』。输出完整代码。",
      "note": "确认弹窗是无障碍的重灾区：记住焦点管理、Esc 关闭、aria-modal。用原生 dialog 元素能省一半代码。"
    },
    {
      "id": "modal-02",
      "title": "图片灯箱 · 放大 + 左右切换 + ESC",
      "cat": "modal",
      "type": "component",
      "tags": ["灯箱", "图片预览", "键盘", "画廊"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个图片灯箱：页面放 6 张渐变色块『图片』（带编号）的小缩略图网格；点击任意一张打开全屏灯箱：深色半透明背景，中间显示大图（同一个渐变块放大效果），左右两侧圆形切换按钮，按左右方向键切换，右下角显示『3 / 6』计数，右上角关闭按钮；切换时图片有轻微切换动画；点背景、按 Esc 关闭；打开时锁定页面滚动。输出完整代码。",
      "note": "截图/作品展示必备。渐变块换成图片标签就是真实画廊，记住锁定滚动的处理。"
    },
    {
      "id": "modal-03",
      "title": "Toast 轻提示 · 成功/失败/加载",
      "cat": "modal",
      "type": "component",
      "tags": ["Toast", "轻提示", "状态", "自动消失"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套 Toast 轻提示：页面上放 4 个按钮分别触发『成功』『失败』『警告』『加载中』。Toast 固定在屏幕右上角竖向堆叠，每条：图标（用纯 CSS 或 SVG 画对勾、叉、感叹号）+ 文字 + 右侧关闭按钮；成功绿色、失败红色、警告黄色、加载态带转圈且不会自动消失（2 秒后自动变成成功）；自动 3 秒消失，悬停暂停计时；出现从右侧滑入，消失淡出上滑；最多同时显示 3 条。带 aria-live。输出完整代码。",
      "note": "Toast 堆叠 + 悬停暂停 + 加载态转换是完整版需求。颜色别用纯绿纯红，降一点饱和度更高级。"
    },
    {
      "id": "modal-04",
      "title": "抽屉面板 · 右侧滑出（购物车）",
      "cat": "modal",
      "type": "component",
      "tags": ["抽屉", "侧边栏", "购物车", "遮罩"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个右侧抽屉：页面上一个购物车按钮（带数量角标），点击后从右侧滑出宽 380px 的抽屉（背景遮罩变暗），内容：标题『购物车 (3)』+ 关闭按钮、3 条商品行（缩略色块 + 名称 + 数量加减器 + 价格）、小计、结算按钮；数量加减实时更新小计和角标；点遮罩、按 Esc 或关闭按钮收起；抽屉滑入用 transform: translateX(100%) 到 0 + 0.3s ease；打开时锁定页面滚动，焦点进入抽屉。输出完整代码。",
      "note": "抽屉（Drawer）比弹窗更适合放较多内容。数量加减联动小计是它比静态弹窗多出来的交互。"
    },
    {
      "id": "modal-05",
      "title": "命令面板 ⌘K · 搜索 + 键盘选择",
      "cat": "modal",
      "type": "component",
      "tags": ["命令面板", "⌘K", "键盘导航", "搜索"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个命令面板：页面顶部一个搜索触发条（显示 ⌘K），按 Cmd/Ctrl+K 或点击后打开居中面板：顶部输入框（带放大镜），下面分组列出命令（如『页面』组：首页/定价/文档；『操作』组：切换主题/复制链接/退出登录），每项有图标、名称和快捷键提示；输入时实时过滤，上下方向键选择、Enter 执行、Esc 关闭；选中项用强调色高亮；面板出现有缩放淡入动画，背景模糊变暗。执行『切换主题』要真的能切换深浅色。输出完整代码。",
      "note": "⌘K 面板是近年最火的高级感组件。注意 Windows 上要用 Ctrl+K，监听时同时判断 metaKey 和 ctrlKey。"
    },
    {
      "id": "splash-01",
      "title": "品牌开屏 · 线稿 Logo → 填充 → 淡出",
      "cat": "splash",
      "type": "motion",
      "tags": ["开屏", "Logo 动画", "SVG", "淡出"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个开屏动画：全屏覆盖层（品牌色深底），中间是一个用 SVG stroke-dasharray 描边动画画出来的简约 Logo（比如一个几何星形或字母），线稿画完后填充颜色，停顿 400ms，然后整个覆盖层向上淡出（opacity + translateY），露出后面的首页内容（放一个大标题和按钮做背景）。总时长控制在 2.5 秒左右；首页内容在开屏消失后做一次淡入上浮。支持 prefers-reduced-motion 时跳过动画；每次刷新都播放。输出完整代码。",
      "note": "注意：淡出时只让覆盖层整层透明度渐变，别把整个 body 的 opacity 改掉，否则会白屏一下。"
    },
    {
      "id": "splash-02",
      "title": "进度数字开屏 · 0→100% 后上滑揭幕",
      "cat": "splash",
      "type": "motion",
      "tags": ["进度", "数字", "揭幕", "开屏"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个带数字进度的开屏：全屏纯色覆盖层，居中一个超大等宽数字从 0 快速滚动到 100（约 1.6 秒，带一点缓动），数字下方一条跟进度同步的细线，右上角一行小字『Loading experience』；到 100 后数字和细线淡出，覆盖层用 clip-path 向上收起（或分成上下两半向两侧滑开），露出下面的首页 Hero（大标题 + 按钮）。覆盖层收起后首页元素依次淡入。支持减少动效。输出完整代码。",
      "note": "数字到 100 再揭幕的节奏感最强。用 requestAnimationFrame 更新数字，别用 setInterval。"
    },
    {
      "id": "splash-03",
      "title": "文字逐字浮现开场 · stagger + 光晕",
      "cat": "splash",
      "type": "motion",
      "tags": ["文字动画", "逐字", "Stagger", "开场"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个文字开场动画：全屏深色背景，中间一句 8~12 个字的品牌 Slogan 逐字从下方浮出（每个字用 span 包裹，delay 错开 60ms，opacity 0→1 + translateY 24px→0 + 轻微模糊变清晰）；所有字出现后停顿 600ms，整句文字缩小移动到顶部位置，同时下方的首页内容淡入。文字用衬线大字，背景有缓慢移动的渐变光晕。2.5 秒左右完成。支持 prefers-reduced-motion 时直接显示最终状态。输出完整代码。",
      "note": "逐字动画用 CSS animation-delay 或 Web Animations API 都行。中文按字拆分时注意别把英文单词拆开。"
    },
    {
      "id": "splash-04",
      "title": "分屏揭幕开场 · 左右两扇门打开",
      "cat": "splash",
      "type": "motion",
      "tags": ["分屏", "揭幕", "遮罩", "开场"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个分屏揭幕开场：两块全屏面板（左半屏和右半屏，一深一浅或同色）盖在页面上，中间接缝处放一个品牌图标 + 一个字幕；0.8 秒后图标淡出，左右两块面板分别向两侧滑开（transform: translateX(-100%) / translateX(100%)，cubic-bezier 缓动 0.9 秒）露出下面的首页内容，首页文字在面板打开时同步从 scale(1.05) 回正到 1。整体高级、干净，支持减少动效。输出完整代码。",
      "note": "分屏揭幕是官网开屏最稳的方案之一，简单且不出错。两块面板用 fixed 定位 + 高 z-index 盖住页面即可。"
    },
    {
      "id": "splash-05",
      "title": "粒子汇聚 Logo · Canvas 开场",
      "cat": "splash",
      "type": "motion",
      "tags": ["粒子", "Canvas", "Logo", "开屏"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 Canvas 粒子开屏：全屏深色 canvas 上，200 个发光小点从随机位置飘散，1 秒后开始向中心汇聚并组成一个 Logo 形状（用离屏 canvas 把文字或简单图形采样成点阵坐标，粒子朝着最近的采样点运动，最后稳定并微微闪烁），保持 0.8 秒后 canvas 整体淡出，露出下面的首页。粒子用 2~3 种品牌渐变色，有轻微拖尾感。窗口 resize 时重置；prefers-reduced-motion 时直接跳过。输出完整代码。",
      "note": "粒子字/粒子 Logo 的核心是『离屏 canvas 采样点阵』。粒子数别超过 300，不然低配电脑会卡。"
    },
    {
      "id": "loader-01",
      "title": "骨架屏 · 卡片列表加载占位",
      "cat": "loader",
      "type": "motion",
      "tags": ["骨架屏", "Skeleton", "微光", "加载"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个骨架屏演示：页面上有一个『重新加载』按钮；初始显示 6 张骨架卡片（灰色占位块：圆形头像 + 两行文字条 + 一块大封面），骨架上有从右往左扫过的微光渐变（shimmer 动画）；1.8 秒后骨架淡出，替换为真实内容卡片（同样的布局，彩色渐变封面 + 标题 + 摘要）。微光动画用 background-size 200% + background-position 位移实现；支持 prefers-reduced-motion 时只显示静态灰块。输出完整代码。",
      "note": "骨架屏的尺寸要和真实内容一一对应，否则加载完会跳版。shimmer 用 linear-gradient + background-position 最省事。"
    },
    {
      "id": "loader-02",
      "title": "加载指示器 · 圆环 + 三点 + 脉冲",
      "cat": "loader",
      "type": "motion",
      "tags": ["Loading", "圆环", "三点", "脉冲"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件展示 4 种加载指示器，居中排成 2×2：1. 缺口圆环旋转（border + 一边颜色透明）；2. 三点弹跳（三个圆点依次上下）；3. 双环反向旋转；4. 脉冲圆（中心圆点向外扩散两圈渐隐）。每个下面配一行小字名称，背景分成深浅两半展示。过渡都用 CSS animation，颜色写成变量 --c 方便替换。输出完整代码。",
      "note": "4 种 loading 复制出来就能用。圆环旋转记得把 border 的其他三边设成半透明，才有缺口效果。"
    },
    {
      "id": "loader-03",
      "title": "顶部进度条 · 路由切换风",
      "cat": "loader",
      "type": "motion",
      "tags": ["进度条", "NProgress", "顶部", "加载"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个顶部加载进度条：页面顶部一条 3px 的固定进度条（紫到粉渐变，带一点光晕），点页面上的『开始加载』按钮时进度从 0 以先快后慢的方式走到 90% 停住并轻微来回，1.5 秒后冲到 100% 并淡出；同时页面主内容区域轻微变灰（opacity .6）并在完成后恢复；可以连续点。纯 JS 实现，不用任何库。输出完整代码。",
      "note": "顶部进度条适合模拟路由切换。真实项目里可在页面跳转或 fetch 请求时调用这两个函数。"
    },
    {
      "id": "loader-04",
      "title": "页面切换过渡 · 淡出 → 淡入上浮",
      "cat": "loader",
      "type": "motion",
      "tags": ["过渡", "页面切换", "View Transitions", "淡入"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件模拟页面切换过渡：页面有 3 个『页面』（A/B/C，每个是一段不同内容的大标题 + 段落 + 按钮），点击导航按钮切换时，当前页先淡出并向下移 12px（180ms），新页面从下方 12px 淡入（260ms，cubic-bezier(0.22, 1, 0.36, 1)），标题和段落依次错开 40ms 入场；顶部导航的当前项有滑动下划线；用 history.pushState 更新 URL hash，刷新后能停留在当前页。如果浏览器支持 document.startViewTransition 就用它包一层。输出完整代码。",
      "note": "『淡出 + 淡入上浮』是最自然不花哨的页面切换。有 View Transitions API 就用，没有就手动加 class。"
    },
    {
      "id": "loader-05",
      "title": "图片懒加载 · 模糊渐显（Blur-up）",
      "cat": "loader",
      "type": "motion",
      "tags": ["图片", "懒加载", "模糊", "渐显"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个图片模糊渐显演示：用 picsum.photos 的随机图片接口（每张不同 seed，宽 800）懒加载 9 张图，网格 3 列；每张图初始是带模糊和缩略比例的占位块（可以用同色渐变占位），进入视口后用 IntersectionObserver 开始加载，加载完成后从模糊 20px、放大 1.05 平滑过渡到清晰、正常大小（0.6 秒）；加载中显示一个淡淡的微光扫过。实现比 loading=lazy 更平滑的体验。输出完整代码。",
      "note": "picsum.photos 是免费占位图源，国内访问可能慢，换成自己的图测效果更准。"
    },
    {
      "id": "scroll-01",
      "title": "滚动进入视口 · 渐显上浮（stagger）",
      "cat": "scroll",
      "type": "motion",
      "tags": ["滚动", "IntersectionObserver", "渐显", "Stagger"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个滚动渐显演示：页面放 8 个内容区块（每块一个标题 + 两行文字 + 一张色块图），初始都不可见；用 IntersectionObserver 在元素进入视口 15% 时给它加上 .in 类，触发淡入 + 上浮 24px（0.6s ease）；同一组内的子元素按 80ms 错开；进入视口后取消观察只播一次。顶部固定一个进度提示『已显示 x / 8』。背景浅色、区块卡片白底。输出完整代码。",
      "note": "只播一次 + 错开 80ms 是这类动效耐看的秘诀。别给每个元素单独写延迟，用 CSS 变量或 nth-child 都行。"
    },
    {
      "id": "scroll-02",
      "title": "数字滚动计数 · 滚到视口 0→N",
      "cat": "scroll",
      "type": "motion",
      "tags": ["数字动画", "计数", "统计", "滚动"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做数字滚动计数：页面往下滚，4 张统计卡片依次进入视口时，数字从 0 用 easeOutExpo 滚到目标值（例如 5280、98.6%、12、300+，带千分位、小数和前后缀），每张卡片有说明文字；再往下留 100vh 空白让滚动效果明显；顶部一条细滚动进度条。淡色背景、深色数字、强调色用在单位上。用 IntersectionObserver + requestAnimationFrame 实现。输出完整代码。",
      "note": "数字滚动一定要处理前缀/后缀（%、+、$）和千分位，不然滚到一半会乱码。"
    },
    {
      "id": "scroll-03",
      "title": "视差滚动 · 多层背景不同速度",
      "cat": "scroll",
      "type": "motion",
      "tags": ["视差", "Parallax", "Hero", "深度"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个视差滚动页面：首屏是 3 层叠加的『山景』（用 CSS 渐变色块或内联 SVG 画 3 条山脊线，远山浅、近山深），滚动时三层以不同速度向上移动（0.15 / 0.3 / 0.5 倍），前层的大标题和按钮滚动稍慢；首屏下面是一段普通内容和 3 张卡片。用 scroll 事件 + requestAnimationFrame 写 transform，或直接用 CSS scroll-driven animations（有降级判断）。整体黄昏配色（橙紫蓝渐变天）。输出完整代码。",
      "note": "视差用 transform 而不是改 top，性能更好。移动端建议把视差效果减弱或关掉。"
    },
    {
      "id": "scroll-04",
      "title": "阅读进度条 + 目录高亮",
      "cat": "scroll",
      "type": "motion",
      "tags": ["阅读进度", "目录", "锚点", "高亮"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一篇长文阅读页：顶部 3px 阅读进度条（随滚动增长）；右侧（桌面端）悬浮目录，列出 5 个章节，当前阅读的章节高亮并有一条短竖线指示；点击目录项平滑滚动到对应章节；左侧是文章正文（5 段，每段有 h2 和一两个段落，行高 1.8，最大宽度 65ch）；移动端目录隐藏，改为顶部一条横向可滚的章节条。浅色纸张感背景。用 IntersectionObserver 做高亮。输出完整代码。",
      "note": "阅读进度 = scrollTop / (scrollHeight - innerHeight)。目录高亮用 IntersectionObserver 的 rootMargin 调一下即可。"
    },
    {
      "id": "scroll-05",
      "title": "横向滚动画廊 · 滚动变横向移动",
      "cat": "scroll",
      "type": "motion",
      "tags": ["横向滚动", "画廊", "滚动", "卡片"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个横向滚动画廊：外层是一个 300vh 高的容器（sticky 内层 100vh），滚动页面时内层被『钉住』，内容跟着竖向滚动量横向向左平移，展示 6 张作品卡片（渐变封面 + 标题 + 编号 01~06）；卡片进入视口中心时放大并高亮边框；容器首尾各有一句提示文字；如果浏览器支持 CSS scroll-driven animation（animation-timeline: scroll()）就优先用它，否则用 JS 的 scroll + transform 降级。输出完整代码。",
      "note": "横向滚动最关键的是 sticky 钉住的高度计算：横向总宽度减视口宽度。移动端记得给最小宽度别让卡片压扁。"
    },
    {
      "id": "style-01",
      "title": "液态玻璃风 · Glassmorphism 整站皮肤",
      "cat": "style",
      "type": "style",
      "tags": ["液态玻璃", "毛玻璃", "渐变", "皮肤"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套液态玻璃（Glassmorphism）风格的页面皮肤示例：背景是流动的紫粉橙渐变光斑（大模糊圆 + 缓慢动画）；上面放一组玻璃卡片（半透明白 + backdrop-filter: blur(20px) + 1px 半透明白描边 + 顶部高光 + 柔和投影）、一个玻璃导航胶囊、一个玻璃按钮和一个玻璃输入框。正文用白色，标题加粗。要求：1. 所有玻璃元素只用在控件和卡片上，正文保持实色或高对比；2. 不支持 backdrop-filter 或 prefers-reduced-transparency 时降级为半不透明实色；3. prefers-reduced-motion 时停止背景动画。输出完整代码。",
      "note": "玻璃皮肤的核心：背景够花、玻璃够淡、文字够实。别把正文也设成半透明，可读性会崩。"
    },
    {
      "id": "style-02",
      "title": "新粗野主义 · Neo-brutalism 皮肤",
      "cat": "style",
      "type": "style",
      "tags": ["新粗野主义", "撞色", "粗描边", "硬阴影"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套新粗野主义（Neo-brutalism）风格页面：亮米黄底 + 黑色粗描边（2.5px）+ 纯黑硬阴影（6px 6px 0 #000）+ 高饱和撞色块（亮黄、亮蓝、亮粉、亮绿），标题用超大粗黑体，按钮/卡片/标签/输入框都同一个风格；卡片悬停时整体位移到阴影位置；背景可以加一层淡淡的点阵或网格纹理。做一个卡片 + 按钮 + 标签 + 输入框 + 一句大标题的组件展示页。输出完整代码。",
      "note": "新粗野主义就三件事：粗描边、硬阴影、撞色。所有阴影都不要模糊，颜色只用纯色。"
    },
    {
      "id": "style-03",
      "title": "苹果极简风 · 大留白 + 细腻阴影",
      "cat": "style",
      "type": "style",
      "tags": ["苹果风", "极简", "留白", "细腻"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套苹果官网味道的极简页面：大量留白、黑白灰为主 + 一个蓝色强调、大标题用 clamp(2.5rem, 6vw, 4.5rem) 粗体字、副标题灰色 1.4 倍行高、圆角 18px 卡片、非常细腻的多层阴影（0 1px 2px + 0 12px 32px 低透明度）、按钮是胶囊或小圆角；滚动时内容区块做轻微的视差或渐显，导航是毛玻璃吸顶的细条。放一个产品首屏 + 三张产品卡片 + 一句 slogan 就够了。输出完整代码。",
      "note": "苹果味的关键是：少、空、细。阴影要非常淡、按钮别用大渐变、字体粗细对比要明显。"
    },
    {
      "id": "style-04",
      "title": "暗黑高级感 · 深色 + 微光边框",
      "cat": "style",
      "type": "style",
      "tags": ["暗黑", "深色", "微光", "玻璃"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套暗黑高级感页面：#0a0a0f 深色背景、顶部一层很淡的紫蓝径向光、卡片 #141419 底 + 1px rgba(255,255,255,.08) 边框、悬停时边框亮起一道细的渐变描边（用 mask 或伪元素做）、按钮是亮紫渐变实底、文字 #f2f2f7 / 次要文字 #8b8b99。放一段首屏文案 + 三张发光边框卡片 + 一个毛玻璃导航。所有颜色写成 CSS 变量方便换主题，支持 prefers-reduced-motion。输出完整代码。",
      "note": "暗黑风最忌纯黑 #000 配纯白 #fff，用 #0a0a0f 和 #f2f2f7 会柔和很多。发光边框用渐变 + mask-composite 实现最正。"
    },
    {
      "id": "style-05",
      "title": "新中式国风 · 宣纸 + 朱红 + 衬线",
      "cat": "style",
      "type": "style",
      "tags": ["国风", "新中式", "宣纸", "朱红"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一套新中式风格的页面：米白宣纸底（叠一层很淡的噪点纹理或纸纹渐变）、深墨色文字、朱红 #c8322b 作强调色、宋体/衬线标题、细线和印章方形小元素、圆角很小的卡片（4~8px）；放一个首屏（大留白标题 + 红色小印章 + 一句副标题）和 3 张内容卡片 + 一个描边按钮。留白要多，不要渐变和多余阴影；卡片悬停时只加深描边或轻微上移。输出完整代码。",
      "note": "新中式的分寸：宣纸底、朱红点缀、衬线字、方印章。别加太多，不然容易变成老气的活动海报。"
    },
    {
      "id": "apple-01",
      "title": "苹果风首屏 · 大标题 + 双 CTA + 产品居中",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "首屏", "大标题", "留白"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件（内联 CSS 和 JS，不引入第三方库，双击就能预览）做一个苹果官网产品页味道的首屏 Hero。要求：1. 白底（可一键切到黑底），字体栈 -apple-system, BlinkMacSystemFont, Helvetica Neue, PingFang SC，大标题 font-weight 700、letter-spacing -0.03em、font-size clamp(2.4rem, 6vw, 4.2rem)；2. 内容从上到下居中排列：橙色小标签『全新』→ 大标题（产品名）→ 灰色副标题一句卖点 → 两个并排 CTA（蓝色 #0071e3 实底胶囊『立即购买』+ 蓝色文字链接『了解更多 ›』）→ 一大块产品视觉（用纯 CSS 渐变 + 圆角矩形画一台手机，不用图片）；3. 整屏留白充足，左右边距至少 8vw，元素间距 20px 以上；4. 大标题与产品图入场时淡入上浮 24px（错开 120ms），支持 prefers-reduced-motion；5. 小于 600px 时字号和按钮自动缩小。输出完整代码，并在末尾注释标出可替换的产品名、卖点和颜色变量。",
      "note": "苹果首屏的公式：一句小标签 + 一句大标题 + 一句卖点 + 两个链接式按钮（蓝实底 + 蓝文字带 ›）+ 一张大产品图。留白给够，别放多余装饰。"
    },
    {
      "id": "apple-02",
      "title": "苹果风产品落地页 · 整页模板",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "落地页", "整页", "产品页"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一整页苹果官网风格的产品落地页（以一款无线耳机为例）。结构：1. 顶部 44px 高的细导航（毛玻璃吸顶，左边产品名、右边 4 个链接 + 一个蓝色胶囊『购买』）；2. 首屏：小标签 + 超大标题 + 一句卖点 + 两个 CTA + 产品主视觉（用纯 CSS 画耳机充电盒）；3. 三个特性区块，图文左右交替（用 CSS 渐变插画代替图片），每块滚动进入视口时淡入上浮；4. 一段四列参数表（续航 / 降噪 / 重量 / 防水），细线分隔；5. 浅灰 #f5f5f7 页脚：多列链接 + 版权行。全站黑白灰 + #0071e3 一个强调色，大留白，标题 letter-spacing -0.02em；支持 prefers-reduced-motion，小于 800px 时图文改为上下堆叠。输出完整代码并用注释分段标注。",
      "note": "苹果长页的节奏是『一屏只说一件事』：首屏卖感觉，三段特性各讲一个点，参数表收尾。想换产品只改文案和两块渐变插画。"
    },
    {
      "id": "apple-03",
      "title": "苹果风毛玻璃导航 · 吸顶细条 + 全宽下拉",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "导航栏", "毛玻璃", "吸顶"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果官网风格的毛玻璃吸顶导航栏。要求：1. 高度 48px，背景 rgba(251,251,253,.8)，backdrop-filter: saturate(180%) blur(20px)，底边 1px rgba(0,0,0,.08)；2. 左侧一个极简圆点 Logo，中间 5 个 12px 链接（商店 / Mac / iPad / iPhone / Watch），hover 变 #0071e3，右侧搜索和购物袋小图标；3. 点击『商店』从导航底边滑出一个通栏全宽下拉面板：同样的毛玻璃底 + 向下柔和阴影，里面 4 列链接（每列一个灰色小标题 + 3 条 12px 链接），过渡 240ms cubic-bezier(.22,1,.36,1)，点其他区域或按 Esc 收起；4. 小于 768px 时链接收成汉堡按钮，点开为全屏抽屉菜单；5. 不支持 backdrop-filter 时降级为实色 #fbfbfd。输出完整代码。",
      "note": "关键数字：高度 44–52px、链接 12px、模糊 20px + saturate(180%)、底色 80% 不透明。下拉用贴住导航底边的通栏面板，比居中大卡片更有苹果味。"
    },
    {
      "id": "apple-04",
      "title": "苹果风胶囊按钮 · 主蓝实底 + 文字箭头链接",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "按钮", "胶囊", "CTA"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果官网风格的按钮组件展示页，分白底和黑底两块区域，每块里展示：1. 主按钮：蓝色 #0071e3 实底胶囊（border-radius 999px，文字白色 600，hover #0077ed，active #0060c0 且 scale(.97)），并提供小 / 中 / 大三种尺寸（padding 5px 13px / 8px 18px / 11px 26px）；2. 描边胶囊按钮（1px #0071e3，透明底，hover 淡蓝底）；3. 纯文字链接按钮『了解更多 ›』（#0071e3，hover 时下划线从左滑入）；4. 禁用态（#e8e8ed 底 + #a1a1a6 字）和加载态（圆点 spinner + 文字变『处理中…』，点击后 1.5 秒恢复）；5. 所有按钮加 focus-visible 的 2px 蓝色外圈，过渡 180ms ease，深色区域主色换成 #2997ff；6. 标题用 12px 等宽小字标注每一组的用途。输出完整代码，颜色写成 CSS 变量。",
      "note": "苹果按钮只有两种：蓝色实底胶囊和蓝色文字 + ›。尺寸靠 padding 控制，别加渐变、别加阴影，focus 外圈要留出来。"
    },
    {
      "id": "apple-05",
      "title": "苹果风横滑产品条 · 灰底卡片 + 圆形箭头",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "卡片", "横滑", "产品条"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果商店风格的横向产品条。要求：1. 浅灰 #f5f5f7 背景，顶部一行：左边大标题『选购新品 ›』+ 副标题，右边两个 32px 白底圆形箭头按钮（带细阴影）；2. 下方横向滚动容器：scroll-snap-type: x mandatory、隐藏滚动条、每张卡片宽 240px、白底、圆角 20px、内边距 16px，卡片内容从上到下：104px 高的产品图（用 CSS 渐变块 + emoji 代替）、名称 15px 600、副文 12px #6e6e73、价格 12px 『¥1899 起』；3. 卡片悬停上浮 4px 并加深阴影，点击左右箭头 scrollBy 一张卡片的宽度（平滑滚动），滚到两端时对应箭头变灰禁用；4. 放 6 张卡片，让最后一张在首屏被裁掉一半，暗示可以横滑；5. prefers-reduced-motion 时滚动改为瞬间。输出完整代码。",
      "note": "苹果 Store 横滑流的精髓：浅灰卡片不抢戏、卡片比容器宽一点暗示可滑、箭头是白底圆形带阴影。scroll-snap 一定要加，停下来刚好对齐。"
    },
    {
      "id": "apple-06",
      "title": "苹果风巨型页脚 · 多列链接 + 法律条款",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "页脚", "多列", "法律条款"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果官网风格的巨型页脚。要求：1. 浅灰 #f5f5f7 底，内边距上下 40px、左右 8vw；2. 顶部面包屑『商店 › 选购 AirPods』12px #6e6e73，下面 1px #d2d2d7 分隔线；3. 中间 5 列链接：选购 / 服务 / 账户 / 关于 / 商务，每列一个 12px 600 #1d1d1f 的列标题 + 5 条 12px #424245 的链接，hover 出现下划线；4. 底部 1px #d2d2d7 分隔线 + 两行 11px 小字：第一行版权声明，第二行用竖线分隔的法律链接（隐私政策 | 使用条款 | 销售政策 | 网站地图），链接 hover 变 #1d1d1f；5. 小于 768px 时 5 列改为手风琴折叠（点击列标题展开 / 收起），带箭头旋转动画。输出完整代码。",
      "note": "苹果页脚 = 信息密度高但字号小：5 列 12px、链接灰黑、分隔线极细，底部再用竖线串一行法律链接。别加图标和大按钮。"
    },
    {
      "id": "apple-07",
      "title": "苹果风滚动叙事 · 大图 sticky + 逐词点亮",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "滚动", "sticky", "逐词点亮"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果发布会风格的滚动叙事页。要求：1. 页面分左右两栏：左栏内容滚动，右栏一张 position: sticky; top: 20vh 的产品大图卡片（纯 CSS 渐变，圆角 24px），随滚动进度 scale 从 0.85 放大到 1 并轻微旋转 -4deg → 0；2. 左栏三段超大文案（每段一行 48px 粗体，例如『钛金属。』『轻，186 克。』『续航，30 小时。』），每段进入视口时逐词从透明度 0.2 点亮到 1（把文字拆成 span，用 IntersectionObserver + requestAnimationFrame 根据滚动进度设置每个词的 opacity）；3. 最后一段下面跟一个 0 → 186 的数字滚动计数器；4. 页面顶部一条 2px 的滚动进度条（蓝渐变）；5. prefers-reduced-motion 时全部直接点亮、不做缩放。输出完整代码。",
      "note": "苹果发布会页面的核心是『滚动即翻页』：一侧固定大图，一侧逐段亮起文字。IntersectionObserver + requestAnimationFrame 就够，不用引滚动库。"
    },
    {
      "id": "apple-08",
      "title": "苹果发布会开场 · 线稿 Logo + 字距揭幕",
      "cat": "apple",
      "type": "style",
      "tags": ["苹果风", "开场动画", "发布会", "线稿"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个苹果发布会风格的 3.5 秒黑底开场动画（全屏覆盖层，结束后淡出露出下面的示例页面）。节奏：1. 中央先出现一个细白线描边的方形 Logo（用 SVG path，stroke-dasharray 从 400 到 0 描边绘制 1.4s，同时带一圈很淡的蓝紫径向光晕）；2. Logo 画完后光晕扩散、Logo 淡出；3. 一行白字『2027 春季发布会』逐字出现（每个字延迟 40ms），整体 letter-spacing 从 0.3em 收拢到 0.08em；4. 字下方一条 1px 细线从中间向两边展开到 280px；5. 最后整体淡出，右下角常驻『点击跳过 ›』，点击或按 Esc 立刻跳到最终帧；6. 字体 -apple-system / PingFang SC，字重 600，缓动统一 cubic-bezier(.22,1,.36,1)；prefers-reduced-motion 时直接显示最终帧。输出完整代码。",
      "note": "苹果开场就三个动作：线稿描出来、光晕散开、字距收拢。总时长别超过 4 秒，缓动统一用 cubic-bezier(.22, 1, .36, 1)。"
    },
    {
      "id": "ecom-01",
      "title": "电商商城首页 · 搜索栏 + 轮播 Banner + 商品流",
      "cat": "ecom",
      "type": "page",
      "tags": ["电商", "首页", "商品卡", "轮播"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个电商商城首页（移动端优先，桌面时居中 960px）。包括：1. 顶部：Logo + 圆角搜索框（占位符『搜索商品』）+ 购物车图标（带数量角标）；2. 分类图标行：6 个圆形渐变底 emoji + 名称；3. 自动轮播 Banner：3 张渐变彩色海报，每 3.5 秒切换，底部有指示点，可点击左右箭头手动切换；4. 限时秒杀条：红字标题 + 时:分:秒倒计时 + 横滑 3 个商品小卡；5. 推荐商品双列瀑布流：商品图（纯 CSS 渐变 + emoji 代替）、两行截断标题、红色价格（¥ 符号小、数字大）+ 划线原价、『已售 1.2 万件』小字，卡片圆角 12px 白底轻微阴影；6. prefers-reduced-motion 时停掉轮播。输出完整代码，并把商品数据写成可替换的 JS 数组。",
      "note": "电商首页的三板斧：搜索框、轮播 Banner、双列商品流。红色价格 + 划线原价 + 销量小字，是最省事的『电商感』。"
    },
    {
      "id": "ecom-02",
      "title": "商品详情页 · 大图 + 规格选择 + 吸底购买栏",
      "cat": "ecom",
      "type": "page",
      "tags": ["电商", "详情页", "规格", "购买"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个商品详情页（以一款无线降噪耳机为例）。要求：1. 顶部毛玻璃返回栏（‹ 返回、标题、分享、购物车）；2. 上方 4:3 商品大图区（纯 CSS 渐变 + 产品插画），下面 4 个缩略图，点击切换主图配色；3. 价格区：现价 ¥399 红色大字 + 原价 ¥599 划线 + 红底折扣标签『立省 ¥200』，右侧『已售 2.3 万』；4. 两行商品标题 + 四个卖点小标签（包邮 / 7 天无理由 / 正品险 / 次日达）；5. 规格选择：颜色 3 个胶囊、版本 2 个胶囊，选中态红边 + 淡红底；6. 底部固定购买栏：购物车图标（带角标）、数量步进器、『加入购物车』浅橙描边按钮、『立即购买』红橙渐变按钮；点击加购后角标 +1 并弹出 Toast，未选规格时先提示。小于 700px 时全宽显示。输出完整代码。",
      "note": "详情页重点是价格层次和规格选中态：现价大、原价划掉、折扣标签红底；规格用胶囊而不是下拉框，手机上更好点。"
    },
    {
      "id": "ecom-03",
      "title": "限时秒杀活动页 · 倒计时 + 抢购进度条",
      "cat": "ecom",
      "type": "page",
      "tags": ["电商", "秒杀", "倒计时", "促销"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个『限时秒杀』促销活动页：1. 顶部深红 → 橙的渐变头图，标题『双旦狂欢 · 限时秒杀』，下面一组翻页式倒计时（时 / 分 / 秒三个黑底圆角数字块，每秒更新，JS 计算到今晚 24 点，归零后停在 00:00:00）；2. 三个锚点 tab：正在疯抢 / 即将开抢 / 已结束（当前项红色加下划线）；3. 秒杀商品列表（4 个）：左侧商品图（渐变 + emoji）、右侧标题、『秒杀价 ¥59』红色大字 + 原价划线、已抢进度条（红色渐变条 + 浅红底 + 『已抢 82% · 仅剩 18 件』文字）；4. 每个商品右侧『马上抢』红橙胶囊按钮，点击后按钮变灰『已抢光』；5. 页面背景浅黄 #fff7e8，头图加一点斜向条纹或半透明圆形装饰。输出完整代码，倒计时截止时间和商品数组写成可替换常量。",
      "note": "促销页靠三样东西撑气氛：渐变大头图、翻页倒计时、红色进度条。倒计时归零要能停住，别出现负数。"
    },
    {
      "id": "ecom-04",
      "title": "购物车与结算 · 数量步进器 + 合计联动",
      "cat": "ecom",
      "type": "page",
      "tags": ["电商", "购物车", "结算", "步进器"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个购物车页面：1. 顶部标题『购物车（3）』+ 右侧『管理』；2. 3 个商品行：圆形勾选框（选中蓝底白勾）、商品图（渐变 + emoji）、两行标题 + 规格小灰字、单价、数量步进器（− 数量 +，数量为 1 时减号禁用）；3. 优惠券行『🎟 优惠券：满 300 减 30 ›』；4. 底部吸底结算栏：全选勾选框、合计金额（红色大字，实时计算勾选商品的总价）、『去结算（2）』红橙渐变胶囊按钮（未勾选任何商品时变灰禁用）；5. 每行右上角或侧滑可删除，删除时该行高度收起的动画；6. 用 JS 数组存购物车数据，任何勾选、步进、删除都调同一个 render() 重绘。输出完整代码。",
      "note": "购物车交互的核心是『联动』：勾选、步进器、合计、结算按钮数量要一起变。用数组状态 + 一个 render() 重绘最省事。"
    },
    {
      "id": "ecom-05",
      "title": "支付成功页 · 打勾动画 + 订单卡片 + 推荐",
      "cat": "ecom",
      "type": "page",
      "tags": ["电商", "支付成功", "订单", "反馈"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做下单成功页：1. 居中的绿色 #34c759 圆形成功图标，内部白色打勾用 SVG 描边动画画出（stroke-dasharray 0.5 秒）+ 一圈扩散的淡绿光环（animation 循环两次）；2. 大字标题『支付成功』+ 小字『订单号 202612301428 · 预计 12 月 31 日送达』；3. 一张订单卡片（折叠状态显示 1 个商品缩略图 + 共 2 件 + 实付 ¥328，点击可展开显示商品明细、运费、优惠、实付四行）；4. 两个按钮：『查看订单』描边胶囊 +『继续逛逛』蓝底 #0071e3 胶囊；5. 下方『猜你喜欢』横滑 4 个商品小卡；6. 整页白底，最大宽度 420px 居中。输出完整代码，订单号、商品与金额写成可替换常量。",
      "note": "支付成功页别只放一句『成功』：打勾动画 + 可展开的订单卡片 + 两个下一步按钮，用户才不会迷路。"
    },
    {
      "id": "resume-01",
      "title": "极简单页简历 · 头像 + 时间线 + 技能条",
      "cat": "resume",
      "type": "page",
      "tags": ["简历", "极简", "时间线", "技能条"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一份极简风格的个人简历单页（以产品经理为例）：1. 顶部：圆形头像（纯 CSS 渐变 + 姓氏首字）、姓名 30px 粗体、职位与一句话简介、一排联系方式小字（邮箱 / 电话 / GitHub / 城市）；2. 左侧栏（1/3 宽）：技能条（技能名 + 数值 + 0–100% 灰底蓝条进度条，进入视口时宽度动画展开）、语言、证书；3. 右侧主栏（2/3 宽）：工作经历时间线（竖线 + 圆点节点 + 公司 / 职位 / 时间 / 3 条带数字成果的描述）、项目经历 2 条、教育背景；4. 右上角『打印 / 存为 PDF』按钮，点击触发 window.print()，并写 @media print 隐藏按钮和背景色、A4 一页；5. 白底深灰字，强调色 #2563eb，圆角 8px，间距宽松；小于 760px 时变单列。输出完整代码，个人信息用可替换占位符。",
      "note": "简历第一原则是『打印出来也好看』：经历用真实数字（提升 30%、服务 10 万用户），再加 @media print 隐藏按钮和背景。"
    },
    {
      "id": "resume-02",
      "title": "开发者终端风简历 · 命令行 + 等宽字体",
      "cat": "resume",
      "type": "page",
      "tags": ["简历", "程序员", "终端", "等宽"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个程序员终端风格的在线简历：1. 整页深色 #0d1117 底 + 等宽字体（ui-monospace, Consolas, monospace），顶部窗口栏左上角红黄绿三个圆点 + 标题『zhangsan@resume: ~/portfolio』；2. 模拟命令行依次输出：$ whoami → 姓名与职位；$ cat skills.txt → 每行技能名 + 字符进度条 [█████████░] 90%；$ ls projects/ → 项目名列表（点击某一行展开一句项目描述）；$ contact → 邮箱 / GitHub / 电话；3. 每行打字机式出现（每行约 120ms，右上角有『跳过动画』按钮，prefers-reduced-motion 直接全显）；4. 用 #58a6ff 蓝做命令、#39d353 绿做结果、#e3b341 黄做技能、#ff7b72 粉做项目箭头，底部一个闪烁光标；5. 右上角一个『切换浅色』按钮。输出完整代码。",
      "note": "程序员简历用终端风很有记忆点：whoami / skills / projects / contact 四段就够，别真做成命令行解析器。打字机动画记得给跳过按钮。"
    },
    {
      "id": "resume-03",
      "title": "创意作品集主页 · 大字排版 + 项目色块网格",
      "cat": "resume",
      "type": "page",
      "tags": ["简历", "作品集", "设计师", "大字"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个创意设计师的作品集主页：1. 首屏超大姓名（clamp(3rem, 11vw, 7rem)，字重 800，两行排开，其中一个字用橙色强调），右上角两行小字『品牌设计师 · 5 年经验 / 邮箱』；2. 作品网格：CSS Grid 3 列（其中一张跨 2 行、一张跨 2 列），共 4 张圆角 14px 的渐变色块卡片，每张左上角小字『类目 / 年份』，左下角项目名，右下角 ↗ 箭头；3. 鼠标悬停时卡片色块 scale(1.03)、箭头向右上移动，项目名用 mix-blend-mode: difference 做反色；4. 背景米白 #f4f1ec，文字近黑 #111，卡片间隙 10px，节奏紧凑；5. 页面滚动进入时卡片依次淡入上浮（间隔 60ms）。输出完整代码。",
      "note": "设计师作品集靠大字和色块取胜：姓名要大、项目图要整块铺。mix-blend-mode: difference 让文字在任何色块上都看得清。"
    },
    {
      "id": "resume-04",
      "title": "时间线简历 · 中轴节点 + 滚动推进",
      "cat": "resume",
      "type": "page",
      "tags": ["简历", "时间线", "节点", "滚动"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个『人生时间线』风格的个人简历页：1. 左侧固定窄栏：渐变圆形头像 + 姓名 + 职位 + 两个按钮『下载简历』（实底）『联系我』（描边）；2. 右侧主体：页面正中一条 2px 竖线，随页面滚动用 JS 动态把线填充为橙色 #ff6b35（滚动到哪里填到哪里）；3. 时间线上 6 个节点（2016 入学 → 2019 实习 → 2020 毕业 → 2021 入职 → 2023 晋升 → 2026 现在），每个节点一个圆点 + 左右交替的白色卡片（年份等宽橙字 + 标题 + 两行描述），卡片滚入视口时从所在侧滑入淡显；4. 背景米白 #fbf7f2，卡片圆角 12px 柔和阴影；5. prefers-reduced-motion 时所有节点直接显示、不做滑入。输出完整代码，时间线数据用数组存。",
      "note": "时间线适合经历跳跃、转行的人：把每段经历讲成一个节点，滚动到才出现，读者会顺着往下看。"
    },
    {
      "id": "resume-05",
      "title": "A4 可打印简历 · 纸面预览 + 存为 PDF",
      "cat": "resume",
      "type": "page",
      "tags": ["简历", "A4", "打印", "PDF"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一页『能打印成真 A4 纸』的简历：1. 深灰画布背景中间放一张 210mm × 297mm 的白色『纸』，带柔和投影，纸顶部一条 6px 的品牌色 #0f766e 横条；2. 纸内两栏：左栏 33% 放照片占位块、联系方式、技能、教育；右栏 67% 放英文姓名大字、职位、一句简介、3 段工作经历（每段：公司 · 职位 左对齐，时间右对齐；下面用 ul 列 2 条成果）、项目经历；3. 写 @media print：隐藏画布背景和『下载 PDF』按钮、去掉阴影、纸宽 100%、设置 -webkit-print-color-adjust: exact 保留颜色、用 @page { size: A4; margin: 0 }；4. 右上角固定一个『下载 PDF』按钮，点击调用 window.print() 并弹出小提示『在打印窗口里选择另存为 PDF』；5. 整页黑灰 + #0f766e 一个强调色，字体用 Georgia / 宋体 搭配无衬线小字。输出完整代码。",
      "note": "可打印简历的关键是 @media print：尺寸用 mm、颜色用印刷保留属性、按钮隐藏。浏览器打印窗口的『另存为 PDF』就是最顺手的导出。"
    },
    {
      "id": "festival-01",
      "title": "抖音爆款 · 3D 旋转粒子圣诞树（Canvas）",
      "cat": "festival",
      "type": "motion",
      "tags": ["圣诞树", "3D", "粒子", "抖音爆款", "飘雪"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件（内联 CSS 和 JS，不引用任何第三方库）做一个抖音很火的『3D 旋转发光粒子圣诞树』全屏动画，双击就能打开。要求：1. 黑色/深蓝夜空背景，带一层很淡的蓝紫径向光晕和 130 颗随机闪烁的星星；2. 用 Canvas 2D 手写 3D 透视投影：生成一棵由 1400 个发光粒子组成的圆锥形圣诞树（沿螺旋线排列，半径随高度减小，约 7 圈），每个点绕 Y 轴持续旋转（每帧约 0.004 弧度），每帧按 z 深度从远到近排序绘制，并用透视系数缩放大小与亮度（远的更小更暗）；3. 粒子颜色按高度渐变：底部青绿、中部翠绿、顶部金黄，用 shadowBlur 做辉光；4. 树顶一颗五角星（Path 画出 10 个顶点 + 发光光晕 + 轻微摆动）；5. 树上挂 32 个彩色灯球（红、金、蓝、粉，按相位周期性明暗闪烁）；6. 飘雪：150 个雪花粒子从顶部缓慢飘落并左右摇摆；7. 树下用白色发光字写『Merry Christmas』（字距 0.28em）再加一行小字『2026 · 圣诞快乐』；8. 监听 resize 适配窗口与 devicePixelRatio，prefers-reduced-motion 时只画一帧静态画面；9. 帧率不够时自动把粒子数降到 900。输出完整代码，末尾注释可改颜色、粒子数、转速。",
      "note": "抖音那棵树的三个要素：发光粒子圆锥 + 绕轴旋转的透视感 + 飘雪和星星。不用 Three.js，Canvas 2D 自己算 (x/z) 透视就够；粒子别超过 2000，手机才不卡。"
    },
    {
      "id": "festival-03",
      "title": "圣诞雪夜贺卡 · 点击拆信 + 飘雪祝福",
      "cat": "festival",
      "type": "motion",
      "tags": ["圣诞节", "贺卡", "雪花", "互动"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个圣诞贺卡互动页：1. 深蓝渐变夜空背景，底部白色雪地弧线 + 3 棵深色松树剪影，空中有 80 片大小不一的雪花缓缓飘落并左右摇摆（CSS animation 或 Canvas 均可）；2. 页面中央一个红色信封：信封正面红色渐变、顶部金色火漆印章（圆形 + ✦）、封口处一个向下折的三角形翻盖；3. 信封里插着一张露出一半的白色信纸，上面写着『亲爱的朋友：圣诞快乐！愿你所愿皆所得』和署名，信纸顶部有一个 ❄ 小图标；4. 点击信封时：翻盖向上翻开（rotateX 过渡 0.6s），信纸往上滑出 40px 并放大 1.05，同时从信封口喷出 30 个红绿金彩色纸屑（CSS 动画随机方向落下）；5. 再次点击可以折回去；6. 底部一行小字『点击信封 · 打开祝福』，prefers-reduced-motion 时不做动画、直接显示打开状态。输出完整代码。",
      "note": "贺卡类页面的核心是『拆』这个动作：信封 → 信纸滑出 → 飘雪。改个名字和祝福语就能发给对象或同事。"
    },
    {
      "id": "festival-04",
      "title": "跨年倒计时烟花 · 翻页数字 + Canvas 烟花",
      "cat": "festival",
      "type": "motion",
      "tags": ["跨年", "倒计时", "烟花", "Canvas"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个跨年倒计时页面：1. 深蓝夜空背景 + 76 颗闪烁星光，顶部小标题『距离 2027 元旦还有』；2. 中央四格等宽翻页数字块『天 : 时 : 分 : 秒』（黑金渐变圆角方块 + 金色发光数字 + 翻页动画，JS 每 200ms 校准一次）：目标固定为本地时间 2027-01-01 00:00:00，最后一秒正好是 2026-12-31 23:59:59；剩余时间用 Math.ceil(ms/1000) 向上取整避免提前归零；『天』永远显示，时/分/秒始终在 00–23 / 00–59 / 00–59 内（绝不能出现 24 时或 33 时），超过一天的剩余时间必须拆成『天 + 小时』；数字下方一行小字明确标出『目标 2027-01-01 00:00:00 · 最后一秒 2026-12-31 23:59:59』；3. 归零瞬间：倒计时隐藏，中央显示大号『2027』，标题切换为『2027 新年快乐』，底部文案从『2026 → 2027 · 一起跨年』切换为『Happy New Year 2027』并触发一轮烟花齐放；4. Canvas 2D 烟花：每 760ms 自动发射一枚火箭（带尾迹），到达高点后炸开 54–76 个带拖尾的粒子，受重力和阻力影响并渐隐，用 globalCompositeOperation='lighter' 叠加发光和爆炸光环；点击屏幕任意位置立即在点击处炸开一朵 58 粒子的烟花；5. 底部小字『点击任意位置 · 放一朵烟花』；6. prefers-reduced-motion 时只显示静态倒计时与一帧烟花；目标时间写在可替换常量里。输出完整代码。",
      "note": "倒计时最容易翻车的两点：时位永远不要超过 23（超过一天要拆成『天 + 小时』），最后 1 秒要用 Math.ceil 向上取整，不能提前显示 00:00:00。烟花则靠粒子的初速度、重力、阻力和拖尾渐隐，再用 lighter 叠加发光。"
    },
    {
      "id": "ppt-01",
      "title": "个人会议汇报 PPT · 进展 / 数据 / 计划",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "个人汇报", "周会", "周报"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份个人会议汇报 PPT（优先输出可下载的 .pptx 文件；如果你的环境不能生成文件，就用单个 HTML 文件做成 16:9 幻灯片，每页 1280×720，左右方向键翻页，右下角带页码）。主题：个人周会 / 月度汇报，共 8 页：1. 封面（标题『2026 年 12 月个人工作汇报』+ 姓名 + 部门 + 日期）；2. 一页总览（4 个 KPI 数字卡：本周完成 3 项 / 计划完成率 83% / 进行中 2 项 / 需协调 1 项）；3. 本周完成（3 条，每条：事项 + 结果数字）；4. 关键数据（一张柱状图 + 一句结论）；5. 遇到的问题（2 条：问题 + 我的解决方案）；6. 需要的支持（最多 2 条，写清楚要找谁要什么）；7. 下周计划（3 条，带优先级 P0/P1/P2）；8. 结尾页『谢谢，请指正』。风格：白底 + 蓝色 #2563eb 强调色，标题 28pt、正文 16pt，每页不超过 40 个字，留白充足。最后再给我 3 条演讲提示。",
      "note": "个人汇报 PPT 只讲三件事：做完了什么、卡在哪、下周做什么。每页只放一个观点，数字比形容词有说服力。"
    },
    {
      "id": "ppt-02",
      "title": "培训讲义 PPT · 学习目标 + 知识点 + 练习",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "讲义", "培训", "讲师"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份讲师用的培训讲义 PPT（优先 .pptx，否则用单个 HTML 文件做成 16:9 可翻页幻灯片）。主题：『用户增长的 3 个杠杆』，共 10 页：1. 封面（课程名 + 讲师 + 时长 60 分钟）；2. 学习目标（3 条，用『学完你能…』句式）；3. 目录（3 个模块 + 时间分配）；4–8. 每个模块 1–2 页：概念一句话解释 + 一个真实案例 + 一张对比图或示意图，页脚标出『本页要点』；9. 课堂练习（一个小组讨论题 + 5 分钟计时提示）；10. 总结页（3 条要点回顾 + 课后作业）。风格：左侧深绿竖条 #0f766e 当章节标识，正文区米白底 #fbfaf6，标题 30pt、正文 18pt，重点词加粗变色，每页右下角标页码；每一页的备注里写 2–3 句讲师口播稿。",
      "note": "讲义 PPT 是给讲师用的：每页一个知识点 + 一个案例 + 一句要点。把口播稿写进备注区，照着念就能开讲。"
    },
    {
      "id": "ppt-03",
      "title": "简历型个人介绍 PPT · 名片 + 经历 + 数据",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "简历", "面试", "个人介绍"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份求职面试用的个人介绍 PPT（优先 .pptx，否则用单个 HTML 文件做成 16:9 可翻页幻灯片）。共 7 页：1. 封面：左侧深蓝渐变面板放姓名、求职岗位『高级产品经理』、一句话定位 + 联系方式；2. 个人名片页：圆形头像占位 + 3 个关键词标签 + 一页纸简介；3. 工作经历时间线（3 段，每段：公司 · 职位 · 时间 · 1 条量化成果）；4. 核心能力（4 个能力，每个配一句证据）；5. 代表项目（1 个大项目：背景 → 我的动作 → 结果三个数字）；6. 数据成绩页（3 个大数字，如 月活 +42%、续费率 +18%、服务 200+ 商户）；7. 结尾页『期待与您共事』+ 联系方式。风格：深蓝 #1e3a8a + 浅蓝渐变、白色卡片、无衬线字体，每页信息不超过 3 个层级；备注里写 30 秒一页的口播词。",
      "note": "面试用的简历 PPT 不是把简历贴上去：一页一个卖点，用数字和作品说话。7 页刚好讲 5 分钟。"
    },
    {
      "id": "ppt-04",
      "title": "教学课件 PPT · 导入 + 讲解 + 例题 + 作业",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "课件", "教学", "课堂"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份小学五年级数学课堂课件 PPT（优先 .pptx，否则用单个 HTML 文件做成 16:9 可翻页幻灯片）。主题『三角形的面积』，共 9 页：1. 封面（课题 + 年级 + 授课人）；2. 情境导入（一个生活问题 + 一张图）；3. 复习旧知（长方形面积公式）；4. 探究新知（把两个完全一样的三角形拼成平行四边形，配 3 步分解图）；5. 得出公式：S = ah ÷ 2，大字号展示，并解释为什么要 ÷2；6. 例题讲解（底 6cm 高 4cm，完整计算过程）；7. 随堂练习 2 题（一题基础、一题易错）；8. 易错提醒（底和高要对应）；9. 课堂小结 + 作业。风格：明亮的浅黄底 #fffdf6，橙色 + 绿色 + 蓝色点缀，标题 36pt、正文 20pt，每页字少图大，重点数字用色块标出。",
      "note": "课堂课件的节奏是『导入 → 探究 → 例题 → 练习 → 小结』。每页字少一点、图大一点，坐后排的学生才能看清。"
    },
    {
      "id": "ppt-05",
      "title": "会议主持 PPT · 议程 + 时间盒 + 决议",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "开会", "议程", "例会"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份会议主持用的 PPT（优先 .pptx，否则用单个 HTML 文件做成 16:9 可翻页幻灯片），用于 45 分钟的『Q1 产品评审会』。共 6 页：1. 封面：会议名称 + 日期时间 + 地点 / 线上链接 + 参会人；2. 会议目标（1 句话 + 3 个预期产出）；3. 议程页：4 个议题，每个带时间盒（10:00 目标对齐 5min / 10:05 方案评审 20min / 10:25 风险讨论 10min / 10:35 决议与待办 10min）；4–5. 议题详情页 2 页（每页：背景 1 句 + 需要决策的问题 1 个 + 3 个选项对比表）；6. 决议与待办页（表格：事项 / 负责人 / 截止时间 / 状态）。风格：深色 #141826 底 + 琥珀色 #f59e0b 点缀，标题 28pt、正文 16pt，每页只放一个议题；备注里写清每个环节的主持话术和时间提醒。",
      "note": "开会 PPT 的作用是把会开完：先写目标，再排时间盒，最后一定有一页『谁在什么时候前做什么』。"
    },
    {
      "id": "ppt-06",
      "title": "项目总结 PPT · 目标回顾 + 数据 + 复盘",
      "cat": "ppt",
      "type": "page",
      "tags": ["PPT", "项目总结", "复盘", "汇报"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我做一份『Q4 增长中台项目总结』复盘 PPT（优先 .pptx，否则用单个 HTML 文件做成 16:9 可翻页幻灯片）。共 10 页：1. 封面：项目名 + 汇报人 + 日期 + 一句话结论；2. 一页结论（🟢 达成状态 + 3 个关键数字）；3. 目标回顾：立项时定的 3 个目标 vs 实际达成（对比表格 + 达成率）；4. 关键数据：2 张图表（用户增长曲线、功能交付数）；5. 做了什么：里程碑时间线（4 个节点）；6. 亮点（2 条，每条配数据）；7. 不足与原因（3 条，用『现象 → 根因』两列写）；8. 经验沉淀（可复用的 2 条方法）；9. 下一步计划（3 条，带负责人和时间）；10. 结尾页『Q&A』。风格：深色 #0f172a 底 + 靛蓝 #818cf8 点缀，数字用等宽大字，每页标题就是一句结论。",
      "note": "项目总结不是流水账：先给结论，再拿数据对目标，最后写清经验与下一步。每页标题写成一句结论，只看标题也能懂。"
    },
    {
      "id": "icon-01",
      "title": "SVG 线性图标库 · 24 网格 + 2px 描边",
      "cat": "icon",
      "type": "component",
      "tags": ["图标", "SVG", "线性", "图标库"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个线性 SVG 图标库展示页。要求：1. 手写 12 个常用图标：菜单、搜索、首页、用户、设置、心形、星标、铃铛、邮件、下载、播放、对勾——统一 viewBox 0 0 24 24、fill none、stroke currentColor、stroke-width 2、stroke-linecap round、stroke-linejoin round；2. 浅灰底 #f6f7fb，6 列 × 2 行卡片网格，每张白色圆角卡片：中间 26px 图标 + 下方 8px 英文名；3. 鼠标悬停卡片：图标变蓝 #2563eb、卡片描边变蓝并上浮 2px；点击卡片复制该图标的完整 SVG 代码并弹出 Toast『已复制 ✓』；4. 顶部标题栏『线性图标库』+ 参数徽章『24×24 · stroke 2 · currentColor』；5. 颜色用 currentColor，方便在父元素改色。输出完整代码。",
      "note": "线性图标整齐的秘诀：统一 24 网格、2px 描边、圆角端点。复制代码时带上 viewBox，插到哪里都不变形。"
    },
    {
      "id": "icon-02",
      "title": "动态图标按钮 · 悬停与点击状态微动效",
      "cat": "icon",
      "type": "component",
      "tags": ["图标", "动效", "按钮", "微交互"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一组带微动效的图标按钮（深色 #0f1320 底，3 列 × 2 行网格），6 个按钮各演示一种状态切换，全部可点击：1. 菜单按钮：三条横线点击后中间线消失、上下两条旋转成 X（transform 过渡 240ms），再点变回；2. 播放 / 暂停按钮：三角形与两条竖线交叉淡入淡出；3. 点赞按钮：心形点击后放大 1.25 再回弹，同时头顶冒出 2 圈小圆环扩散消失；4. 下载按钮：箭头向下平移 4px 再回到原位，底部横线亮起；5. 铃铛按钮：点击后左右抖动 ±12° 三次；6. 加载按钮：圆环持续旋转（1s linear infinite）。每个按钮 56px 圆形（#171c2e 底、1px rgba(255,255,255,.08) 边框），hover 时底色变亮、图标变主题色并放大 1.08；下方 9px 小字标出交互说明；过渡 200ms ease；prefers-reduced-motion 时去掉动画只留状态切换。输出完整代码。",
      "note": "微动效的关键是『快而准』：200–240ms 的过渡、3–6px 的位移、1.2 倍以内的缩放。一个按钮只做一件事，别叠超过两个动作。"
    },
    {
      "id": "icon-03",
      "title": "图标搜索面板 · 搜索 + 分类 + 一键复制",
      "cat": "icon",
      "type": "component",
      "tags": ["图标", "搜索", "面板", "复制"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个图标选择器面板（居中一张 560px 宽的白色圆角卡片，背景 #eef1f7）：1. 顶部搜索框（🔍 图标 + 输入框），输入时实时过滤图标（按名称和分类匹配，不区分大小写）；2. 分类 tab：全部 / 箭头 / 通讯 / 媒体 / 系统，点击切换；3. 图标网格 6 列 × 4 行：每格 44px，内放 20px 线性 SVG 图标，鼠标悬停时蓝底描边并在上方浮出气泡『点击复制』；4. 用 JS 数组存 24 个图标（name / category / svg path），页面加载时渲染；5. 点击任意图标 → 复制它的 <svg> 代码到剪贴板，底部显示『已复制 home.svg ✓』，左下角显示最近使用的一个图标；6. 搜索无结果时显示空状态『没有找到相关图标』。输出完整代码。",
      "note": "图标选择器的体验公式：能搜、能分类、点一下就复制。把图标放在一个数组里，搜索和分类都只是 filter，逻辑非常简单。"
    },
    {
      "id": "icon-04",
      "title": "可复用图标组件 · Web Component 封装",
      "cat": "icon",
      "type": "component",
      "tags": ["图标", "组件", "Web Component", "封装"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件演示一个可复用的图标组件：1. 用 customElements.define 注册 <ui-icon name=\"star\" size=\"24\" color=\"currentColor\" stroke=\"2\">，内部维护 10 个图标的 SVG path 字典（home / search / user / heart / star / bell / mail / download / check / settings）；2. 组件内部创建 SVG 并把 size、color、stroke 属性映射到 width/height、颜色、stroke-width，用 observedAttributes + attributeChangedCallback 让属性修改实时生效；3. 演示区：左边深色代码面板展示 3 种用法（默认尺寸 / size 32 color 橙色 / stroke 1.5 细线），右边白底预览区对应渲染三行图标；4. 再加一排 6 个不同尺寸（12/16/20/24/32/48）的同一图标，展示缩放不失真，鼠标悬停时图标变主色；5. 底部一行说明『使用 currentColor，可继承文字颜色』。输出完整代码并注释添加新图标的步骤。",
      "note": "把 SVG 图标做成组件，比每次都复制一段 svg 干净得多：一个 name 换图标，size 和 color 当属性传。observedAttributes 让属性修改实时生效。"
    },
    {
      "id": "icon-05",
      "title": "App 图标组件 · 渐变底 + 高光 + 同色投影",
      "cat": "icon",
      "type": "component",
      "tags": ["图标", "App 图标", "渐变", "组件"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一面 App 图标展示墙：1. 浅灰 #f1f3f8 背景，3 列 × 2 行共 6 个图标（相机、音乐、笔记、天气、日历、钱包），每个图标 96px × 96px、border-radius 24px、下方 10px 名称；2. 每个图标用不同的双色渐变底（例如相机橙 → 粉、音乐紫 → 蓝、天气蓝 → 青），中间放一个 40px 的 emoji 或白色线性 SVG 图标；3. 用 ::before 加一层从左上到透明的白色渐变高光（opacity .4），::after 加底部内阴影，做出 iOS 图标的立体感；4. 投影用 0 14px 26px -10px 与主色相同的半透明颜色；5. 鼠标悬停时图标上浮 4px、放大 1.04 并加深投影；点击图标把它的 CSS 渐变代码复制到剪贴板并提示『已复制 ✓』；6. 副标题用等宽小字写出关键参数。输出完整代码。",
      "note": "App 图标的高级感来自四层：双色渐变底、左上角白色高光、底部内阴影、同色投影。圆角用 24px 左右（约 25%），太大了像胶囊。"
    },
    {
      "id": "util-01",
      "title": "一键复制按钮 · Clipboard API + 降级 + Toast 反馈",
      "cat": "utility",
      "type": "code",
      "tags": ["一键复制", "Clipboard", "Toast", "工具函数"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件写一个『一键复制』的完整示例（内联 CSS 和 JS，不引库）：1. 中间一张卡片，卡片里放一个代码块（pre，深色底 #0f1220、圆角、可滚动，里面是一段 4 行的安装命令和一小段 JSON），代码块右上角一个小的『复制』按钮；2. 卡片下面再放一个主按钮『📋 复制全部内容』；3. 写一个 copyText(text) 工具函数：优先用 navigator.clipboard.writeText，失败或浏览器不支持时降级为创建隐藏 textarea + select + document.execCommand('copy')，统一返回 Promise（true / false）；4. 复制成功：按钮文案变成『已复制 ✓』并变绿，1.5 秒后恢复原样；同时屏幕底部中间滑出一条深色圆角 Toast『已复制到剪贴板』，1.4 秒后淡出；5. 复制失败：按钮变红显示『复制失败』，Toast 显示『请手动选中文字复制』；6. 连续点击只保留一个 Toast，不要叠加；7. 按钮高度至少 44px，手机上也好点。输出完整代码，并注释 copyText 的降级逻辑。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "navigator.clipboard 只在 https 或 localhost 下可用，本地双击打开会失败，所以要保留 execCommand 降级；复制后一定要给反馈，用户才知道成功了。"
    },
    {
      "id": "util-02",
      "title": "防抖 & 节流 · debounce / throttle 实时搜索对比",
      "cat": "utility",
      "type": "code",
      "tags": ["防抖", "节流", "搜索", "性能优化"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个『防抖 vs 节流』可视化演示（内联 CSS 和 JS，不引库）：1. 顶部一个搜索框（placeholder 写『快速输入：苹果』），下面左右两个并排面板：左边『防抖 300ms · 已发请求 N 次』，右边『节流 300ms · 已发请求 M 次』；2. 手写两个工具函数：debounce(fn, delay) 和 throttle(fn, interval)（throttle 用时间戳实现，两者都保留 this 和参数，debounce 带 cancel 方法）；3. 搜索框的 input 事件同时触发两个版本：各自累计次数，并在面板里显示最近一次『请求』的关键词（从 10 条假数据里 filter 出匹配项显示 2 条，没匹配显示『无结果』）；4. 底部一条 600px 宽的时间轴：每次请求在轴的当前位置打一个紫点（防抖）或蓝点（节流），最多保留 24 个点；5. 最下面两张小说明卡：防抖 = 停止输入后再执行，适合搜索框、表单校验；节流 = 固定间隔最多执行一次，适合滚动、resize、拖拽；6. 浅色背景，紫色 #6d3bf5 强调色。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "搜索框用防抖（等用户停手再发请求），滚动和 resize 用节流（固定频率执行）；debounce 返回的函数记得带 cancel，组件卸载时用得上。"
    },
    {
      "id": "util-03",
      "title": "localStorage 封装 · 过期时间 + JSON + 命名前缀",
      "cat": "utility",
      "type": "code",
      "tags": ["localStorage", "缓存", "过期时间", "工具函数"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件写一个带过期时间的 localStorage 工具并配上演示（内联 CSS 和 JS，不引库）：1. 先写 storage 对象：set(key, value, ttlSeconds)、get(key, defaultValue)、remove(key)、keys()、clear()；所有 key 自动加前缀 app:；存进去的值包成 {v: 原值, e: 过期时间戳或 null}；get 时如果 e 已过期要自动 remove 并返回 defaultValue；读写都用 try/catch 包住（隐私模式可能抛错）；2. 演示一：一张『每日福利』卡片，按钮『🎁 领取今日福利』，点击后写入一条 10 秒过期的记录，按钮变灰显示倒计时『10s 后可再领』并逐秒递减，到 0 恢复可点；3. 演示二：一个输入框 + 『保存（不过期）』按钮，可以写自定义 key；4. 底部一个表格实时列出 localStorage 里所有 app: 开头的键：Key、值（截断 24 字）、剩余有效期（每 500ms 刷新，过期显示已过期）；5. 每行右侧一个删除按钮；6. 浅色卡片设计。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "localStorage 只能存字符串，对象要先 JSON.stringify；加统一前缀方便一次清空，带过期时间适合存登录态、优惠券、一次性提示。"
    },
    {
      "id": "util-04",
      "title": "随机密码生成器 · 长度滑杆 + 强度条 + 一键复制",
      "cat": "utility",
      "type": "code",
      "tags": ["密码生成", "crypto", "强度", "工具"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个随机密码生成器（内联 CSS 和 JS，不引库）：1. 深色渐变背景（#0d1020 → #171b33），中间一张玻璃质感卡片；2. 顶部一个只读密码框（等宽字体 24px、字距 2px、青色 #5eead4），右侧『📋 复制』按钮（复制成功变『已复制 ✓』）；3. 一条长度滑杆 8–32（默认 16），右侧显示当前数字；4. 四个开关：大写字母 A-Z、小写字母 a-z、数字 0-9、符号 !@#$%^&*，至少保留一项（关到最后一个时禁止关闭并抖动提示）；5. 用 crypto.getRandomValues 取随机数（不要用 Math.random），每种选中的字符集至少取 1 个，最后用 Fisher-Yates 洗牌打乱；6. 强度条：按长度和字符种类估算熵（bits = 长度 × log2(字符集大小)），分 弱 / 中 / 强 / 极强 四档（红、黄、绿、青），下方小字『约需 X 年才能暴力破解』（按每秒 100 亿次估算）；7. 底部一个『✨ 重新生成』按钮，打开页面和每次改选项时自动生成。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "密码必须用 crypto.getRandomValues 而不是 Math.random；每种字符集至少取一个再洗牌打乱，才不会出现有符号但没数字的情况。"
    },
    {
      "id": "util-05",
      "title": "金额格式化工具 · 人民币大写 + 千分位 + 百分比",
      "cat": "utility",
      "type": "code",
      "tags": ["人民币大写", "千分位", "金额", "工具函数"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件写一个金额格式化演示（内联 CSS 和 JS，不引库）：1. 写 3 个工具函数：formatMoney(n) 返回千分位 + 两位小数（支持字符串和负数，如 16800.5 → 16,800.50）、toRMB(n) 人民币大写（支持到万亿，正确处理零和整：0 → 零元整，10 → 壹拾元整，100800.05 → 壹拾万零捌佰元零伍分，100000000 → 壹亿元整）、toPercent(part, total, digits) 百分比；2. 页面顶部一个大输入框（默认 16800.5），下面三张结果卡片实时更新：『千分位』显示 ¥16,800.50，『人民币大写』显示 壹万陆仟捌佰元伍角整，『占比』显示它占 200000 的百分比；3. 大写卡片右下角有『复制』按钮；4. 结果下方一排快捷金额按钮：0.01、10、100、1000.1、16800.5、100800.05、1234567890.12，点击填入输入框；5. 输入非法字符时输入框变红并显示『请输入有效数字』；6. 浅色背景 + 白色卡片 + 琥珀色强调。输出完整代码，toRMB 要能通过上面所有边界用例。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "人民币大写的坑在『零』的合并和『整』的处理：先处理小数部分，整数部分按 4 位一节（亿 / 万）转换，低位节不足千位时前面补零；财务、发票、合同都用得上。"
    },
    {
      "id": "util-06",
      "title": "拖拽排序列表 · HTML5 Drag & Drop + 触摸 + 自动保存",
      "cat": "utility",
      "type": "code",
      "tags": ["拖拽", "排序", "Drag", "交互"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个可拖拽排序的待办列表（内联 CSS 和 JS，不引库）：1. 6 张待办卡片，每张：左侧拖拽手柄 ⠿、序号 1–6、标题（买咖啡豆 / 写周报 / 回复邮件 / 订机票 / 备份照片 / 交水电费）；卡片白底、圆角 12px、悬停有投影；2. 用 HTML5 原生拖拽实现排序：draggable 的 dragstart / dragover / drop / dragend，拖动中卡片半透明（opacity .4），经过其他卡片时用 getBoundingClientRect 判断鼠标在中线上面还是下面，实时把卡片插入到正确位置（insertBefore 移动 DOM 节点），放下后重新计算序号；3. 触摸设备用 pointerdown / pointermove / pointerup 也能拖：卡片跟随手指 translate 移动，其他卡片实时让位；4. 排序结果写入 localStorage，刷新页面顺序不变；5. 顶部右侧一个『重置顺序』小按钮；6. 拖动时禁止选中文字（user-select: none）。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "HTML5 拖拽在手机上不生效，所以要补一套 pointer 事件；判断插到前面还是后面，看指针相对目标卡片中线（top + height / 2）的位置就行。"
    },
    {
      "id": "util-07",
      "title": "JSON 格式化工具 · 美化 / 压缩 / 语法着色 / 错误定位",
      "cat": "utility",
      "type": "code",
      "tags": ["JSON", "格式化", "校验", "工具"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个 JSON 在线工具（内联 CSS 和 JS，不引库）：1. 左右分栏各占一半：左边 textarea 输入框（等宽字体 12px，高度撑满），右边 pre 结果区（深色代码块 #0f1220，带语法着色：key 紫色、字符串绿色、数字蓝色、布尔和 null 橙色）；2. 顶部工具栏：『格式化』『压缩』『复制』『清空』四个按钮，以及缩进选择（2 空格 / 4 空格 / Tab）；3. 点『格式化』用 JSON.parse 校验：成功则按所选缩进 JSON.stringify 输出并着色，同时右上角显示『✓ 合法 JSON · 字符 128 · 行 8 · 键 5』；失败则右侧显示红色错误条『第 X 行第 Y 列：Unexpected token…』，并按错误信息里的 position 换算行列；4. 『压缩』输出一行紧凑 JSON；『复制』按钮复制成功变『已复制 ✓』；5. 输入框默认填入一段 3 层嵌套的示例 JSON（含数组、布尔、null、中文）；6. 浅色页面外壳 + 深色结果区。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "JSON.parse 的报错信息里带 position，可以用它换算行列给用户定位；着色只要在 stringify 的结果上用正则给 key、字符串、数字套 span，别自己手写解析器。"
    },
    {
      "id": "util-08",
      "title": "日历组件 · 月视图 + 今天高亮 + 选日期 + 节日角标",
      "cat": "utility",
      "type": "code",
      "tags": ["日历", "月视图", "日期", "组件"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个月视图日历组件（内联 CSS 和 JS，不引库）：1. 白色圆角卡片，7 列网格；顶部一行：‹ 上一月、居中年月标题『2026 年 12 月』、下一月 ›，右侧一个『今天』按钮；2. 星期表头：一 二 三 四 五 六 日（周一开头，周六周日的字用紫色）；3. 固定 6 行 × 7 列日期：本月日期正常显示，上月 / 下月补齐的日期淡灰；今天用实心紫色圆底白字；选中的日期用 2px 紫色描边；4. 点击任意一天：选中它，卡片底部一行小字显示『已选：2026-12-30 星期三』；5. 节日角标：写死一个小对象（2026-12-31 跨年、2027-01-01 元旦 等），有节日的日期右上角加一个 6px 红色小圆点；6. 全部用 Date 手写计算，注意跨年、每月天数和闰年（2028 年 2 月 29 天）；7. 切换月份时保留选中的日期；8. 浅色背景，圆角格子，hover 有淡紫色底。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "月视图的核心是一行：const first = new Date(y, m, 1); const offset = (first.getDay() + 6) % 7; 然后 42 个格子从 1 - offset 开始排；周一开头时把 getDay() 的周日 0 挪到最后。"
    },
    {
      "id": "util-09",
      "title": "无限滚动加载 · IntersectionObserver + 骨架屏 + 到底提示",
      "cat": "utility",
      "type": "code",
      "tags": ["无限滚动", "IntersectionObserver", "加载更多", "列表"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个无限滚动列表页（内联 CSS 和 JS，不引库）：1. 页面中间一列卡片（最大宽度 460px），每张卡片：左侧 72×72 的渐变色封面块（按序号循环 6 套渐变）+ 右侧标题、一句摘要、日期；2. 用 60 条假数据（标题如『灵感碎片 #12』，摘要一句话），初始渲染 6 条；3. 列表底部放一个哨兵 div，用 IntersectionObserver（rootMargin 200px）监听：进入视口且不在加载中时，先显示 3 个骨架屏占位卡片，setTimeout 600ms 后移除并追加下 6 条；4. 显示进度『已加载 18 / 60 条』；5. 60 条加载完：断开 observer，把哨兵换成一行居中灰字『— 已经到底啦 —』；6. 加载中用 loading 标志位忽略重复触发；7. 页面右下角一个悬浮圆形按钮『↑』回到顶部（平滑滚动）；8. 浅色背景 + 柔和阴影卡片。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "别监听 scroll 事件算 scrollTop，容易卡；IntersectionObserver + 底部哨兵是最省事的写法，rootMargin 提前 200px 开始加载，体验更顺。"
    },
    {
      "id": "util-10",
      "title": "图片压缩工具 · Canvas 压缩 + 体积对比 + 下载",
      "cat": "utility",
      "type": "code",
      "tags": ["图片压缩", "Canvas", "上传", "FileReader"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个图片压缩工具（内联 CSS 和 JS，不引库）：1. 顶部一个虚线拖拽上传区（点击或拖入图片，input type=file accept=image/*，dragover 时高亮）；2. 选图后：FileReader 读成 dataURL → new Image → 画到 canvas → canvas.toBlob(cb, 'image/jpeg', quality) 压缩；3. 左右两张对比卡片：左边『原图』显示缩略图、文件名、原始宽高、原始体积；右边『压缩后』显示压缩图、宽高、压缩后体积，并用绿色大字显示『节省 72%』；4. 控制条：质量滑杆 0.1–0.95（默认 0.7，实时显示数值）、最大边长 300–2560px（默认 1920，超出等比缩小）、格式切换 JPEG / WebP；5. 右下角『⬇ 下载压缩后的图片』按钮（a 标签 download）；6. 没选图时页面上有一个『先用示例图试试』按钮：用 canvas 现画一张 1600×1000 的渐变色块图并用 toBlob 生成 File，自动跑一遍完整压缩流程（不依赖外部图片）；7. 浅色卡片设计。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "压缩三步：FileReader → Image → canvas.toBlob(quality)。toBlob 是异步的，要包成 Promise；导出 JPEG 前记得先铺一层白底，否则透明 PNG 会变黑。"
    },
    {
      "id": "util-11",
      "title": "随机抽奖转盘 · Canvas 绘制 + 缓动停止 + 不重复中奖",
      "cat": "utility",
      "type": "code",
      "tags": ["抽奖", "转盘", "Canvas", "随机"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个随机抽奖转盘（内联 CSS 和 JS，不引库）：1. 用 Canvas 2D 画一个直径 300px 的圆盘：8 个扇区，颜色按 红 / 橙 / 黄 / 绿 / 青 / 蓝 / 紫 / 粉 循环，扇区之间用 2px 白色分隔线；每个扇区中央沿半径方向旋转写上奖品名：一等奖、谢谢参与、二等奖、再来一次、三等奖、优惠券、谢谢参与、神秘周边；2. 圆盘正中一个白色圆形底座 + 红色圆形『抽奖』按钮（带投影，hover 放大 1.05）；3. 点击开始旋转：requestAnimationFrame + easeOutCubic 缓动，总时长 4 秒，旋转 5–7 圈 + 随机角度，最终角度必须让顶部指针落在某个扇区中心 ±30% 的范围内，保证指针指的奖品就是中奖结果；4. 抽完弹出结果弹窗：奖品图标 + 奖品名 + 『再抽一次』按钮，谢谢参与时文案换成『差一点点，再来一次吧』；5. 一个『不重复中奖』开关：打开后一、二、三等奖中过的扇区置灰并从候选里剔除，重新计算角度；6. 顶部小字『剩余机会：5 次』，抽完禁用按钮；7. 浅色背景，喜庆但不刺眼的红金配色。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "转盘的关键是『先定结果再算角度』：先随机选中奖扇区，再算出让该扇区中心对准顶部指针的最终角度；用 easeOutCubic 让最后几圈慢下来，才有转盘的手感。"
    },
    {
      "id": "util-12",
      "title": "颜色工具 · HEX ↔ RGB + WCAG 对比度 + 自动配色板",
      "cat": "utility",
      "type": "code",
      "tags": ["颜色", "HEX", "对比度", "调色板"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个颜色工具小面板（内联 CSS 和 JS，不引库）：1. 顶部一个 80px 高的圆角色块实时显示当前颜色，右边是原生 input type=color 取色器和一个 HEX 输入框（自动转大写，支持 3 位简写如 #f0a）；2. 写 4 个工具函数：hexToRgb(hex)、rgbToHex(r,g,b)、luminance(hex)（WCAG 相对亮度）、contrastRatio(hex1, hex2)；3. 下方三张结果卡片：RGB 值『rgb(109, 59, 245)』带复制按钮、HSL 值『hsl(256, 90%, 60%)』带复制按钮、对比度卡片显示『与白色对比 3.1:1 ✗』和『与黑色对比 6.8:1 ✓ AA』两个徽章（比值 ≥ 4.5 绿色 ✓ 通过 AA，否则红色 ✗）；4. 再往下『自动配色板』：根据当前颜色自动生成 5 个同色相不同明度的色块（从浅到深）+ 1 个互补色块（色相 +180°），每块下面写 HEX，点击色块复制并提示『已复制 ✓』；5. 输入非法 HEX 时输入框红框并保留上一个有效颜色；6. 浅色卡片布局。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "对比度公式：相对亮度 L = 0.2126R + 0.7152G + 0.0722B（RGB 要先做 sRGB 线性化），对比度 = (L亮 + 0.05) / (L暗 + 0.05)；做无障碍配色时拿它自查。"
    },
    {
      "id": "util-13",
      "title": "老网站兼容封装 · 命名空间 + IIFE + 交互补全",
      "cat": "utility",
      "type": "code",
      "tags": [
        "兼容",
        "命名空间",
        "IIFE",
        "嵌入",
        "重构"
      ],
      "tools": [
        "豆包",
        "Claude",
        "Codex",
        "Gemini",
        "Grok",
        "DeepSeek"
      ],
      "prompt": "你是一位前端重构工程师。我会给你一段从别处复制来的 HTML / CSS / JS 效果代码（附在这段话后面；如果我没附，先问我要素材），请把它改造成『可以直接粘贴进任何已有网站、而且交互好用』的组件，并逐条说明你做了什么：1. 命名空间：给根节点加一个唯一 class（如 zy-xxx），所有 class 都改成 zy-xxx- 前缀，CSS 只写 class 和根节点后代选择器，绝不出现 *、body、html、h1、p、a 这类全局选择器，也不改原站的字体、背景、行高、box-sizing；2. 不冲突：颜色、圆角、间距、字号抽成 CSS 变量写在根节点上（如 .zy-xxx{--zy-main:#6d3bf5;--zy-radius:12px}），方便跟原站主题对齐；3. 不污染：JS 全部放进 (function(){ ... })() 立即执行函数，不开全局变量、不覆盖 window 上已有的方法，事件监听用 addEventListener，并提供一个 destroy 函数做清理；4. 零依赖：不引任何第三方库或字体 CDN，图标用内联 SVG 或 CSS 渐变；5. 交互优先：给所有可交互元素补全 hover（变色或上浮）、active（按下回弹）、focus-visible（键盘描边）、disabled、移动端触摸反馈，并在 prefers-reduced-motion 时停掉动画；6. 交付格式：输出三段带注释的代码——【样式】放 <head> 里或页面任意位置、【HTML】放到需要显示这个组件的位置、【脚本】放到 </body> 前，每段前面写清楚粘贴位置；最后用 5 行以内的清单说明：改了哪些 class 前缀、补了哪些交互、怎么改主题色。输出完整代码。",
      "note": "客户原来的网站往往又老又杂：先让 AI 做命名空间、IIFE、交互补全这三件事，代码才能安全贴进去；以后改主题色只动一个 CSS 变量。"
    },
    {
      "id": "frontend-01",
      "title": "登录表单 · 实时校验 + 提交三态",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "表单", "校验", "登录"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件（内联 CSS 和 JS，不引入第三方库）做一个可交互的登录表单，重点把前端校验写完整：1. 居中卡片（380px），Logo + 标题『欢迎回来』+ 邮箱、密码两个输入框 + 记住我复选框 + 主按钮『登录』+ 一键填充演示账号的小链接；2. 实时校验：邮箱失焦时用正则校验格式，密码少于 8 位时提示『密码至少 8 位』，错误信息显示在输入框下方 12px 红色小字，对应输入框描边变红；3. 输入中（input 事件）若已报错则即时重新校验，通过后立刻清除错误态；4. 密码框右侧放一个显示/隐藏密码的小眼睛按钮（aria-label 随之切换）；5. 提交时按钮进入 loading 态（转圈 + 文字『登录中…』并禁用点击），用 setTimeout 模拟 1.2 秒请求：校验通过则整张卡片切换为成功态『登录成功 ✓』，失败则顶部滑出一条错误提示；6. 表单用 form + novalidate，回车可提交；每个输入框都有关联的 label，focus-visible 有明显描边；7. prefers-reduced-motion 时去掉转圈动画。输出完整代码，并在 JS 里用注释标出校验规则在哪里改。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "校验规则集中在 validate() 一个函数里，改正则或长度限制只改那一处。提交态用 disabled + class 控制，接后端时把 setTimeout 换成 fetch 即可。"
    },
    {
      "id": "frontend-02",
      "title": "数据列表页 · 搜索 + 筛选 + 分页 + 空状态",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "列表", "分页", "筛选"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个后台风格的数据列表页（纯前端，用 JS 里 36 条假数据）：1. 顶部工具栏：搜索框（按姓名/邮箱实时过滤，输入防抖 200ms）、状态下拉筛选（全部/正常/停用）、排序下拉（按注册时间/按姓名）、右侧『新增』主按钮；2. 数据表格：勾选列、姓名（头像圆 + 名字）、邮箱、状态标签（绿『正常』/灰『停用』）、注册时间、操作列（编辑 / 删除文字按钮）；3. 表头点击可排序（升序 → 降序 → 取消，表头带 ↑↓ 指示）；4. 分页条：每页 8 条，显示『共 N 条 · 第 x / y 页』，上一页 / 下一页 + 页码按钮，筛选条件变化时回到第 1 页；5. 点删除弹出确认条『确定删除 张三？』（确定 / 取消），确认后该行带动画移除并更新分页；6. 筛选结果为空时显示空状态『没有找到数据』+『清空筛选』按钮；7. 全选复选框与行勾选联动，有选中时工具栏出现『已选 N 项 · 批量删除』；8. 响应式：小于 720px 时表格横向滚动。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "列表页的四件套是 search / filter / sort / page，全部放在一个 state 对象里，每次变化只做一次 filter → sort → slice → render。接后端时把假数据换成接口返回即可。"
    },
    {
      "id": "frontend-03",
      "title": "fetch 请求封装 · 超时 + 重试 + 统一错误",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "fetch", "请求封装", "重试"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 JavaScript 文件（ES Module，浏览器可直接用 script type=module 引入）写一个请求封装，不要依赖 axios：1. 导出 request(url, options)：自动拼 baseURL、自动加 JSON 请求头、把 GET 参数序列化到 querystring、用 AbortController 实现 10 秒超时；2. 响应统一处理：2xx 返回解析后的 JSON，非 2xx 抛出带 status、code、message 的 Error；401 时清掉本地 token 并派发一个 auth:expired 事件；3. 失败自动重试：仅对网络错误、超时、5xx 重试，最多 2 次，指数退避（300ms、900ms），4xx 不重试；4. 导出 get / post / put / del 简写方法；5. 支持在 options 里传外部 signal 取消（与超时 signal 合并）；6. 页面右侧附一个演示面板：三个按钮分别触发『成功请求』『404 错误』『超时后重试成功』，把每次请求的耗时与结果输出到页面日志区（用 mock 的 fetch 实现，不真实联网）；7. 代码带 JSDoc 注释，关键逻辑写中文注释。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "请求封装的三个要点：统一错误结构、超时、可控重试。重试只针对「可能恢复」的错误（网络、超时、5xx），4xx 重试没意义。把 baseURL 和 token 读取抽成常量，换项目只改这两行。"
    },
    {
      "id": "frontend-04",
      "title": "响应式卡片网格 · CSS Grid auto-fit + 容器查询",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "响应式", "Grid", "容器查询"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件演示一套响应式卡片网格布局（不用 JS，纯 CSS）：1. 12 张内容卡片（图标、标题、两行描述、底部标签），放在 .grid 容器里，用 grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr))，gap 20px，不写任何媒体查询就自动变列数；2. 用 container-type: inline-size 给外层容器加容器查询：容器宽度小于 520px 时卡片改为横向布局（图标在左、文字在右），大于时纵向；3. 顶部三个按钮：『桌面 1280』『平板 768』『手机 375』，点击后把预览容器宽度切换为对应值（用 CSS 变量 + transition 平滑过渡），直观看到列数变化；4. 卡片 hover 轻微上浮 + 阴影加深；5. 底部用等宽小字标注当前列数是怎么算出来的；6. 支持 prefers-color-scheme: dark 的深色变量。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "不用媒体查询的响应式网格就一行：repeat(auto-fit, minmax(min(260px, 100%), 1fr))。min(260px, 100%) 是为了防止手机上单列被撑破。容器查询则让卡片根据所在容器的宽度改变布局。"
    },
    {
      "id": "frontend-05",
      "title": "可访问弹窗组件 · 焦点陷阱 + ESC + 滚动锁",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "弹窗", "无障碍", "组件"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件写一个可复用的原生 JS 弹窗组件：1. 用 dialog 元素实现，showModal() 打开，点遮罩或 ✕ 关闭；2. 打开时自动聚焦第一个可交互元素，关闭后焦点回到触发按钮；3. 用 Tab / Shift+Tab 在弹窗内的可聚焦元素间循环（焦点陷阱），不允许跑到背景页面；4. ESC 关闭（监听 cancel 事件），关闭时恢复 body 滚动（记录原滚动位置，避免页面跳动）；5. 打开 / 关闭有 200ms 的淡入 + 缩放动画，prefers-reduced-motion 时移除动画；6. 弹窗加 role=dialog、aria-modal=true、aria-labelledby 指向标题；7. 页面里放 3 个按钮，分别打开『确认删除』『表单编辑』『长内容滚动』三种尺寸的弹窗做演示，长内容那个标题栏固定在顶部、内容区可滚动；8. 全部逻辑封装成一个 openDialog({ title, body, footer }) 函数，页面底部附一行用法注释。输出完整代码。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "弹窗最容易漏的三件事：焦点还回触发按钮、Tab 不跑到背景、关闭后页面滚动不跳。用原生 dialog + showModal 已经帮你做了大半（遮罩、ESC、焦点限制），剩下的是体验细节。"
    },
    {
      "id": "frontend-06",
      "title": "深浅色主题切换 · CSS 变量 + localStorage",
      "cat": "frontend",
      "type": "code",
      "tags": ["前端", "主题", "CSS 变量", "深色模式"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个演示页面，展示一套完整的深浅色主题切换方案：1. 所有颜色收敛为 :root 里的一组 CSS 变量（--bg / --surface / --text / --text-2 / --line / --accent / --shadow），浅色为默认，html[data-theme=dark] 里覆盖同名变量；2. 页面结构：顶栏（Logo + 一个 ☾/☀ 切换按钮 + 一个分段控件『跟随系统 / 浅色 / 深色』）+ 一张演示卡片（标题、正文、按钮、标签、输入框）方便看效果；3. 首次进入时读 localStorage，没有则看 matchMedia('(prefers-color-scheme: dark)')；选中『跟随系统』时监听系统主题变化实时切换；4. 切换时给 html 加一个 250ms 的过渡 class，避免闪烁；5. 所有颜色都来自变量，不要在组件里写死十六进制色值；6. 用 meta name=color-scheme 和 CSS color-scheme 让滚动条与表单控件也跟着变；7. 页面上用小字标注当前生效的主题来源。输出完整代码并注释如何把这些变量接入自己的项目。\n\n另外两条硬要求必须做到：A. 交互优先——鼠标悬停（变色或上浮）、按下（回弹）、键盘 Tab/Enter（focus-visible 描边）、手机触摸、禁用态都要有即时且明显的反馈；B. 兼容客户原有网站——所有 class 加 zy- 前缀，样式只写 class 选择器（不写 *、body、html、h1、p、a 这类全局选择器，不改原站的字体、背景、行高、box-sizing），颜色 / 圆角 / 间距用 CSS 变量定义在组件根节点上（方便跟原站主题对齐）；JS 全部包在 (function(){ ... })() 立即执行函数里，不向 window 挂变量、不覆盖原有方法、不引任何第三方库；输出时把「样式 <style>」「HTML 结构」「脚本 <script>」三段用注释分开，每段注明粘贴位置（<head> 里 / 页面任意位置 / </body> 前），并写明：直接复制这三段贴进任何已有网站（纯 HTML、jQuery、Bootstrap、Vue、React）都能正常工作。",
      "note": "主题切换不复杂：颜色全部走 CSS 变量，切换只改 html 上的 data-theme。三态（跟随系统 / 浅 / 深）比两态更专业，用 matchMedia 监听系统变化即可。"
    },
    {
      "id": "backend-01",
      "title": "RESTful 接口 · Node + Express 用户 CRUD",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "Node.js", "Express", "REST", "API"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用 Node.js + Express 写一个可直接运行的 RESTful 接口服务（单文件 server.js，依赖只有 express 和 cors），提供用户资源 CRUD：1. 数据先用内存数组 + 自增 id，结构 { id, name, email, role, createdAt }；2. 路由按 REST 约定：GET /api/users（分页 page、pageSize、按 name 搜索、按 role 筛选、按 createdAt 排序）、GET /api/users/:id、POST /api/users、PUT /api/users/:id、DELETE /api/users/:id；3. 统一响应格式 { code: 0, message: 'ok', data }，错误时 code 非 0 并带对应 HTTP 状态码（400 参数错、404 不存在、409 邮箱冲突、500 服务器错误）；4. 入参校验写成中间件 validateUser：name 必填 2–20 字，email 必须格式正确且唯一，role 只能是 admin 或 user，失败时返回所有字段的错误列表；5. 统一错误处理中间件 + 404 兜底 + 请求日志（方法、路径、耗时、状态码）；6. 附 curl 示例注释（至少 5 条：列表、详情、新建、修改、删除）。输出完整代码，并在开头注释 npm 安装命令与启动方式。",
      "note": "后端接口的骨架就是「路由 + 校验 + 统一响应 + 统一错误」。这四层搭好，加什么资源都只是换字段。响应格式定死 code / message / data，前端封装才好写。"
    },
    {
      "id": "backend-02",
      "title": "数据库表设计 · 商城用户 / 商品 / 订单",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "MySQL", "表设计", "SQL", "ER 图"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请帮我设计一个电商系统的 MySQL 表结构，并给出可直接执行的建表 SQL：1. 表：users（用户：手机号唯一、昵称、头像、密码哈希、状态、创建时间）、addresses（收货地址：user_id、收货人、电话、省市区、详细地址、是否默认）、products（商品：标题、副标题、主图、价格 DECIMAL(10,2)、库存、销量、状态上下架、分类 id）、product_skus（SKU：product_id、规格 JSON、价格、库存）、orders（订单：order_no 唯一、user_id、总金额、运费、实付、状态枚举 pending/paid/shipped/done/cancelled、地址快照 JSON、下单时间）、order_items（订单明细：order_id、product_id、sku_id、下单时标题与价格快照、数量、小计）、payments（支付流水：order_id、渠道、交易号、金额、状态、支付时间）；2. 每张表用 InnoDB、utf8mb4，主键 BIGINT 自增，金额字段统一 DECIMAL(10,2)，时间 DATETIME 默认 CURRENT_TIMESTAMP，需要时加 updated_at ON UPDATE CURRENT_TIMESTAMP；3. 外键关系用注释列出（不强制建物理外键，并说明为什么），为高频查询建索引：users(phone) 唯一、orders(user_id, created_at)、orders(order_no) 唯一、order_items(order_id)、products(category_id, status)；4. 每列写清 COMMENT；5. 最后给一段 mermaid erDiagram 的 ER 关系图，以及 3 条常用查询 SQL（用户订单列表、某商品销量排行、待支付订单）。输出完整代码与说明。",
      "note": "表设计的三个习惯：金额一律 DECIMAL 不用 float、订单要存地址与价格快照（用户改地址 / 改价不影响老订单）、为真实查询建联合索引而不是每列都建。ER 图用 mermaid 写在文档里，团队协作一眼就懂。"
    },
    {
      "id": "backend-03",
      "title": "JWT 登录鉴权 · 注册 / 登录 / 刷新 / 中间件",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "JWT", "鉴权", "登录", "中间件"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用 Node.js + Express 写一套完整的 JWT 登录鉴权示例（单文件，依赖 express、jsonwebtoken、bcryptjs），包含：1. POST /api/auth/register：校验邮箱格式与密码强度（≥8 位且含字母和数字），bcrypt 哈希存库（内存数组代替数据库），邮箱重复返回 409；2. POST /api/auth/login：校验账号密码，成功返回 { accessToken（15 分钟过期）, refreshToken（7 天过期） }，accessToken 里放 { sub: userId, role }，refreshToken 放进 httpOnly、SameSite=Strict 的 Cookie；3. POST /api/auth/refresh：从 Cookie 读 refreshToken 换新 accessToken，无效则 401 并清除 Cookie；4. POST /api/auth/logout：清 Cookie，并把该 refreshToken 记入黑名单（内存 Set）；5. auth 中间件：解析 Authorization: Bearer，验签失败与过期分别返回 401 和对应 code，通过后注入 req.user；requireRole('admin') 中间件做角色校验，普通用户访问返回 403；6. 提供 3 个受保护接口演示：GET /api/me、GET /api/admin/users（仅 admin）；7. 用注释写清「为什么 accessToken 放内存、refreshToken 放 httpOnly Cookie」以及生产环境要改的 SECRET、HTTPS、token 轮换；8. 文件末尾附测试用的 fetch 序列（注册 → 登录 → 带 token 访问 → 刷新）。输出完整代码。",
      "note": "双 token 方案的要点：短期 accessToken 给前端放在内存里、长期 refreshToken 放 httpOnly Cookie 防 XSS 偷走。这是教学级实现，上线要换密钥、走 HTTPS，并把 refreshToken 存进带过期时间的表来支持强制下线。"
    },
    {
      "id": "backend-04",
      "title": "文件上传接口 · 类型校验 + 大小限制 + 返回 URL",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "上传", "multer", "文件校验"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用 Node.js + Express + multer 写一个文件上传接口（单文件 server.js）：1. POST /api/upload，字段名 file，只允许 image/jpeg、image/png、image/webp 与 application/pdf，单文件最大 5MB，超出或类型不符返回 400 和中文错误信息；2. 用 multer.diskStorage 存到 uploads/ 目录，文件名用 时间戳 + 6 位随机数 + 原扩展名（不要用用户原始文件名，防止路径穿越），目录不存在时自动创建；3. 校验文件头魔数（读取前 8 个字节判断 PNG/JPEG/WEBP/PDF），伪造扩展名的文件直接删除并报错；4. 返回 { code: 0, data: { url: '/uploads/xxx.png', name, size, mime } }，并用 express.static 把 /uploads 暴露成可访问地址；5. 统一错误处理（把 multer 的 LIMIT_FILE_SIZE 等错误翻译成中文提示）；6. 附带一个单文件 HTML 上传演示页（拖拽区域 + 点击选择 + 用 XMLHttpRequest.upload.onprogress 做进度条 + 上传后预览图片），放在 public/ 下；7. 注释说明如何把本地存储换成 OSS / S3（只改 storage 一处）。输出完整代码。",
      "note": "上传接口的安全三件套：限制类型（不能只看扩展名，要看文件头）、限制大小、重命名文件。返回 URL 而不是文件内容，接口才轻。"
    },
    {
      "id": "backend-05",
      "title": "接口文档 · OpenAPI 3.0 + Markdown 速查表",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "接口文档", "OpenAPI", "Swagger"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请为「用户管理」接口写一份规范的接口文档，分两部分输出：第一部分 openapi.yaml（OpenAPI 3.0.3）：servers、tags、paths（GET /api/users 带分页参数 page/pageSize/search/role、GET /api/users/{id}、POST /api/users、PUT /api/users/{id}、DELETE /api/users/{id}）、每个接口的 summary、parameters、requestBody（用 components/schemas 引用 UserCreate、UserUpdate、User）、responses（200/400/404/409/500 都写清 schema）、securitySchemes 用 bearerAuth；第二部分 Markdown 速查表：接口总览表（方法 / 路径 / 说明 / 是否鉴权）、统一响应格式说明、错误码表（0 成功、40001 参数错误、40101 未登录、40401 不存在、40901 邮箱已存在、50000 服务器错误）、字段类型表、两条完整的请求 / 响应 JSON 示例（成功与失败）；要求示例中的字段名、类型与表结构一致，写清楚分页响应 { list, total, page, pageSize }。yaml 与 markdown 分别放在代码块里输出。",
      "note": "接口文档给前端看的就是三件事：路径、参数、响应示例。OpenAPI 写好后可以直接导入 Swagger UI / Apifox，Markdown 速查表适合贴进群公告。"
    },
    {
      "id": "backend-06",
      "title": "接口限流与缓存 · 防刷 + 内存缓存中间件",
      "cat": "backend",
      "type": "code",
      "tags": ["后端", "限流", "缓存", "中间件", "防刷"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用 Node.js + Express 写两个中间件并给出可运行的演示服务：1. rateLimit({ windowMs, max })：基于 IP + 路由的内存滑动窗口限流，窗口期内超过 max 次返回 429 并带 Retry-After 头与中文提示『请求太频繁，请 x 秒后再试』；每次响应带上 X-RateLimit-Limit / X-RateLimit-Remaining 头；用 setInterval 定期清理过期记录，防止内存泄漏；2. cache(ttlMs)：GET 请求结果的内存缓存中间件，命中直接返回（带 X-Cache: HIT），未命中执行下游并缓存（X-Cache: MISS），支持按路由传入不同 ttl，非 GET 请求跳过缓存；3. 演示接口：GET /api/products 模拟 300ms 延迟返回 20 条商品（用来体现缓存效果）、POST /api/orders 模拟写接口；4. 附一个单文件 HTML 压测演示页：三个按钮『连点 5 次』『连点 15 次（触发限流）』『清缓存后再请求』，把每次响应的状态码、耗时、X-Cache 值列成表格；5. 注释说明内存缓存与内存限流只适合单机，多实例要换 Redis（给出替换位置）。输出完整代码。",
      "note": "限流防刷、缓存提速，这两个中间件加起来 60 行就能写明白。单机内存方案用来学习刚好，多实例部署要换 Redis 或网关层限流。"
    },
    {
      "id": "deploy-01",
      "title": "部署到自己的域名 · GitHub Pages + DNS 解析 + HTTPS + 收录",
      "cat": "deploy",
      "type": "code",
      "tags": ["部署", "域名", "DNS", "HTTPS", "收录"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请给我一份「把静态网页部署到自己的域名、并被搜索引擎收录」的完整操作方案，按我能照着做的步骤输出（假设我买了一个域名、有一个 GitHub 账号、网页是纯静态 HTML）：1. 第一步建仓库：仓库名怎么起、把文件放进根目录、index.html 必须在根目录，给出完整 git 命令（git init → add → commit → branch -M main → remote add origin → push -u origin main）；2. 第二步开 GitHub Pages：Settings → Pages → Source 选哪个、分支和目录选什么，并在仓库根目录生成 CNAME 文件（内容就一行：你的域名）；3. 第三步 DNS 解析：用一张表格列出在域名服务商（阿里云 / 腾讯云 / Cloudflare）要添加的记录——4 条 A 记录，主机记录 @ 分别指向 185.199.108.153、185.199.109.153、185.199.110.153、185.199.111.153，一条 CNAME 记录 www 指向 你的用户名.github.io，TTL 600；写清「主机记录 @ 和 www 的区别」；4. 第四步开 HTTPS：等 CNAME 检测通过后勾选 Enforce HTTPS，说明证书签发一般要等几分钟到 24 小时；5. 第五步验证清单：nslookup 检查解析、curl -I 看 200 与 https、访问 www 和根域名都要能打开、检查 404 页面；6. 第六步提交搜索引擎收录：Google Search Console 与百度搜索资源平台提交站点及 sitemap.xml 的路径，以及 robots.txt 的最简写法（允许所有 + Sitemap 行）；7. 常见坑：CNAME 文件被覆盖、仓库名必须是 用户名.github.io 才能用根路径、自定义域名的 A 记录填错一条就打不开、GitHub Pages 在国内访问不稳时可改用 Cloudflare Pages 或 Vercel（说明迁移步骤）。请分步骤、带表格、每条命令都可复制。",
      "note": "按步骤照做：仓库 → CNAME → 4 条 A 记录 + 1 条 CNAME → 等解析 → 勾选 Enforce HTTPS → 提交搜索引擎收录。A 记录漏一条会打不开，证书没签完不要慌，等一会儿再刷新。"
    },
    {
      "id": "deploy-02",
      "title": "一次性落地页 · 搜索引擎收录友好（SEO 单页）",
      "cat": "deploy",
      "type": "code",
      "tags": ["部署", "落地页", "SEO", "收录", "JSON-LD"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单个 HTML 文件做一个「一次性落地页」并做好收录优化（目标是能被 Google / 百度收录）：1. 语义化结构：header + main + section + 唯一的 h1（带主关键词）+ 多个 h2 分节 + footer，每张图片有 alt，链接用可读锚文本；2. head 里写全：title（≤60 字符，品牌词 + 关键词）、meta description（≤150 字符）、canonical、viewport、lang=zh-CN、Open Graph 与 Twitter Card 标签、theme-color；3. 打 JSON-LD 结构化数据（WebPage + Organization 或 Person + FAQPage 三选二），FAQ 区用 details + summary 写 4 个问答，同时喂给 FAQPage；4. 页面内容：首屏大标题 + 一句话价值主张 + 主按钮；三张特性卡片；产品 / 服务介绍一段；价格表；FAQ 4 条；底部联系方式与地址；5. 性能：内联关键 CSS、图片写 width/height 防布局抖动、图标用内联 SVG、不引入任何第三方 JS；6. 同时输出两个文件：robots.txt（允许所有 + Sitemap 指向）和 sitemap.xml（单 URL 的 urlset，带 lastmod）；7. 最后附一份「上线后提交收录」清单（Google Search Console / 百度搜索资源平台 / Bing Webmaster 的提交入口与操作要点）。输出完整代码。",
      "note": "能被收录的落地页 = 语义化 HTML + 完整的 title/description/canonical + JSON-LD 结构化数据 + 有真实内容的 FAQ + robots.txt / sitemap.xml。全部写在一个文件里，上线爬虫就能读懂。"
    },
    {
      "id": "deploy-03",
      "title": "云服务器部署 · Nginx 反向代理 + HTTPS 证书",
      "cat": "deploy",
      "type": "code",
      "tags": ["部署", "Nginx", "服务器", "HTTPS", "Certbot"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请给我一份把 Node.js（或纯静态）网站部署到一台 Linux 云服务器（Ubuntu 22.04）的完整操作手册，按命令块输出：1. 准备：买服务器后安全组放行 80、443、22 端口，SSH 登录命令，创建非 root 用户并加入 sudo；2. 安装环境：apt update && apt install -y nginx git certbot python3-certbot-nginx，Node 用 NodeSource 安装 20 LTS，pm2 全局安装；3. 上传代码：git clone 到 /var/www/你的项目，npm ci --omit=dev，pm2 start 启动并 pm2 save && pm2 startup 开机自启；4. Nginx 配置：/etc/nginx/sites-available/你的域名 的完整配置片段——listen 80、server_name 根域名和 www、静态文件 root 与 try_files $uri $uri/ /index.html（SPA 回退）、/api 反向代理到 127.0.0.1:3000 并带 proxy_set_header、gzip on、静态资源长缓存；软链到 sites-enabled 后 nginx -t && systemctl reload nginx；5. HTTPS：certbot --nginx -d example.com -d www.example.com --agree-tos --redirect 自动签发与跳转，并用 certbot renew --dry-run 验证续期；6. 域名解析：DNS 控制台添加 A 记录（@ 和 www 指向服务器公网 IP），用 dig / nslookup 验证；7. 防火墙：ufw allow 'Nginx Full'、allow OpenSSH、ufw enable 的完整命令；8. 排查清单：nginx -t 报错、502 Bad Gateway、403 Forbidden、证书续期失败的常见原因与定位命令（systemctl status nginx、pm2 logs、journalctl -u nginx -n 50）。每条命令都要可复制，并在关键步骤后写「验证方法」。",
      "note": "上线一台服务器就五步：域名解析 → 装 Nginx → 反代到本地端口 → certbot 上 HTTPS → 防火墙放行。502 基本是应用没跑或端口不对，403 基本是目录权限或 index 文件缺失。"
    },
    {
      "id": "deploy-04",
      "title": "上线前检查清单 · 性能 + SEO + 可用性",
      "cat": "deploy",
      "type": "code",
      "tags": ["部署", "清单", "上线", "SEO", "工具页"],
      "tools": ["豆包", "Claude", "Codex", "Gemini", "Grok", "DeepSeek"],
      "prompt": "请用单文件 HTML 做一个「网页上线前检查清单」工具页（能勾选、能看进度）：1. 12 项检查分三组，每组 4 项——SEO（title ≤ 60 字符、meta description ≤ 150 字符、只有一个 h1、sitemap 与 robots 存在）、性能（图片有 width/height、首屏关键 CSS 内联、没有未压缩的大图、无阻塞第三方脚本）、可用性（https 正常、404 页面存在、手机 375px 无横向滚动、favicon 与 og:image 可访问）；2. 每项是复选框 + 标题 + 一句「怎么检查」的提示（如『浏览器控制台输入 document.title.length』）；3. 顶部进度条（0/12 → 完成度百分比）+ 一组统计数字（已通过 / 待处理）；4. 勾选状态存 localStorage，刷新不丢；5. 全部勾完时弹出庆祝动效（CSS 纸屑）并显示「可以上线了 🎉」；6. 每组用彩色左边框区分，深浅色都好看；7. 底部一个「复制检查报告」按钮，把当前勾选结果以 Markdown 列表复制到剪贴板。输出完整代码。",
      "note": "上线前照着这 12 条过一遍，能拦住 90% 的低级问题。清单工具本身存 localStorage，刷新不丢进度，团队值班谁检查都行。"
    }
  ]
};