// 把 data/prompts.js 生成「可持续运营」需要的静态内容页：
//   p/<id>.html      每条提示词的独立详情页（可被搜索引擎收录、可分享、带完整提示词与互动演示）
//   c/<cat>.html     每个分类的聚合页（内链到分类下所有提示词）
//   categories.html  全部分类总览
//   about.html       关于本站 + 常见问题（信任页）
//   sitemap.xml      全站 URL 地图（提交给搜索引擎）
// 用法：node scripts/build-pages.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SITE_URL, SITE_NAME, GITHUB_REPO, SUBMIT_URL } from './site-config.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const src = readFileSync(join(root, 'data', 'prompts.js'), 'utf8');
const sandbox = {};
new Function('window', src)(sandbox);
const DATA = sandbox.PROMPT_LIBRARY;
if (!DATA || !Array.isArray(DATA.prompts)) throw new Error('data/prompts.js 没有正确导出 PROMPT_LIBRARY');

const PROMPTS = DATA.prompts;
const CATS = DATA.categories;
const TYPES = DATA.types || [];
const CAT = new Map(CATS.map((c) => [c.id, c]));
const TYPE = new Map(TYPES.map((t) => [t.id, t]));
const VERSION = DATA.version || '1';
const UPDATED = DATA.updated || new Date().toISOString().slice(0, 10);

const SITE = SITE_URL.endsWith('/') ? SITE_URL : SITE_URL + '/';
const abs = (p = '') => SITE + String(p).replace(/^\/+/, '');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const flat = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const clip = (s, n) => {
  const t = flat(s);
  return t.length > n ? t.slice(0, n - 1) + '…' : t;
};
const jsonld = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

const typeOf = (p) => TYPE.get(p.type) || { id: p.type, name: p.type, icon: '✦' };
const catOf = (p) => CAT.get(p.cat) || { id: p.cat, name: p.cat, icon: '✦', desc: '' };

/* ---------- 公共片段 ---------- */
function header(depth) {
  return `<header class="ph"><div class="wrap ph-in">
  <a class="ph-brand" href="${depth}"><span class="ph-mark" aria-hidden="true">✦</span>织页<small>网页提示词库</small></a>
  <nav class="ph-nav" aria-label="主导航">
    <a href="${depth}">首页</a>
    <a href="${depth}categories.html">全部分类</a>
    <a href="${depth}about.html">关于本站</a>
    <a class="hide-m" href="${GITHUB_REPO}" target="_blank" rel="noopener">GitHub</a>
  </nav>
</div></header>`;
}

function footer(depth) {
  return `<footer class="pf"><div class="wrap pf-in">
  <p class="pf-brand">✦ 织页 · 把想要的网页，说给 AI 听</p>
  <nav class="pf-nav" aria-label="页脚导航">
    <a href="${depth}">首页</a>
    <a href="${depth}categories.html">全部分类</a>
    <a href="${depth}about.html">关于本站</a>
    <a href="${GITHUB_REPO}" target="_blank" rel="noopener">GitHub 仓库</a>
    <a href="${SUBMIT_URL}" target="_blank" rel="noopener">投稿提示词</a>
    <span>MIT License</span>
  </nav>
</div></footer>`;
}

function head({ title, desc, canonical, image, ld, depth }) {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${esc(SITE_NAME)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
${image ? `<meta property="og:image" content="${esc(image)}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0c0a13">
<link rel="icon" type="image/svg+xml" href="${depth}assets/favicon.svg">
<link rel="stylesheet" href="${depth}assets/pages.css?v=${VERSION}">
${ld ? `<script type="application/ld+json">${jsonld(ld)}</script>\n` : ''}</head>`;
}

function crumb(items) {
  return `<nav class="crumb" aria-label="面包屑">${items
    .map((it, i) => (it.href ? `<a href="${esc(it.href)}">${esc(it.name)}</a>` : `<b>${esc(it.name)}</b>`) + (i < items.length - 1 ? '<i>/</i>' : ''))
    .join('')}</nav>`;
}

/* ---------- 条目详情页 ---------- */
const COPY_SCRIPT = `<script>
(function () {
  var pre = document.getElementById('promptText');
  var btns = [].slice.call(document.querySelectorAll('[data-copy-btn]'));
  var toast = document.getElementById('toast');
  var timer;
  function flash(ok) {
    toast.textContent = ok ? '已复制提示词，去粘贴给 AI 吧' : '复制失败，请手动长按或拖选复制';
    toast.classList.add('show');
    clearTimeout(timer); timer = setTimeout(function () { toast.classList.remove('show'); }, 1800);
    if (!ok) return;
    btns.forEach(function (b) {
      if (!b.dataset.orig) b.dataset.orig = b.textContent;
      b.textContent = '已复制 ✓'; b.classList.add('ok');
      clearTimeout(b._t);
      b._t = setTimeout(function () { b.textContent = b.dataset.orig; b.classList.remove('ok'); }, 1600);
    });
  }
  function fallback() {
    var ta = document.createElement('textarea');
    ta.value = pre.textContent; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    ta.remove(); flash(ok);
  }
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(pre.textContent).then(function () { flash(true); }, fallback);
      } else fallback();
    });
  });
  var box = document.getElementById('demoBox'), fr = document.getElementById('demoFrame');
  function fit() { if (!box || !fr) return; var w = box.clientWidth; if (w) fr.style.transform = 'scale(' + (w / 640) + ')'; }
  fit(); window.addEventListener('resize', fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
})();
</script>`;

function relCard(p) {
  return `<a class="rel-card" href="${p.id}.html">
  <img src="../assets/previews/${p.id}.png?v=${VERSION}" alt="${esc(p.title)} · 效果预览" loading="lazy" width="640" height="400">
  <div class="rb"><h3>${esc(p.title)}</h3><p>${esc(clip(p.prompt, 44))}</p></div>
</a>`;
}

function promptPage(p) {
  const c = catOf(p);
  const t = typeOf(p);
  const url = abs('p/' + p.id + '.html');
  const img = abs('assets/previews/' + p.id + '.png');
  const desc = `${clip(p.prompt, 96)}（${c.name}类 · 附互动演示，复制给 AI 即可生成网页）`;
  const same = PROMPTS.filter((x) => x.cat === p.cat);
  const rel = same.filter((x) => x.id !== p.id).slice(0, 4);
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: abs('') },
          { '@type': 'ListItem', position: 2, name: c.name, item: abs('c/' + c.id + '.html') },
          { '@type': 'ListItem', position: 3, name: p.title, item: url }
        ]
      },
      {
        '@type': 'CreativeWork',
        name: p.title,
        description: clip(p.prompt, 240),
        url,
        image: img,
        inLanguage: 'zh-CN',
        keywords: (p.tags || []).join(','),
        isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: abs('') }
      }
    ]
  };
  const body = `${crumb([{ name: '首页', href: '../' }, { name: `${c.icon} ${c.name}`, href: `../c/${c.id}.html` }, { name: p.title }])}
<article>
  <header class="p-head">
    <div class="p-badges"><a class="badge cat" href="../c/${c.id}.html">${c.icon} ${esc(c.name)}</a><span class="badge type-${esc(p.type)}">${t.icon} ${esc(t.name)}</span></div>
    <h1 class="p-title">${esc(p.title)}</h1>
    <div class="p-tags">${(p.tags || []).map((x) => `<span class="tag">#${esc(x)}</span>`).join('')}</div>
  </header>

  <section class="demo-sec" aria-label="互动演示">
    <div class="demo-bar"><strong>▶ 互动演示</strong><span>就在下面直接上手：悬停、点击、按 Tab 键都能试</span><a class="open" href="../previews/${p.id}.html?v=${VERSION}" target="_blank" rel="noopener">↗ 全屏打开</a></div>
    <div class="demo-box" id="demoBox"><iframe id="demoFrame" src="../previews/${p.id}.html?v=${VERSION}" title="${esc(p.title)} · 互动演示" loading="lazy" sandbox="allow-scripts"></iframe></div>
  </section>

  <section class="sec">
    <div class="sec-head"><h2>提示词 <span>Prompt</span></h2><button class="copy-btn" type="button" data-copy-btn>复制提示词</button></div>
    <pre class="prompt" id="promptText">${esc(p.prompt)}</pre>
    <p class="copy-hint">复制后粘贴给豆包、Claude、Codex、Gemini、Grok、DeepSeek 等能写代码的 AI，就能生成同款网页。</p>
    <div class="copy-foot"><button class="copy-btn" type="button" data-copy-btn>复制提示词</button><a class="back" href="../">← 回首页再挑一条</a><a class="back" href="../categories.html">全部分类</a></div>
  </section>
${p.note ? `
  <section class="sec"><div class="sec-head"><h2>使用说明 <span>Tips</span></h2></div><p class="note">${esc(p.note)}</p></section>
` : ''}
  <section class="sec"><div class="sec-head"><h2>适用工具 <span>Tools</span></h2></div><div class="tools">${(p.tools || []).map((x) => `<span class="model-pill">${esc(x)}</span>`).join('')}</div></section>
${rel.length ? `
  <section class="sec"><div class="sec-head"><h2>同类提示词 <span>Related</span></h2><a class="more-link" href="../c/${c.id}.html">查看${esc(c.name)}全部 ${same.length} 条 →</a></div><div class="rel-grid">${rel.map(relCard).join('')}</div></section>
` : ''}
</article>
${COPY_SCRIPT}`;
  return `${head({ title: `${p.title} · AI 网页提示词 | 织页`, desc, canonical: url, image: img, ld, depth: '../' })}
<body>
${header('../')}
<main class="wrap">
${body}
</main>
${footer('../')}
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body>
</html>
`;
}

/* ---------- 分类聚合页 ---------- */
function promptCard(p) {
  const t = typeOf(p);
  return `<a class="pcard" href="../p/${p.id}.html">
  <div class="thumb"><img src="../assets/previews/${p.id}.png?v=${VERSION}" alt="${esc(p.title)} · 效果预览" loading="lazy" width="640" height="400"></div>
  <div class="body"><span class="badge type-${esc(p.type)}">${t.icon} ${esc(t.name)}</span><h2>${esc(p.title)}</h2><p>${esc(clip(p.prompt, 92))}</p><span class="more">查看提示词与互动演示 →</span></div>
</a>`;
}

function categoryPage(c) {
  const list = PROMPTS.filter((p) => p.cat === c.id);
  const url = abs('c/' + c.id + '.html');
  const title = `${c.icon} ${c.name}类网页提示词（${list.length} 条）| 织页`;
  const desc = `${c.desc ? flat(c.desc) + ' ' : ''}共 ${list.length} 条${c.name}类 AI 网页提示词，每条配效果预览图和能上手玩的互动演示，复制即用。`;
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: abs('') },
          { '@type': 'ListItem', position: 2, name: c.name, item: url }
        ]
      },
      {
        '@type': 'CollectionPage',
        name: title,
        description: desc,
        url,
        inLanguage: 'zh-CN',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: list.length,
          itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs('p/' + p.id + '.html'), name: p.title }))
        }
      }
    ]
  };
  const body = `${crumb([{ name: '首页', href: '../' }, { name: `${c.icon} ${c.name}` }])}
<header class="c-head">
  <h1>${c.icon} ${esc(c.name)}<span class="n">${list.length} 条</span></h1>
  <p>${esc(c.desc || '')}</p>
</header>
<div class="pgrid">${list.map(promptCard).join('')}</div>
<section class="other-cats"><h2>看看其他分类</h2><div class="chips">${CATS.filter((x) => x.id !== c.id).map((x) => `<a href="../c/${x.id}.html">${x.icon} ${esc(x.name)}</a>`).join('')}</div></section>`;
  return `${head({ title, desc, canonical: url, image: abs('assets/og-cover.png'), ld, depth: '../' })}
<body>
${header('../')}
<main class="wrap">
${body}
</main>
${footer('../')}
</body>
</html>
`;
}

/* ---------- 全部分类页 ---------- */
function categoriesPage() {
  const url = abs('categories.html');
  const title = `全部分类（${CATS.length} 类 · ${PROMPTS.length} 条 AI 网页提示词）| 织页`;
  const desc = `织页提示词库全部 ${CATS.length} 个分类：${CATS.map((c) => c.name).join('、')}，共 ${PROMPTS.length} 条写给 AI 的网页制作提示词。`;
  const counts = {};
  PROMPTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: abs('') }, { '@type': 'ListItem', position: 2, name: '全部分类', item: url }] },
      {
        '@type': 'CollectionPage',
        name: title,
        description: desc,
        url,
        inLanguage: 'zh-CN',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: CATS.length,
          itemListElement: CATS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: abs('c/' + c.id + '.html'), name: c.name }))
        }
      }
    ]
  };
  const body = `${crumb([{ name: '首页', href: './' }, { name: '全部分类' }])}
<header class="c-head">
  <h1>全部分类<span class="n">${CATS.length} 类 · ${PROMPTS.length} 条</span></h1>
  <p>按场景找：先看效果图，点进详情页能直接上手玩互动演示，复制提示词给 AI 就能生成网页。</p>
</header>
<div class="cats-grid">${CATS.map((c) => `<a class="cat-card" href="c/${c.id}.html">
  <span class="ci" aria-hidden="true">${c.icon}</span>
  <h2>${esc(c.name)}<small>${counts[c.id] || 0} 条</small></h2>
  <p>${esc(c.desc || '')}</p>
  <span class="more">进入分类 →</span>
</a>`).join('')}</div>`;
  return `${head({ title, desc, canonical: url, image: abs('assets/og-cover.png'), ld, depth: '' })}
<body>
${header('./')}
<main class="wrap">
${body}
</main>
${footer('./')}
</body>
</html>
`;
}

/* ---------- 关于页 ---------- */
function aboutPage() {
  const url = abs('about.html');
  const title = '关于织页 · 网页提示词库 — 给不会写代码的人用的 AI 网页提示词';
  const desc = `织页是一个免费开源的 AI 网页提示词库：${PROMPTS.length} 条提示词、${CATS.length} 大分类，每条配真实可玩的互动演示，提示词要求交互优先并兼容客户原有网站的代码。`;
  const faqs = [
    ['全站真的免费吗？', `是的，${PROMPTS.length} 条提示词全部免费，不用登录、不用解锁。如果它帮你省了时间，可以在首页打赏作者，金额随意；不打赏也能正常复制全部内容。`],
    ['提示词可以商用吗？', '可以。本站以 MIT 协议开源，生成出来的网页代码你可以自由修改、商用；再分发代码时保留版权声明即可。'],
    ['为什么每条都有互动演示，而不是一张截图？', '因为网页好不好用，得点一下才知道。演示页就是一段真实可运行的 HTML（previews/ 目录），和提示词要求的交互一一对应，所以看到的、玩到的就是提示词生成的样子。'],
    ['贴进我原来的老网站会不会冲突？', '不会。实用代码和前端开发两类提示词都写明了：class 一律 zy- 前缀、只写 class 选择器、CSS 变量做主题、JS 包在 IIFE 里、不引任何库。拿不准时，用「老网站兼容封装」那条提示词，让 AI 把你手头的代码改造成可安全粘贴的版本。'],
    ['怎么把网页部署到自己的域名？', `提示词库的「部署上线」分类有 ${PROMPTS.filter((p) => p.cat === 'deploy').length} 条提示词，覆盖 GitHub Pages、Cloudflare Pages、域名解析和上线检查；本站自己就是一套可抄的静态站模板。`],
    ['怎么投稿或反馈？', `在 GitHub 仓库提 Issue（有「投稿提示词」模板），或者直接发 Pull Request。仓库地址：${GITHUB_REPO}`]
  ];
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: '首页', item: abs('') }, { '@type': 'ListItem', position: 2, name: '关于本站', item: url }] },
      { '@type': 'AboutPage', name: title, description: desc, url, inLanguage: 'zh-CN' },
      { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
    ]
  };
  const body = `${crumb([{ name: '首页', href: './' }, { name: '关于本站' }])}
<article class="prose">
  <h1>关于织页</h1>
  <p class="lead">织页是一个写给 AI 的网页提示词库：把想要的网页用一段话说清楚，复制给豆包、Claude、Codex、Gemini、Grok、DeepSeek 等 AI，换回一个能直接打开、能点能交互的网页。</p>
  <div class="stats-row"><span><b>${PROMPTS.length}</b> 条提示词</span><span><b>${CATS.length}</b> 大分类</span><span><b>0</b> 门槛 · 免登录</span><span><b>MIT</b> 开源协议</span></div>

  <h2>给谁用</h2>
  <ul>
    <li><strong>做独立站 / 电商的小老板</strong>：想给网站加一个弹窗、倒计时、价格表、抽奖转盘，但自己不会写代码。</li>
    <li><strong>接单做网站的工作室和自由职业者</strong>：需要能直接交付、还能安全贴进客户老网站的组件代码。</li>
    <li><strong>用 AI 做网页的所有人</strong>：懒得从零描述需求，拿一条现成提示词改改就能开工。</li>
  </ul>

  <h2>我们的两条硬标准</h2>
  <ol>
    <li><strong>交互排第一</strong>：每条提示词都配一个真能玩的互动演示——按钮能按、悬停有反馈、倒计时真的走秒；提示词里也要求 hover / active / focus-visible / 触摸反馈写全。</li>
    <li><strong>兼容客户原来的网站</strong>：代码类提示词统一要求 class 加 zy- 前缀、样式只写 class 选择器、颜色用 CSS 变量、JS 包在 IIFE 里、不引第三方库，贴进老网站不打架。</li>
  </ol>

  <h2>怎么用</h2>
  <ol>
    <li>按分类或搜索挑一条，先看预览图、点「互动演示」上手玩。</li>
    <li>复制提示词，粘贴给能写代码的 AI。</li>
    <li>把生成的代码按注释贴进自己的网站；想改主题色，改一个 CSS 变量就行。</li>
  </ol>

  <h2>常见问题</h2>
  <div class="faq">${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>

  <h2>链接</h2>
  <div class="link-row"><a href="./">回到首页</a><a href="categories.html">全部分类</a><a href="${GITHUB_REPO}" target="_blank" rel="noopener">GitHub 仓库</a><a href="${SUBMIT_URL}" target="_blank" rel="noopener">投稿提示词</a></div>
</article>`;
  return `${head({ title, desc, canonical: url, image: abs('assets/og-cover.png'), ld, depth: '' })}
<body>
${header('./')}
<main class="wrap">
${body}
</main>
${footer('./')}
</body>
</html>
`;
}

/* ---------- 写出文件 ---------- */
const pDir = join(root, 'p');
const cDir = join(root, 'c');
rmSync(pDir, { recursive: true, force: true });
rmSync(cDir, { recursive: true, force: true });
mkdirSync(pDir, { recursive: true });
mkdirSync(cDir, { recursive: true });

for (const p of PROMPTS) writeFileSync(join(pDir, `${p.id}.html`), promptPage(p), 'utf8');
for (const c of CATS) writeFileSync(join(cDir, `${c.id}.html`), categoryPage(c), 'utf8');
writeFileSync(join(root, 'categories.html'), categoriesPage(), 'utf8');
writeFileSync(join(root, 'about.html'), aboutPage(), 'utf8');

/* ---------- sitemap.xml ---------- */
const urls = [
  { loc: abs(''), changefreq: 'daily', priority: '1.0' },
  { loc: abs('categories.html'), changefreq: 'weekly', priority: '0.8' },
  { loc: abs('about.html'), changefreq: 'monthly', priority: '0.6' },
  ...CATS.map((c) => ({ loc: abs('c/' + c.id + '.html'), changefreq: 'weekly', priority: '0.8' })),
  ...PROMPTS.map((p) => ({ loc: abs('p/' + p.id + '.html'), changefreq: 'monthly', priority: '0.7' }))
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${esc(u.loc)}</loc>
    <lastmod>${UPDATED}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(root, 'sitemap.xml'), sitemap, 'utf8');

console.log(`已生成 ${PROMPTS.length} 个条目页 → p/`);
console.log(`已生成 ${CATS.length} 个分类页 → c/`);
console.log('已生成 categories.html、about.html、sitemap.xml（共 ' + urls.length + ' 个 URL）');