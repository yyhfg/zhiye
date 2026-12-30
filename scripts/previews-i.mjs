// 预览页源码 I：前端开发（frontend-01 ~ 06）+ 后端开发（backend-01 ~ 06）
// 640×400 视口，由 scripts/build-previews.mjs 写成 previews/<id>.html

const code = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const shell = (win, side, bg = '#0f1220') => `
<style>
.w{height:100%;background:${bg};padding:20px 22px;display:flex;gap:16px;font-family:"Microsoft YaHei",system-ui,sans-serif;color:#e6e9f5;overflow:hidden}
.win{flex:1.12;min-width:0;background:#161a2e;border:1px solid rgba(255,255,255,.08);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 18px 40px -18px rgba(0,0,0,.65)}
.bar{display:flex;align-items:center;gap:5px;padding:8px 12px;background:#12152a;border-bottom:1px solid rgba(255,255,255,.06)}
.bar i{width:8px;height:8px;border-radius:50%;background:#ff5f57;display:block}
.bar i:nth-child(2){background:#febc2e}.bar i:nth-child(3){background:#28c840}
.bar b{margin-left:8px;font-family:Consolas,monospace;font-size:10px;color:#8b93b8;font-weight:500}
pre{margin:0;padding:12px 14px;font-family:Consolas,"Courier New",monospace;font-size:10px;line-height:1.78;color:#cfd6f5;white-space:pre;overflow:hidden;flex:1}
pre .c{color:#5c668a}
.side{flex:.88;min-width:0;display:flex;flex-direction:column;gap:10px}
.side .card{background:#1a1f36;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 13px}
.side h4{margin:0 0 8px;font-size:10.5px;color:#8b93b8;font-weight:600;letter-spacing:.05em}
.row{display:flex;align-items:center;gap:6px;font-size:10px;line-height:1.9;color:#cfd6f5;font-family:Consolas,monospace}
.dot{width:6px;height:6px;border-radius:50%;background:#28c840;flex:none}
.dot.y{background:#febc2e}.dot.r{background:#ff5f57}.dot.b{background:#4d8dff}
.pill{display:inline-flex;align-items:center;padding:2px 8px;border-radius:99px;font-size:9.5px;font-weight:600;line-height:1.5}
.g{background:rgba(40,200,64,.16);color:#7ee787}.r{background:rgba(255,95,87,.16);color:#ff8f88}.b{background:rgba(77,141,255,.18);color:#8ab4ff}.o{background:rgba(254,188,46,.16);color:#ffd27a}
</style>
<div class="w">
 <div class="win">
  <div class="bar"><i></i><i></i><i></i><b>${code(win.file)}</b></div>
  <pre>${code(win.code)}</pre>
 </div>
 <div class="side">${side}</div>
</div>`;

export default {

  /* ================= 前端开发 ================= */
  'frontend-01': `
<style>
.w{height:100%;background:linear-gradient(135deg,#eef2ff,#fdf2f8);display:flex;align-items:center;justify-content:center;gap:22px;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:20px;overflow:hidden}
.card{width:268px;background:#fff;border-radius:16px;padding:20px 22px;box-shadow:0 22px 44px -22px rgba(35,40,90,.38)}
.logo{width:34px;height:34px;border-radius:10px;background:linear-gradient(135deg,#6d3bf5,#e0428f);display:grid;place-items:center;color:#fff;font-weight:800;font-size:15px}
h3{margin:12px 0 2px;font-size:17px;color:#1a1c2b}
.sub{margin:0 0 14px;font-size:11px;color:#8a8fa6}
label{display:block;font-size:11px;color:#4a4e63;margin:10px 0 4px;font-weight:600}
.in{height:34px;border-radius:9px;border:1.5px solid #d9dcec;display:flex;align-items:center;padding:0 10px;font-size:12px;color:#1a1c2b}
.in.err{border-color:#e5484d;background:#fff7f7}
.msg{margin:5px 0 0;font-size:10.5px;color:#e5484d}
.ok{margin:5px 0 0;font-size:10.5px;color:#12805c}
.pwd{justify-content:space-between}.pwd i{font-style:normal;color:#8a8fa6;font-size:11px}
.btn{margin-top:14px;height:36px;border-radius:9px;background:#4c6ef5;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:600;gap:6px;box-shadow:0 10px 18px -10px rgba(76,110,245,.9);cursor:pointer;transition:filter .16s}
.btn:hover{filter:brightness(1.08)}
.sp{width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;animation:sp .8s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.rules{width:206px;display:flex;flex-direction:column;gap:7px}
.rule{background:#fff;border-radius:10px;padding:7px 10px;font-family:Consolas,monospace;font-size:9.5px;color:#5b607a;display:flex;gap:6px;align-items:center;box-shadow:0 4px 10px -8px rgba(0,0,0,.3)}
.rule b{color:#12805c;font-weight:600}
</style>
<div class="w">
 <div class="card">
  <div class="logo">织</div>
  <h3>欢迎回来</h3>
  <p class="sub">登录后继续使用你的提示词库</p>
  <label>邮箱</label>
  <div class="in">lin@zhiye.cn</div>
  <label>密码</label>
  <div class="in err pwd"><span>••••••••</span><i>显示</i></div>
  <p class="msg">✕ 密码至少 8 位，还差 1 位</p>
  <div class="btn"><span class="sp"></span>登录中…</div>
 </div>
 <div class="rules">
  <div class="rule"><b>✓</b> 邮箱格式 · 失焦校验</div>
  <div class="rule"><b>✓</b> 密码 ≥ 8 位 · 实时</div>
  <div class="rule"><b>✓</b> 提交态 loading / 禁用</div>
  <div class="rule"><b>✓</b> 报错时描边变红</div>
  <div class="rule"><b>✓</b> 回车提交 · label 关联</div>
 </div>
</div>`,

  'frontend-02': `
<style>
.w{height:100%;background:#f3f5fa;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:16px 18px;display:flex;flex-direction:column;gap:10px;overflow:hidden;color:#1a1c2b}
.bar{display:flex;gap:8px;align-items:center}
.srch{flex:1;height:32px;border-radius:9px;border:1px solid #dde1ee;background:#fff;display:flex;align-items:center;padding:0 10px;font-size:11px;color:#8a8fa6}
.sel{height:32px;border-radius:9px;border:1px solid #dde1ee;background:#fff;padding:0 10px;font-size:11px;display:flex;align-items:center;gap:6px;color:#4a4e63}
.add{height:32px;border-radius:9px;background:#4c6ef5;color:#fff;font-size:11.5px;font-weight:600;padding:0 12px;display:flex;align-items:center;cursor:pointer}
.tb{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e3e6f2;flex:1;display:flex;flex-direction:column}
.tr{display:grid;grid-template-columns:30px 1.3fr 1.5fr 70px 90px 76px;align-items:center;font-size:10.5px;padding:0 12px;height:31px;border-bottom:1px solid #eef0f8}
.th{background:#f8f9fd;color:#6b7089;font-weight:600;font-size:10px}
.av{width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#c7d2fe,#f9a8d4);display:inline-grid;place-items:center;font-size:9px;color:#fff;margin-right:6px}
.st{display:inline-flex;padding:1px 7px;border-radius:99px;font-size:9.5px;font-weight:600}
.st.on{background:rgba(18,128,92,.12);color:#12805c}.st.off{background:#eef0f6;color:#8a8fa6}
.op{color:#4c6ef5;font-size:10px}.op.del{color:#e5484d;margin-left:6px}
.ck{width:13px;height:13px;border-radius:4px;border:1.5px solid #c9cee0;display:inline-block}
.ck.on{background:#4c6ef5;border-color:#4c6ef5;position:relative}
.ck.on:after{content:"✓";color:#fff;font-size:9px;position:absolute;left:1px;top:-2px}
.pg{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;color:#6b7089;padding:0 4px}
.pgn{display:flex;gap:4px}
.pgn b{width:22px;height:22px;border-radius:6px;display:grid;place-items:center;background:#fff;border:1px solid #e3e6f2;font-weight:500}
.pgn b.cur{background:#4c6ef5;border-color:#4c6ef5;color:#fff}
</style>
<div class="w">
 <div class="bar">
  <div class="srch">🔍 搜索姓名 / 邮箱…</div>
  <div class="sel">状态：全部 ▾</div>
  <div class="sel">排序：注册时间 ↓</div>
  <div class="add">＋ 新增</div>
 </div>
 <div class="tb">
  <div class="tr th"><span class="ck on"></span><span>姓名</span><span>邮箱</span><span>状态</span><span>注册时间</span><span>操作</span></div>
  <div class="tr"><span class="ck on"></span><span><i class="av">张</i>张三</span><span>zhang@zhiye.cn</span><span><i class="st on">正常</i></span><span>2026-12-02</span><span><i class="op">编辑</i><i class="op del">删除</i></span></div>
  <div class="tr"><span class="ck"></span><span><i class="av">李</i>李四</span><span>lisi@zhiye.cn</span><span><i class="st on">正常</i></span><span>2026-11-28</span><span><i class="op">编辑</i><i class="op del">删除</i></span></div>
  <div class="tr"><span class="ck"></span><span><i class="av">王</i>王五</span><span>wang@zhiye.cn</span><span><i class="st off">停用</i></span><span>2026-11-15</span><span><i class="op">编辑</i><i class="op del">删除</i></span></div>
  <div class="tr"><span class="ck"></span><span><i class="av">赵</i>赵六</span><span>zhao@zhiye.cn</span><span><i class="st on">正常</i></span><span>2026-10-30</span><span><i class="op">编辑</i><i class="op del">删除</i></span></div>
  <div class="tr"><span class="ck"></span><span><i class="av">钱</i>钱七</span><span>qian@zhiye.cn</span><span><i class="st off">停用</i></span><span>2026-10-21</span><span><i class="op">编辑</i><i class="op del">删除</i></span></div>
 </div>
 <div class="pg"><span>共 36 条 · 第 1 / 5 页 · 已选 1 项</span><span class="pgn"><b>‹</b><b class="cur">1</b><b>2</b><b>3</b><b>›</b></span></div>
</div>`,

  'frontend-03': shell({
    file: 'api.js  ·  fetch 封装',
    code: `export async function request(url, options = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10_000);
  try {
    const res = await fetch(BASE + url, {
      ...options,
      signal: ctrl.signal,
      headers: { 'Content-Type': 'application/json' },
    });
    if (res.status === 401) {
      localStorage.removeItem('token');
      dispatchEvent(new Event('auth:expired'));
    }
    if (!res.ok) throw Object.assign(new Error(), {
      status: res.status, code: (await res.json()).code,
    });
    return res.json();
  } catch (err) {
    if (retries < 2 && shouldRetry(err))
      await sleep(300 * 3 ** retries), retries++;
    throw err;
  } finally { clearTimeout(timer); }
}

export const get = (url) => request(url);
export const post = (url, body) =>
  request(url, { method: 'POST', body: JSON.stringify(body) });`,
  }, `
 <div class="card">
  <h4>请求日志 · mock fetch</h4>
  <div class="row"><span class="dot"></span><span>GET /api/users</span><span class="pill g" style="margin-left:auto">200</span><span>128ms</span></div>
  <div class="row"><span class="dot r"></span><span>GET /api/user/9</span><span class="pill r" style="margin-left:auto">404</span><span>41ms</span></div>
  <div class="row"><span class="dot y"></span><span>超时 → 重试 1/2</span><span class="pill o" style="margin-left:auto">重试</span><span>300ms</span></div>
  <div class="row"><span class="dot"></span><span>GET /api/users</span><span class="pill g" style="margin-left:auto">200</span><span>512ms</span></div>
 </div>
 <div class="card">
  <h4>自动重试规则</h4>
  <div class="row"><span class="dot"></span>网络错误 / 超时 → 重试</div>
  <div class="row"><span class="dot"></span><span>5xx → 重试（最多 2 次）</span></div>
  <div class="row"><span class="dot r"></span><span>4xx → 不重试，直接抛错</span></div>
  <div class="row"><span class="dot b"></span><span>401 → 清 token + auth:expired</span></div>
 </div>`),

  'frontend-04': `
<style>
.w{height:100%;background:#f6f7fb;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:16px 20px;display:flex;flex-direction:column;gap:10px;overflow:hidden;color:#1a1c2b}
.top{display:flex;align-items:center;gap:8px;font-size:11px;color:#6b7089}
.top b{padding:5px 12px;border-radius:99px;background:#fff;border:1px solid #dfe3f0;font-weight:600;color:#4a4e63;cursor:pointer}
.top b.on{background:#1a1c2b;color:#fff;border-color:#1a1c2b}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:10px;flex:1;align-content:start;overflow:hidden}
.card{background:#fff;border-radius:12px;padding:11px 12px;box-shadow:0 6px 16px -12px rgba(30,40,90,.35);transition:transform .2s,box-shadow .2s}
.card:hover{transform:translateY(-3px);box-shadow:0 14px 24px -14px rgba(30,40,90,.4)}
.ico{font-size:17px}
.card h5{margin:6px 0 3px;font-size:12px}
.card p{margin:0;font-size:10px;color:#7a7f96;line-height:1.55}
.tg{display:inline-block;margin-top:7px;font-size:9px;padding:1px 6px;border-radius:5px;background:#eef1ff;color:#4c6ef5}
.hint{font-family:Consolas,monospace;font-size:9px;color:#8a8fa6}
</style>
<div class="w">
 <div class="top">视口宽度：<b class="on">桌面 1280</b><b>平板 768</b><b>手机 375</b><span style="margin-left:auto" class="hint">repeat(auto-fit, minmax(min(260px,100%), 1fr))</span></div>
 <div class="grid">
  <div class="card"><div class="ico">⚡</div><h5>自动列数</h5><p>不写媒体查询，容器变宽自动加列</p><span class="tg">Grid</span></div>
  <div class="card"><div class="ico">📐</div><h5>容器查询</h5><p>宽度 &lt; 520px 时卡片横排</p><span class="tg">@container</span></div>
  <div class="card"><div class="ico">🪄</div><h5>平滑过渡</h5><p>变量 + transition 切换宽度</p><span class="tg">transition</span></div>
  <div class="card"><div class="ico">🌗</div><h5>深色适配</h5><p>prefers-color-scheme 变量</p><span class="tg">dark</span></div>
  <div class="card"><div class="ico">🧩</div><h5>无 JS 布局</h5><p>纯 CSS 完成响应式列数</p><span class="tg">CSS</span></div>
  <div class="card"><div class="ico">📱</div><h5>手机不撑破</h5><p>min(260px, 100%) 兜底</p><span class="tg">min()</span></div>
 </div>
</div>`,

  'frontend-05': `
<style>
.w{height:100%;background:radial-gradient(420px 260px at 50% 40%,#2b2f55,#0f1220);font-family:"Microsoft YaHei",system-ui,sans-serif;display:flex;align-items:center;justify-content:center;padding:22px;overflow:hidden}
.dlg{width:322px;background:#fff;border-radius:14px;box-shadow:0 30px 60px -20px rgba(0,0,0,.7);overflow:hidden;color:#1a1c2b}
.hd{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 0}
.hd h3{margin:0;font-size:14px}
.x{width:24px;height:24px;border-radius:8px;display:grid;place-items:center;color:#8a8fa6;font-size:12px}
.bd{padding:8px 16px 4px;font-size:11.5px;color:#5b607a;line-height:1.7}
.ft{display:flex;justify-content:flex-end;gap:8px;padding:12px 16px 14px}
.ft b{font-size:11.5px;padding:7px 14px;border-radius:8px;font-weight:600}
.ghost{border:1px solid #dfe3f0;color:#4a4e63}
.danger{background:#e5484d;color:#fff}
.tips{position:absolute;left:16px;top:16px;display:flex;flex-direction:column;gap:6px;font-size:9px;font-family:Consolas,monospace;color:#9aa2cc}
.tips span{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);padding:3px 8px;border-radius:6px}
.focus{outline:2px solid #4c6ef5;outline-offset:2px}
</style>
<div class="w" style="position:relative">
 <div class="tips"><span>role=dialog · aria-modal</span><span>Tab 焦点陷阱</span><span>ESC 关闭 · 焦点归还</span><span>关闭后恢复滚动位置</span></div>
 <div class="dlg">
  <div class="hd"><h3>确认删除</h3><span class="x">✕</span></div>
  <div class="bd">删除后这条提示词会从你的收藏里移除，且无法恢复。确定要删除吗？</div>
  <div class="ft"><b class="ghost">取消</b><b class="danger focus">确认删除</b></div>
 </div>
</div>`,

  'frontend-06': `
<style>
.w{height:100%;background:#f3f5fa;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:16px 20px;display:flex;flex-direction:column;gap:12px;overflow:hidden}
.top{display:flex;align-items:center;gap:10px;font-size:11px;color:#6b7089}
.seg{display:inline-flex;background:#e6e9f3;border-radius:9px;padding:3px;gap:2px}
.seg b{font-size:10.5px;font-weight:600;padding:4px 11px;border-radius:7px;color:#5b607a}
.seg b.on{background:#fff;color:#1a1c2b;box-shadow:0 2px 6px rgba(20,30,60,.12)}
.two{display:flex;gap:12px;flex:1}
.pane{flex:1;border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;box-shadow:0 8px 20px -16px rgba(20,30,60,.4)}
.light{background:#fff;color:#1a1c2b}
.dark{background:#141726;color:#e8ebfa}
.pane h4{margin:0;font-size:13px}
.pane p{margin:0;font-size:10.5px;line-height:1.6;opacity:.72}
.pane .btn{align-self:flex-start;font-size:10.5px;font-weight:600;padding:6px 12px;border-radius:8px}
.light .btn{background:#4c6ef5;color:#fff}
.dark .btn{background:#8ab4ff;color:#0f1220}
.pane .tagrow{display:flex;gap:5px}
.pane .tg{font-size:9px;padding:1px 6px;border-radius:5px}
.light .tg{background:#eef1ff;color:#4c6ef5}
.dark .tg{background:rgba(138,180,255,.15);color:#8ab4ff}
.var{font-family:Consolas,monospace;font-size:9px;opacity:.55}
</style>
<div class="w">
 <div class="top">主题来源：<span class="seg"><b>跟随系统</b><b class="on">浅色</b><b>深色</b></span><span style="margin-left:auto;font-family:Consolas,monospace;font-size:9.5px">html[data-theme="dark"]{ --bg:#141726; --text:#e8ebfa; }</span></div>
 <div class="two">
  <div class="pane light">
   <span class="var">--bg: #ffffff · --text: #1a1c2b</span>
   <h4>浅色主题</h4>
   <p>所有颜色都来自 CSS 变量，切换只改 html 上的 data-theme。</p>
   <div class="tagrow"><span class="tg">CSS 变量</span><span class="tg">localStorage</span><span class="tg">matchMedia</span></div>
   <span class="btn">主按钮</span>
  </div>
  <div class="pane dark">
   <span class="var">--bg: #141726 · --text: #e8ebfa</span>
   <h4>深色主题</h4>
   <p>首次进入读 localStorage，没有就跟随系统偏好，还能监听系统切换。</p>
   <div class="tagrow"><span class="tg">data-theme</span><span class="tg">color-scheme</span><span class="tg">过渡 250ms</span></div>
   <span class="btn">主按钮</span>
  </div>
 </div>
</div>`,

  /* ================= 后端开发 ================= */
  'backend-01': shell({
    file: 'server.js  ·  Express CRUD',
    code: `import express from 'express';
const app = express();
app.use(express.json());

// 统一响应
const ok = (res, data) => res.json({ code: 0, message: 'ok', data });
const fail = (res, status, code, message) =>
  res.status(status).json({ code, message, data: null });

app.get('/api/users', (req, res) => {
  const { page = 1, pageSize = 10, search, role } = req.query;
  let list = db.filter(u =>
    (!search || u.name.includes(search)) &&
    (!role || u.role === role));
  const total = list.length;
  list = list.slice((page - 1) * pageSize, page * pageSize);
  ok(res, { list, total, page: +page, pageSize: +pageSize });
});

app.post('/api/users', validateUser, (req, res) => {
  if (db.some(u => u.email === req.body.email))
    return fail(res, 409, 40901, '邮箱已存在');
  const user = { id: ++seq, ...req.body, createdAt: new Date() };
  db.push(user);
  res.status(201).json({ code: 0, message: 'ok', data: user });
});

app.use((err, req, res, next) =>
  fail(res, err.status || 500, err.code || 50000, err.message));`,
  }, `
 <div class="card">
  <h4>GET /api/users?page=1&role=admin</h4>
  <div class="row">HTTP <span class="pill g">200 OK</span><span>38ms</span></div>
  <pre style="padding:8px 0 0;font-size:9.5px;line-height:1.7;color:#a9b4e0">{
  "code": 0,
  "message": "ok",
  "data": {
    "list": [ { "id": 1, "name": "张三",
      "role": "admin" } ],
    "total": 36, "page": 1, "pageSize": 10
  }
}</pre>
 </div>
 <div class="card">
  <h4>状态码约定</h4>
  <div class="row"><span class="pill g">200</span>成功</div>
  <div class="row"><span class="pill r">400</span>参数校验失败</div>
  <div class="row"><span class="pill r">409</span>邮箱冲突</div>
  <div class="row"><span class="pill o">500</span>服务器错误</div>
 </div>`),

  'backend-02': shell({
    file: 'schema.sql  ·  MySQL 8',
    code: `CREATE TABLE orders (
  id           BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_no     VARCHAR(32)  NOT NULL,
  user_id      BIGINT UNSIGNED NOT NULL,
  total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
  pay_amount   DECIMAL(10,2) NOT NULL DEFAULT 0,
  status       ENUM('pending','paid','shipped',
                    'done','cancelled') DEFAULT 'pending',
  address_snap JSON NOT NULL COMMENT '下单时地址快照',
  created_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
               ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_order_no (order_no),
  KEY idx_user_time (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
  COMMENT='订单表';

CREATE TABLE order_items (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_id   BIGINT UNSIGNED NOT NULL,
  product_id BIGINT UNSIGNED NOT NULL,
  sku_id     BIGINT UNSIGNED NOT NULL,
  title_snap VARCHAR(120) NOT NULL,
  price_snap DECIMAL(10,2) NOT NULL,
  quantity   INT NOT NULL DEFAULT 1,
  KEY idx_order (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
  }, `
 <div class="card">
  <h4>7 张表 · ER 关系</h4>
  <div class="row"><span class="pill b">users</span>──&lt; <span class="pill b">addresses</span></div>
  <div class="row"><span class="pill b">users</span>──&lt; <span class="pill g">orders</span>──&lt; <span class="pill g">order_items</span></div>
  <div class="row"><span class="pill b">products</span>──&lt; <span class="pill b">product_skus</span></div>
  <div class="row"><span class="pill g">orders</span>──&lt; <span class="pill o">payments</span></div>
 </div>
 <div class="card">
  <h4>设计要点</h4>
  <div class="row"><span class="dot"></span>金额一律 DECIMAL(10,2)</div>
  <div class="row"><span class="dot"></span>订单存地址 / 价格快照</div>
  <div class="row"><span class="dot"></span>联合索引 (user_id, created_at)</div>
  <div class="row"><span class="dot"></span>utf8mb4 · InnoDB</div>
 </div>`),

  'backend-03': `
<style>
.w{height:100%;background:linear-gradient(160deg,#0f1220,#161b33);font-family:"Microsoft YaHei",system-ui,sans-serif;padding:22px 24px;display:flex;flex-direction:column;gap:14px;overflow:hidden;color:#e6e9f5}
h4{margin:0;font-size:11px;color:#8b93b8;letter-spacing:.06em}
.flow{display:flex;align-items:stretch;gap:10px;flex:1}
.step{flex:1;background:#1a1f36;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:13px 14px;display:flex;flex-direction:column;gap:6px}
.step b{font-size:12px}
.step p{margin:0;font-size:10px;color:#9aa2cc;line-height:1.6}
.step code{font-family:Consolas,monospace;font-size:9.5px;background:rgba(255,255,255,.06);padding:2px 6px;border-radius:5px;color:#c3e88d;align-self:flex-start}
.arrow{align-self:center;color:#5c668a;font-size:16px}
.chip{display:inline-flex;align-items:center;gap:4px;font-size:9px;padding:2px 7px;border-radius:99px;font-weight:600;align-self:flex-start}
.a{background:rgba(77,141,255,.18);color:#8ab4ff}.b{background:rgba(40,200,64,.16);color:#7ee787}.c{background:rgba(254,188,46,.16);color:#ffd27a}
.foot{display:flex;gap:8px;flex-wrap:wrap;font-size:9.5px;font-family:Consolas,monospace;color:#8b93b8}
.foot span{border:1px solid rgba(255,255,255,.1);border-radius:7px;padding:4px 9px}
</style>
<div class="w">
 <h4>JWT 双 token 登录流程</h4>
 <div class="flow">
  <div class="step"><span class="chip a">① 登录</span><b>POST /api/auth/login</b><p>校验邮箱 + bcrypt 密码</p><code>200 OK</code></div>
  <span class="arrow">→</span>
  <div class="step"><span class="chip b">② 下发</span><b>双 Token</b><p>accessToken 放内存 15 分钟；refreshToken 进 httpOnly Cookie 7 天</p><code>Set-Cookie: rt=…</code></div>
  <span class="arrow">→</span>
  <div class="step"><span class="chip c">③ 访问</span><b>GET /api/me</b><p>Authorization: Bearer 验签，注入 req.user</p><code>401 过期</code></div>
  <span class="arrow">→</span>
  <div class="step"><span class="chip a">④ 刷新</span><b>POST /api/auth/refresh</b><p>读 Cookie 换新 token；logout 进黑名单</p><code>requireRole('admin')</code></div>
 </div>
 <div class="foot"><span>bcryptjs 哈希</span><span>jsonwebtoken 签发</span><span>401 过期 / 403 无权限</span><span>refresh 黑名单 Set</span></div>
</div>`,

  'backend-04': `
<style>
.w{height:100%;background:#f5f7fb;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:20px 22px;display:flex;gap:16px;overflow:hidden;color:#1a1c2b}
.left{flex:1.05;display:flex;flex-direction:column;gap:10px}
.drop{flex:1;background:#fff;border:1.6px dashed #b9c2dd;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 10px 24px -20px rgba(30,40,90,.4)}
.drop .ic{width:42px;height:42px;border-radius:12px;background:#eef1ff;display:grid;place-items:center;font-size:20px}
.drop b{font-size:13px}
.drop p{margin:0;font-size:10.5px;color:#7a7f96}
.item{background:#fff;border:1px solid #e3e6f2;border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:10px}
.item .ic{width:32px;height:32px;border-radius:8px;background:#e8f0ff;display:grid;place-items:center;font-size:14px}
.item .meta{flex:1;min-width:0}
.item .meta b{display:block;font-size:11px}
.item .meta small{font-size:9.5px;color:#8a8fa6}
.bar{height:5px;border-radius:99px;background:#e6e9f3;margin-top:4px;overflow:hidden}
.bar i{display:block;height:100%;width:72%;background:linear-gradient(90deg,#4c6ef5,#22d3ee);border-radius:99px}
.code{flex:.95;background:#161a2e;border-radius:14px;padding:12px 14px;color:#cfd6f5;font-family:Consolas,monospace;font-size:9.8px;line-height:1.78;overflow:hidden;white-space:pre}
.code .c{color:#5c668a}.code .s{color:#c3e88d}.code .k{color:#c792ea}
</style>
<div class="w">
 <div class="left">
  <div class="drop"><div class="ic">⬆</div><b>拖拽文件到这里上传</b><p>支持 JPG / PNG / WEBP / PDF · 最大 5MB</p></div>
  <div class="item"><div class="ic">🖼</div><div class="meta"><b>cover-2026.png</b><small>1.2MB · 上传中 72%</small><div class="bar"><i></i></div></div><span style="font-size:10px;color:#4c6ef5;font-weight:600">取消</span></div>
  <div class="item"><div class="ic">✅</div><div class="meta"><b>/uploads/1735632_9f3a1c.png</b><small>已校验文件头 · 已重命名</small></div><span style="font-size:10px;color:#12805c;font-weight:600">已返回 URL</span></div>
 </div>
 <div class="code">const upload = multer({
  storage: multer.diskStorage({
    destination: './uploads',
    filename: (req, f, cb) => cb(null,
      Date.now() + '_' + rand(6) + ext(f)),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, f, cb) => {
    const okType = ['image/jpeg','image/png',
      'image/webp','application/pdf'];
    if (!okType.includes(f.mimetype))
      return cb(new Error('不支持的文件类型'));
    cb(null, true);
  },
});

// 魔数校验：读前 8 字节判断 PNG/JPEG/PDF
app.post('/api/upload', upload.single('file'),
  magicCheck, (req, res) => {
  res.json({ code: 0, data: {
    url: '/uploads/' + req.file.filename,
    name: req.file.originalname,
    size: req.file.size, mime: req.file.mimetype,
  }});
});</div>
</div>`,

  'backend-05': `
<style>
.w{height:100%;background:#f7f8fc;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:18px 20px;display:flex;gap:14px;overflow:hidden;color:#1a1c2b}
.doc{flex:1.15;background:#fff;border:1px solid #e3e6f2;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
.doc .hd{display:flex;align-items:center;gap:8px;padding:9px 14px;border-bottom:1px solid #eef0f8;font-size:11px;font-weight:600;color:#4a4e63}
.doc .hd span{font-family:Consolas,monospace;font-size:9.5px;color:#8a8fa6;font-weight:500;margin-left:auto}
.tb{display:grid;grid-template-columns:44px 1.5fr 76px;font-size:10.5px;padding:0 14px;align-items:center}
.tb>span{height:30px;display:flex;align-items:center;border-bottom:1px solid #eef0f8}
.tb.h>span{color:#8a8fa6;font-size:9.5px;font-weight:600;border-bottom:1px solid #e3e6f2;height:28px}
.m{font-family:Consolas,monospace;font-size:9.5px;font-weight:700}
.get{color:#12805c}.post{color:#4c6ef5}.put{color:#b45309}.del{color:#e5484d}
.y{color:#12805c;font-size:9.5px}.n{color:#8a8fa6;font-size:9.5px}
.yaml{flex:.85;background:#161a2e;border-radius:14px;padding:12px 14px;color:#cfd6f5;font-family:Consolas,monospace;font-size:9.5px;line-height:1.72;white-space:pre;overflow:hidden}
.yaml .k{color:#c792ea}.yaml .s{color:#c3e88d}
</style>
<div class="w">
 <div class="doc">
  <div class="hd">用户管理 API <span>openapi: 3.0.3 · bearerAuth</span></div>
  <div class="tb h"><span>方法</span><span>路径</span><span>鉴权</span></div>
  <div class="tb"><span class="m get">GET</span><span>/api/users · 分页 / 搜索 / 筛选</span><span class="y">✓</span></div>
  <div class="tb"><span class="m get">GET</span><span>/api/users/{id}</span><span class="y">✓</span></div>
  <div class="tb"><span class="m post">POST</span><span>/api/users · 校验 name/email/role</span><span class="y">✓</span></div>
  <div class="tb"><span class="m put">PUT</span><span>/api/users/{id}</span><span class="y">✓</span></div>
  <div class="tb"><span class="m del">DEL</span><span>/api/users/{id}</span><span class="y">✓</span></div>
  <div class="tb"><span class="m post">POST</span><span>/api/auth/login</span><span class="n">公开</span></div>
 </div>
 <div class="yaml"><span class="k">paths</span>:
  <span class="k">/api/users</span>:
    <span class="k">get</span>:
      <span class="k">summary</span>: <span class="s">"分页获取用户列表"</span>
      <span class="k">parameters</span>:
        - { name: page, in: query, schema: { type: integer } }
        - { name: search, in: query, schema: { type: string } }
      <span class="k">responses</span>:
        <span class="s">'200'</span>: { $ref: '#/components/schemas/UserList' }
        <span class="s">'400'</span>: { $ref: '#/components/responses/BadRequest' }
        <span class="s">'401'</span>: { $ref: '#/components/responses/Unauthorized' }</div>
</div>`,

  'backend-06': `
<style>
.w{height:100%;background:#0f1220;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:20px 22px;display:flex;gap:16px;overflow:hidden;color:#e6e9f5}
.panel{flex:1.2;background:#161a2e;border:1px solid rgba(255,255,255,.08);border-radius:14px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;min-width:0}
.panel h4{margin:0 0 4px;font-size:11px;color:#8b93b8;letter-spacing:.05em}
.row{display:grid;grid-template-columns:34px 1.1fr 48px 56px 62px;align-items:center;font-family:Consolas,monospace;font-size:10px;padding:4px 6px;border-radius:7px;color:#cfd6f5}
.row.h{color:#5c668a;font-size:9px}
.row:nth-child(even){background:rgba(255,255,255,.025)}
.ok{color:#7ee787}.bad{color:#ff8f88}.warn{color:#ffd27a}
.side{flex:.8;display:flex;flex-direction:column;gap:10px;min-width:0}
.box{background:#1a1f36;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 13px}
.box h4{margin:0 0 6px;font-size:10.5px;color:#8b93b8}
.box p{margin:0;font-size:10px;color:#9aa2cc;line-height:1.65}
code{font-family:Consolas,monospace;color:#c3e88d;font-size:9.5px}
.btn{display:inline-flex;font-size:10px;font-weight:600;padding:5px 10px;border-radius:8px;background:rgba(77,141,255,.18);color:#8ab4ff;margin-right:6px;cursor:pointer}
</style>
<div class="w">
 <div class="panel">
  <h4>压测日志 · 限流 + 缓存中间件</h4>
  <div class="row h"><span>#</span><span>请求</span><span>状态</span><span>耗时</span><span>X-Cache</span></div>
  <div class="row"><span>1</span><span>GET /api/products</span><span class="ok">200</span><span>302ms</span><span class="warn">MISS</span></div>
  <div class="row"><span>2</span><span>GET /api/products</span><span class="ok">200</span><span>2ms</span><span class="ok">HIT</span></div>
  <div class="row"><span>3</span><span>GET /api/products</span><span class="ok">200</span><span>1ms</span><span class="ok">HIT</span></div>
  <div class="row"><span>4</span><span>GET /api/products</span><span class="ok">200</span><span>1ms</span><span class="ok">HIT</span></div>
  <div class="row"><span>5</span><span>GET /api/products</span><span class="ok">200</span><span>1ms</span><span class="ok">HIT</span></div>
  <div class="row"><span>6</span><span>GET /api/products</span><span class="bad">429</span><span>0ms</span><span>—</span></div>
  <div class="row"><span>7</span><span>GET /api/products</span><span class="bad">429</span><span>0ms</span><span>—</span></div>
  <div class="row"><span>8</span><span>POST /api/orders</span><span class="ok">201</span><span>46ms</span><span>—</span></div>
 </div>
 <div class="side">
  <div class="box"><h4>响应头</h4><p><code>X-RateLimit-Limit: 5</code><br><code>X-RateLimit-Remaining: 0</code><br><code>Retry-After: 42</code></p></div>
  <div class="box"><h4>操作</h4><span class="btn">连点 5 次</span><span class="btn">连点 15 次</span><span class="btn">清缓存</span></div>
  <div class="box"><h4>单机 → 多实例</h4><p>内存 Map 换成 Redis：<code>INCR + EXPIRE</code> 限流、<code>GET/SET ex</code> 缓存</p></div>
 </div>
</div>`
};