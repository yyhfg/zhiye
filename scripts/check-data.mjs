// 发布前自检：数据字段、id 唯一、预览页与缩略图齐全、静态页是否生成
// 用法：node scripts/check-data.mjs
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

const src = readFileSync(join(root, 'data', 'prompts.js'), 'utf8');
const sandbox = {};
new Function('window', src)(sandbox);
const DATA = sandbox.PROMPT_LIBRARY;
const errors = [];
const warns = [];

const PROMPTS = DATA.prompts || [];
const CATS = DATA.categories || [];
const TYPES = DATA.types || [];

const catIds = new Set(CATS.map((c) => c.id));
const typeIds = new Set(TYPES.map((t) => t.id));
const seen = new Set();

for (const p of PROMPTS) {
  for (const k of ['id', 'title', 'cat', 'type', 'prompt']) if (!p[k]) errors.push(`${p.id || '(无 id)'} 缺少字段 ${k}`);
  if (seen.has(p.id)) errors.push(`id 重复：${p.id}`);
  seen.add(p.id);
  if (!catIds.has(p.cat)) errors.push(`${p.id} 的分类不存在：${p.cat}`);
  if (!typeIds.has(p.type)) errors.push(`${p.id} 的类型不存在：${p.type}`);
  if (!existsSync(join(root, 'previews', `${p.id}.html`))) errors.push(`缺少预览页 previews/${p.id}.html`);
  if (!existsSync(join(root, 'assets', 'previews', `${p.id}.png`))) errors.push(`缺少缩略图 assets/previews/${p.id}.png`);
  if (!existsSync(join(root, 'p', `${p.id}.html`))) warns.push(`尚未生成独立页 p/${p.id}.html（运行 node scripts/build-pages.mjs）`);
  if (p.prompt && p.prompt.length > 2000) warns.push(`${p.id} 提示词超过 2000 字（${p.prompt.length}）`);
}
for (const c of CATS) {
  const n = PROMPTS.filter((p) => p.cat === c.id).length;
  if (!n) errors.push(`分类 ${c.id} 下没有提示词`);
  if (!existsSync(join(root, 'c', `${c.id}.html`))) warns.push(`尚未生成分类页 c/${c.id}.html`);
}

const index = readFileSync(join(root, 'index.html'), 'utf8');
if (!index.includes(`<strong>${PROMPTS.length}</strong>`)) warns.push(`index.html 里的总数可能没同步为 ${PROMPTS.length}`);
if (!index.includes(`id="resultCount">${PROMPTS.length}<`)) warns.push(`index.html 的 #resultCount 可能没同步为 ${PROMPTS.length}`);

console.log(`数据：${PROMPTS.length} 条 / ${CATS.length} 类 / 版本 ${DATA.version}（更新于 ${DATA.updated}）`);
if (warns.length) console.log('提醒：\n - ' + warns.join('\n - '));
if (errors.length) {
  console.error('错误：\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('✓ 自检通过');