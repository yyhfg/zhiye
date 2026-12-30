// 把 scripts/previews-*.mjs 里的片段写成 previews/<id>.html（640×400 画面，用来截图成缩略图）
// 用法：node scripts/build-previews.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import A from './previews-a.mjs';
import B from './previews-b.mjs';
import C from './previews-c.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const outDir = join(root, 'previews');
mkdirSync(outDir, { recursive: true });

const all = { ...A, ...B, ...C };

// 从 data/prompts.js 里读出所有 id，确保一条不落
const src = readFileSync(join(root, 'data', 'prompts.js'), 'utf8');
const ids = [...src.matchAll(/"id":\s*"([a-z]+-\d+)"/g)].map((m) => m[1]);
const missing = ids.filter((id) => !all[id]);
const extra = Object.keys(all).filter((id) => !ids.includes(id));
if (missing.length) { console.error('缺少预览：', missing.join(', ')); process.exit(1); }
if (extra.length) console.error('多余预览（不在数据里）：', extra.join(', '));

const wrap = (body) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>预览</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;height:100%;overflow:hidden}
body{font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC",system-ui,sans-serif;color:#1d1a15;background:#f7f5f0;font-size:13px;-webkit-font-smoothing:antialiased}
</style>
</head>
<body>
${body.trim()}
</body>
</html>
`;

let n = 0;
for (const id of ids) {
  writeFileSync(join(outDir, `${id}.html`), wrap(all[id]), 'utf8');
  n++;
}
console.log(`已生成 ${n} 个预览页 → previews/`);