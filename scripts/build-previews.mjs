// 把 scripts/previews-*.mjs 里的片段写成 previews/<id>.html（640×400 画面，可截图成缩略图，也可在站内当“互动演示”直接运行）
// 用法：node scripts/build-previews.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import A from './previews-a.mjs';
import B from './previews-b.mjs';
import C from './previews-c.mjs';
import D from './previews-d.mjs';
import E from './previews-e.mjs';
import F from './previews-f.mjs';
import G from './previews-g.mjs';
import H from './previews-h.mjs';
import I from './previews-i.mjs';
import J from './previews-j.mjs';
import K from './previews-k.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const outDir = join(root, 'previews');
mkdirSync(outDir, { recursive: true });

const all = { ...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H, ...I, ...J, ...K };

// 从 data/prompts.js 里读出所有 id，确保一条不落
const src = readFileSync(join(root, 'data', 'prompts.js'), 'utf8');
const ids = [...src.matchAll(/"id":\s*"([a-z]+-\d+)"/g)].map((m) => m[1]);
const missing = ids.filter((id) => !all[id]);
const extra = Object.keys(all).filter((id) => !ids.includes(id));
if (missing.length) { console.error('缺少预览：', missing.join(', ')); process.exit(1); }
if (extra.length) console.error('多余预览（不在数据里）：', extra.join(', '));

/* 通用互动增强：预览页既用来截图，也要在「互动演示」里能点、能悬停。
   下面这组属性选择器只给按钮 / 卡片 / 链接一类的元素加手型和轻微的悬停、按下反馈，
   不会改动原片段的布局，各个预览自己的 :hover 规则仍然优先。 */
const interactiveCss = `
/* —— 互动反馈（通用）—— */
a,button,[role="button"]{cursor:pointer}
[class*="btn"],[class*="button"],[class*="pill"],[class*="cta"],[class*="link"],[class*="chip"],[class*="tab"],[class*="tag"],[class*="card"],[class*="opt"],[class*="go"],[class*="buy"],[class*="add"]{cursor:pointer;transition:filter .16s ease,box-shadow .16s ease}
[class*="btn"]:hover,[class*="button"]:hover,[class*="pill"]:hover,[class*="cta"]:hover,[class*="link"]:hover{filter:brightness(1.09)}
[class*="card"]:hover,[class*="opt"]:hover,[class*="go"]:hover,[class*="buy"]:hover,[class*="add"]:hover{filter:brightness(1.04)}
[class*="btn"]:active,[class*="button"]:active,[class*="pill"]:active,[class*="go"]:active,[class*="buy"]:active,[class*="add"]:active{filter:brightness(.93)}
`;

/* 通用互动脚本：让每条预览在「互动演示」里真的能操作——点击水波纹、tab/chip 切换、
   复制按钮反馈、开关切换、横向画廊箭头翻页。各预览自己的 <script> 不受影响。 */
const interactiveJs = `
<script>
(function(){
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var rp = document.createElement('span');
    rp.style.cssText = 'position:fixed;left:' + e.clientX + 'px;top:' + e.clientY + 'px;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:rgba(109,59,245,.32);pointer-events:none;z-index:2147483647;transition:transform .45s ease-out,opacity .45s ease-out';
    document.body.appendChild(rp);
    requestAnimationFrame(function(){ rp.style.transform = 'scale(7)'; rp.style.opacity = '0'; });
    setTimeout(function(){ rp.remove(); }, 480);

    /* tab / chip 切换 */
    var tab = t.closest('[role="tab"], .tab, .chip, .seg, [class*="tab-"]');
    if (tab && tab.parentNode) {
      var stateCls = null;
      tab.classList.forEach(function(k){ if (/^(active|on|sel|selected|cur|current)$/.test(k)) stateCls = k; });
      if (!stateCls) return;
      Array.prototype.forEach.call(tab.parentNode.children, function(c){
        if (c !== tab && c.classList) c.classList.remove(stateCls);
      });
      tab.classList.add(stateCls);
    }

    /* 开关 / 复选 */
    var sw = t.closest('[role="switch"], [class*="switch"], [class*="toggle"]');
    if (sw && !t.closest('button, [class*="btn"]')) sw.classList.toggle('on');

    /* 复制按钮反馈 */
    var btn = t.closest('button, [class*="btn"], [class*="button"], [class*="copy"]');
    if (btn && !btn.dataset.ziBusy) {
      var txt = (btn.textContent || '').trim();
      if (txt && (txt.indexOf('复制') > -1 || /^copy/i.test(txt))) {
        btn.dataset.ziBusy = '1';
        var old = btn.textContent;
        btn.textContent = '已复制 ✓';
        setTimeout(function(){ btn.textContent = old; delete btn.dataset.ziBusy; }, 1200);
      }
    }

    /* 横向画廊箭头 */
    var ar = t.closest('[class*="arrow"], [class*="prev"], [class*="next"]');
    if (ar) {
      var host = ar.parentNode;
      for (var d = 0; d < 3 && host; d++) {
        var track = host.querySelector && host.querySelector('[class*="strip"], [class*="track"], [class*="rail"], [class*="scroll"]');
        if (track && track.scrollBy) {
          var back = /prev|left|‹|←/.test(ar.className + ' ' + (ar.textContent || ''));
          track.scrollBy({ left: (back ? -1 : 1) * 180, behavior: 'smooth' });
          break;
        }
        host = host.parentNode;
      }
    }
  }, true);
})();
</script>
`;

const wrap = (body) => `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<title>预览</title>
<style>
*{box-sizing:border-box}
html,body{margin:0;height:100%;overflow:hidden}
body{font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC",system-ui,sans-serif;color:#1d1a15;background:#f7f5f0;font-size:13px;-webkit-font-smoothing:antialiased}
${interactiveCss}
</style>
</head>
<body>
${body.trim()}
${interactiveJs}
</body>
</html>
`;

let n = 0;
for (const id of ids) {
  writeFileSync(join(outDir, `${id}.html`), wrap(all[id]), 'utf8');
  n++;
}
console.log(`已生成 ${n} 个预览页 → previews/`);