// 预览页源码 B：导航栏 + 卡片 + 表单 + 弹窗

export default {

  /* ============ 导航栏 navbar ============ */
  'navbar-01': `
<style>
.w{height:100%;background:#f7f5f0;padding:18px 26px;display:flex;flex-direction:column;gap:12px}
.st{flex:1;border-radius:16px;position:relative;overflow:hidden;border:1px solid rgba(29,26,21,.08)}
.lab{position:absolute;left:12px;bottom:10px;font-size:10px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(29,26,21,.75);color:#fff;z-index:3}
.hd{position:absolute;top:0;left:0;right:0;height:40px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;z-index:2;font-size:11px}
.hd b{font-size:12.5px}
.hd span a{color:#5b554a;margin-left:12px;text-decoration:none}
.hd i{font-style:normal;background:#1d1a15;color:#fff;padding:5px 11px;border-radius:8px;font-size:10.5px;margin-left:12px}
.a{background:linear-gradient(135deg,#c7d2fe,#fbcfe8 55%,#fde68a)}
.a .hd{background:transparent}
.b{background:#fff}
.b .hd{background:rgba(255,255,255,.72);backdrop-filter:blur(12px);border-bottom:1px solid rgba(29,26,21,.08);box-shadow:0 6px 18px -10px rgba(29,26,21,.25)}
.body{position:absolute;inset:52px 20px 20px;display:flex;flex-direction:column;gap:8px}
.body div{height:12px;border-radius:6px;background:rgba(29,26,21,.1)}
.body div:first-child{width:56%;height:22px;background:rgba(29,26,21,.2)}
.b .body div{background:#f1eee7}
.b .body div:first-child{background:#e4e0d6}
</style>
<div class="w">
 <div class="st a"><div class="hd"><b>Nimbus</b><span>产品 定价 文档 <i>免费试用</i></span></div><div class="body"><div></div><div></div><div></div></div><span class="lab">初始：透明导航</span></div>
 <div class="st b"><div class="hd"><b>Nimbus</b><span>产品 定价 文档 <i>免费试用</i></span></div><div class="body"><div></div><div></div><div></div></div><span class="lab">滚动 40px 后：毛玻璃 + 细底边</span></div>
</div>`,

  'navbar-02': `
<style>
.w{height:100%;background:radial-gradient(300px 220px at 20% 10%,rgba(124,77,255,.35),transparent 70%),radial-gradient(300px 220px at 85% 90%,rgba(244,114,182,.35),transparent 70%),#f4f1ff;display:flex;flex-direction:column;align-items:center;padding-top:36px}
.nav{display:flex;gap:4px;padding:5px;border-radius:999px;background:rgba(255,255,255,.55);border:1px solid rgba(255,255,255,.8);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 16px 34px -14px rgba(76,29,149,.4)}
.nav span{padding:8px 18px;border-radius:999px;font-size:12.5px;color:#5b554a}
.nav .on{background:#1d1a15;color:#fff;font-weight:700}
.cards{display:flex;gap:12px;margin-top:34px}
.cards div{width:150px;height:190px;border-radius:16px;background:rgba(255,255,255,.7);border:1px solid rgba(255,255,255,.9);box-shadow:0 18px 30px -20px rgba(76,29,149,.4);padding:14px;font-size:11px;color:#8b8476}
.cards b{display:block;color:#1d1a15;font-size:13px;margin-bottom:6px}
</style>
<div class="w">
 <div class="nav"><span class="on">首页</span><span>产品</span><span>定价</span><span>关于</span></div>
 <div class="cards"><div><b>卡片一</b>内容区块</div><div><b>卡片二</b>内容区块</div><div><b>卡片三</b>内容区块</div></div>
</div>`,

  'navbar-03': `
<style>
.w{height:100%;background:#fff;position:relative;overflow:hidden}
.nav{display:flex;justify-content:space-between;align-items:center;padding:16px 32px;font-size:12px;color:#5b554a}
.nav b{color:#1d1a15;font-size:14px}
.nav .cur{color:#6d3bf5;font-weight:700}
.panel{position:absolute;left:50%;top:52px;transform:translateX(-50%);width:560px;background:#fff;border:1px solid rgba(29,26,21,.1);border-radius:16px;box-shadow:0 26px 50px -20px rgba(29,26,21,.35);padding:16px;display:flex;gap:14px}
.col{flex:1}
.col h4{margin:0 0 8px;font-size:10px;color:#8b8476;letter-spacing:.1em}
.it{display:flex;gap:8px;padding:6px 8px;border-radius:9px}
.it i{width:24px;height:24px;border-radius:7px;background:#f1ecff;display:grid;place-items:center;font-style:normal;font-size:12px;flex:none}
.it b{display:block;font-size:11.5px}
.it small{font-size:9.5px;color:#8b8476}
.banner{position:absolute;left:32px;right:32px;bottom:14px;border-radius:12px;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;padding:10px 14px;font-size:11px;display:flex;justify-content:space-between}
</style>
<div class="w">
 <div class="nav"><b>Nimbus</b><span>产品 ▾ &nbsp; 解决方案 &nbsp; 资源 &nbsp; 定价 &nbsp; <span style="background:#1d1a15;color:#fff;padding:6px 12px;border-radius:8px;font-size:11px">免费试用</span></span></div>
 <div class="panel">
  <div class="col"><h4>核心功能</h4>
   <div class="it"><i>📋</i><span><b>项目看板</b><small>拖拽式任务管理</small></span></div>
   <div class="it"><i>📊</i><span><b>数据报表</b><small>实时进度洞察</small></span></div>
   <div class="it"><i>⏱</i><span><b>时间追踪</b><small>工时自动统计</small></span></div>
  </div>
  <div class="col"><h4>协作</h4>
   <div class="it"><i>💬</i><span><b>团队评论</b><small>@ 提醒不遗漏</small></span></div>
   <div class="it"><i>📎</i><span><b>文件共享</b><small>版本自动留存</small></span></div>
   <div class="it"><i>🔔</i><span><b>通知中心</b><small>自定义提醒规则</small></span></div>
  </div>
  <div class="col"><h4>自动化</h4>
   <div class="it"><i>⚡</i><span><b>工作流</b><small>无代码编排</small></span></div>
   <div class="it"><i>🔗</i><span><b>开放 API</b><small>接入 40+ 工具</small></span></div>
   <div class="it"><i>🤖</i><span><b>AI 助手</b><small>自动生成周报</small></span></div>
  </div>
 </div>
 <div class="banner"><span>🎉 新功能：自动化工作流 2.0 已上线</span><span>查看详情 →</span></div>
</div>`,

  'navbar-04': `
<style>
.w{height:100%;background:#fff;display:flex}
.side{width:180px;background:#faf9f6;border-right:1px solid rgba(29,26,21,.08);padding:18px 14px;font-size:11px;color:#5b554a}
.side b{display:block;font-size:12.5px;color:#1d1a15;margin-bottom:12px}
.side h4{margin:12px 0 5px;font-size:9.5px;color:#8b8476;letter-spacing:.1em}
.side a{display:block;padding:5px 8px;border-radius:7px;text-decoration:none;color:#5b554a}
.side .on{background:#ede6ff;color:#5a2ce0;font-weight:700}
.main{flex:1;padding:20px 26px}
.main h2{margin:0 0 10px;font-size:20px}
.main p{margin:0 0 8px;font-size:11.5px;line-height:1.9;color:#6b6458}
.main .ln{height:9px;border-radius:5px;background:#f1eee7;margin-bottom:8px}
.main .ln.s{width:62%}
.main .tag{display:inline-block;font-size:9.5px;color:#6d3bf5;background:#f1ecff;padding:2px 8px;border-radius:999px;margin-bottom:8px}
</style>
<div class="w">
 <div class="side"><b>📘 文档</b>
  <h4>快速开始</h4><a>安装指南</a><a class="on">快速上手</a><a>目录结构</a>
  <h4>核心概念</h4><a>路由</a><a>组件</a><a>状态管理</a>
  <h4>进阶</h4><a>插件机制</a><a>性能优化</a><a>部署</a>
 </div>
 <div class="main"><span class="tag">快速上手</span><h2>5 分钟跑起第一个项目</h2>
  <p>本指南将带你从零创建一个项目，并了解最常用的几个命令。</p>
  <div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln s"></div>
 </div>
</div>`,

  'navbar-05': `
<style>
.w{height:100%;background:#eef2f7;display:flex;flex-direction:column;gap:12px;padding:16px 24px}
.st{flex:1;border-radius:16px;background:#fff;position:relative;overflow:hidden;border:1px solid rgba(29,26,21,.08)}
.hd{position:absolute;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:8px 16px;font-size:11px;background:rgba(255,255,255,.85);backdrop-filter:blur(10px);border-bottom:1px solid rgba(29,26,21,.07)}
.hd.up{top:-42px;box-shadow:0 8px 18px -10px rgba(29,26,21,.3)}
.hd.dn{top:0;box-shadow:0 8px 18px -10px rgba(29,26,21,.3)}
.pg{position:absolute;left:20px;right:20px;top:48px;display:flex;flex-direction:column;gap:7px}
.pg div{height:9px;border-radius:5px;background:#eef0f4}
.pg div:first-child{height:18px;width:50%;background:#dfe3ea}
.bar{position:absolute;left:0;right:0;height:2.5px;background:linear-gradient(90deg,#6d3bf5,#e0428f);box-shadow:0 0 8px rgba(109,59,245,.7)}
.lab{position:absolute;right:12px;bottom:10px;font-size:10px;font-weight:700;padding:3px 9px;border-radius:999px;background:rgba(29,26,21,.75);color:#fff;z-index:3}
</style>
<div class="w">
 <div class="st"><div class="hd dn">⬆ 向上滚动：导航立刻出现 <span class="bar" style="bottom:-2px;width:46%"></span></div><div class="pg"><div></div><div></div><div></div><div></div></div><span class="lab">上滑 → 显示</span></div>
 <div class="st"><div class="hd up">⬇ 向下滚动：导航藏起来 <span class="bar" style="bottom:-2px;width:72%"></span></div><div class="pg" style="top:20px"><div></div><div></div><div></div><div></div></div><span class="lab">下滑 → 隐藏 + 进度条</span></div>
</div>`,

  /* ============ 卡片 card ============ */
  'card-01': `
<style>
.w{height:100%;background:#faf8ff;display:flex;flex-direction:column;align-items:center;padding:16px 24px}
.tog{display:flex;align-items:center;gap:8px;font-size:11px;color:#5b554a;margin-bottom:12px}
.sw{width:34px;height:18px;border-radius:999px;background:#6d3bf5;position:relative}
.sw:after{content:"";position:absolute;right:3px;top:3px;width:12px;height:12px;border-radius:50%;background:#fff}
.off{color:#8b8476}
.g{display:flex;gap:10px;width:100%}
.c{flex:1;background:#fff;border:1px solid #e8e2f5;border-radius:14px;padding:12px;text-align:center;position:relative;display:flex;flex-direction:column}
.c.hot{border:1.5px solid #6d3bf5;box-shadow:0 16px 30px -14px rgba(109,59,245,.5);transform:translateY(-8px)}
.c.hot:before{content:"最受欢迎";position:absolute;top:-9px;left:50%;transform:translateX(-50%);background:#6d3bf5;color:#fff;font-size:9px;padding:2px 9px;border-radius:999px;white-space:nowrap}
.c b{font-size:12px;color:#5b554a}
.c strong{font-size:26px;display:block;margin:4px 0}
.c strong small{font-size:10px;color:#8b8476;font-weight:400}
.c ul{list-style:none;padding:0;margin:4px 0 10px;font-size:10px;color:#6b6458;line-height:1.9;text-align:left}
.c li:before{content:"✓ ";color:#6d3bf5;font-weight:700}
.c i{margin-top:auto;font-style:normal;font-size:11px;font-weight:700;padding:7px 0;border-radius:9px;border:1px solid #d9cffb;color:#5a2ce0}
.c.hot i{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;border:0}
</style>
<div class="w">
 <div class="tog"><span>月付</span><span class="sw"></span><span class="off">年付（省 20%）</span></div>
 <div class="g">
  <div class="c"><b>基础版</b><strong>¥0<small>/月</small></strong><ul><li>3 个项目</li><li>基础看板</li><li>2 名成员</li></ul><i>免费开始</i></div>
  <div class="c hot"><b>专业版</b><strong>¥39<small>/月</small></strong><ul><li>无限项目</li><li>高级报表</li><li>20 名成员</li></ul><i>立即升级</i></div>
  <div class="c"><b>旗舰版</b><strong>¥99<small>/月</small></strong><ul><li>私有部署</li><li>专属客服</li><li>无限成员</li></ul><i>联系销售</i></div>
 </div>
</div>`,

  'card-02': `
<style>
.w{height:100%;background:#fff;padding:16px 24px}
.tabs{display:flex;gap:6px;margin-bottom:10px}
.tabs span{font-size:10.5px;padding:4px 12px;border-radius:999px;background:#f4f1e9;color:#6b6458}
.tabs .on{background:#1d1a15;color:#fff;font-weight:600}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.c{border:1px solid rgba(29,26,21,.08);border-radius:13px;overflow:hidden;background:#fff;box-shadow:0 6px 14px -10px rgba(29,26,21,.25)}
.cv{height:74px;display:grid;place-items:center;font-size:30px}
.a{background:linear-gradient(135deg,#c7d2fe,#fbcfe8)}.b{background:linear-gradient(135deg,#fde68a,#fb923c)}.c3{background:linear-gradient(135deg,#a7f3d0,#22d3ee)}
.bd{padding:8px 10px 10px}
.t{font-size:9px;color:#6d3bf5;font-weight:700}
h3{margin:3px 0 4px;font-size:11.5px;line-height:1.4}
.m{display:flex;align-items:center;gap:5px;font-size:9px;color:#8b8476;margin-top:6px}
.m i{width:14px;height:14px;border-radius:50%;background:#d9cffb;display:grid;place-items:center;font-style:normal;font-size:8px;color:#5a2ce0}
</style>
<div class="w">
 <div class="tabs"><span class="on">全部</span><span>设计</span><span>开发</span><span>效率</span></div>
 <div class="g">
  <div class="c"><div class="cv a">🎨</div><div class="bd"><span class="t">设计</span><h3>2026 年网页配色趋势</h3><div class="m"><i>林</i>林夏 · 6 分钟</div></div></div>
  <div class="c"><div class="cv b">⚡</div><div class="bd"><span class="t">开发</span><h3>让首屏快 2 倍的 5 个技巧</h3><div class="m"><i>周</i>周舟 · 8 分钟</div></div></div>
  <div class="c"><div class="cv c3">🧩</div><div class="bd"><span class="t">效率</span><h3>一个人也能跑的项目流程</h3><div class="m"><i>陈</i>陈默 · 5 分钟</div></div></div>
 </div>
</div>`,

  'card-03': `
<style>
.w{height:100%;background:#f7f5f0;padding:14px 22px}
.cols{columns:3;column-gap:10px}
.q{break-inside:avoid;background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:12px;padding:10px 11px;margin-bottom:10px;box-shadow:0 6px 14px -10px rgba(29,26,21,.25)}
.q.d{background:#1d1a15;color:#f3f0ea;border-color:#1d1a15}
.st{color:#f5a623;font-size:11px;letter-spacing:2px}
.q p{margin:4px 0 8px;font-size:10.5px;line-height:1.65}
.q .p{display:flex;align-items:center;gap:6px;font-size:9.5px;color:#8b8476}
.q.d .p{color:#b9b2c6}
.q .p i{width:20px;height:20px;border-radius:50%;background:linear-gradient(135deg,#c4b5fd,#f9a8d4);display:grid;place-items:center;font-style:normal;font-size:9px;color:#fff;font-weight:700}
</style>
<div class="w">
 <div class="cols">
  <div class="q"><div class="st">★★★★★</div><p>用了两周，团队周会从 1 小时缩到 20 分钟，进度一眼就能看到。</p><div class="p"><i>王</i>王倩 · 产品经理</div></div>
  <div class="q d"><div class="st">★★★★★</div><p>界面干净得不像效率工具，上手几乎没有学习成本。</p><div class="p"><i>李</i>李想 · 设计师</div></div>
  <div class="q"><div class="st">★★★★★</div><p>自动化工作流太香了，周报自动生成，再也不用手动拼表格。</p><div class="p"><i>张</i>张弛 · 研发负责人</div></div>
  <div class="q"><div class="st">★★★★★</div><p>客服响应很快，提的需求一周内就上线了。</p><div class="p"><i>赵</i>赵敏 · 运营</div></div>
  <div class="q"><div class="st">★★★★★</div><p>价格良心，小团队也负担得起。</p><div class="p"><i>刘</i>刘洋 · 创始人</div></div>
  <div class="q d"><div class="st">★★★★★</div><p>从 Notion 迁过来，数据导入很顺滑。</p><div class="p"><i>陈</i>陈晨 · 市场</div></div>
 </div>
</div>`,

  'card-04': `
<style>
.w{height:100%;background:#fff;padding:16px 22px}
.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.top b{font-size:14px}
.top span{font-size:10px;color:#8b8476}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:9px}
.c{border:1px solid rgba(29,26,21,.08);border-radius:12px;overflow:hidden;position:relative;background:#fff;box-shadow:0 6px 14px -10px rgba(29,26,21,.22)}
.im{aspect-ratio:1;display:grid;place-items:center;font-size:34px}
.a{background:#ede9fe}.b{background:#fce7f3}.c3{background:#fef3c7}.d{background:#d1fae5}
.h{position:absolute;right:6px;top:6px;width:18px;height:18px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:10px;box-shadow:0 2px 6px rgba(0,0,0,.12)}
.bd{padding:7px 8px 9px}
.bd b{display:block;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pr{margin-top:3px;font-size:11.5px;font-weight:800;color:#e0428f}
.pr small{font-size:9px;color:#b0a89a;text-decoration:line-through;font-weight:400;margin-left:3px}
.add{position:absolute;right:8px;bottom:8px;width:18px;height:18px;border-radius:50%;background:#1d1a15;color:#fff;display:grid;place-items:center;font-size:11px}
</style>
<div class="w">
 <div class="top"><b>本周上新</b><span>共 8 件商品</span></div>
 <div class="g">
  <div class="c"><div class="im a">🧴</div><span class="h">♡</span><div class="bd"><b>云朵香薰蜡烛</b><div class="pr">¥68<small>¥98</small></div></div><span class="add">＋</span></div>
  <div class="c"><div class="im b">👟</div><span class="h">♥</span><div class="bd"><b>轻云跑步鞋</b><div class="pr">¥299<small>¥399</small></div></div><span class="add">＋</span></div>
  <div class="c"><div class="im c3">🎧</div><span class="h">♡</span><div class="bd"><b>降噪耳机 Pro</b><div class="pr">¥499<small>¥599</small></div></div><span class="add">＋</span></div>
  <div class="c"><div class="im d">🪴</div><span class="h">♡</span><div class="bd"><b>桌面小绿植</b><div class="pr">¥39<small>¥59</small></div></div><span class="add">＋</span></div>
 </div>
</div>`,

  'card-05': `
<style>
.w{height:100%;background:#f7f5f0;display:flex;flex-direction:column;justify-content:center;padding:0 24px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.c{background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:14px;padding:12px;box-shadow:0 8px 16px -12px rgba(29,26,21,.25)}
.i{width:28px;height:28px;border-radius:9px;display:grid;place-items:center;font-size:14px;margin-bottom:8px}
.a{background:#ede9fe}.b{background:#d1fae5}.c3{background:#fef3c7}.d{background:#fce7f3}
.lb{font-size:10px;color:#8b8476}
.n{font-size:23px;font-weight:800;letter-spacing:-.01em;line-height:1.2;margin:2px 0 4px}
.up{font-size:9.5px;color:#16a34a}.dn{font-size:9.5px;color:#e11d48}
</style>
<div class="w">
 <div class="g">
  <div class="c"><div class="i a">👥</div><div class="lb">总用户</div><div class="n">12,480</div><div class="up">▲ 12.4% 环比</div></div>
  <div class="c"><div class="i b">✅</div><div class="lb">留存率</div><div class="n">98.6%</div><div class="up">▲ 1.2% 环比</div></div>
  <div class="c"><div class="i c3">⏱</div><div class="lb">平均加载</div><div class="n">1.24s</div><div class="dn">▼ 0.3s 环比</div></div>
  <div class="c"><div class="i d">💬</div><div class="lb">累计反馈</div><div class="n">1,204</div><div class="up">▲ 8.1% 环比</div></div>
 </div>
</div>`,

  /* ============ 表单 form ============ */
  'form-01': `
<style>
.w{height:100%;background:linear-gradient(135deg,#ede9fe,#fce7f3);display:grid;place-items:center}
.card{width:280px;background:#fff;border-radius:18px;padding:18px 20px;box-shadow:0 24px 46px -20px rgba(76,29,149,.45)}
.lg{display:flex;align-items:center;gap:7px;font-weight:800;font-size:13px;margin-bottom:10px}
.lg i{width:22px;height:22px;border-radius:7px;background:linear-gradient(120deg,#6d3bf5,#e0428f);display:grid;place-items:center;color:#fff;font-style:normal;font-size:11px}
h3{margin:0;font-size:18px}
.sub{font-size:10.5px;color:#8b8476;margin:2px 0 12px}
.f{margin-bottom:9px}
.f label{display:block;font-size:10px;color:#5b554a;margin-bottom:3px;font-weight:600}
.in{height:34px;border:1px solid #e4ddf3;border-radius:9px;display:flex;align-items:center;padding:0 10px;font-size:11px;color:#b0a89a;gap:6px}
.in b{margin-left:auto;font-size:11px;color:#8b8476;font-weight:400}
.row{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#6b6458;margin:2px 0 11px}
.row a{color:#5a2ce0;text-decoration:none}
.btn{height:36px;border-radius:10px;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;box-shadow:0 10px 20px -10px rgba(109,59,245,.8)}
.or{display:flex;align-items:center;gap:8px;font-size:9.5px;color:#b0a89a;margin:10px 0}
.or:before,.or:after{content:"";flex:1;height:1px;background:#eee9f8}
.s{display:flex;gap:8px}
.s span{flex:1;height:30px;border:1px solid #e4ddf3;border-radius:9px;display:grid;place-items:center;font-size:11px;font-weight:600;color:#5b554a}
.ft{text-align:center;font-size:10px;color:#8b8476;margin-top:10px}
.ft a{color:#5a2ce0;text-decoration:none}
</style>
<div class="w"><div class="card">
 <div class="lg"><i>N</i>Nimbus</div>
 <h3>欢迎回来</h3><div class="sub">登录你的账号，继续你的项目</div>
 <div class="f"><label>邮箱</label><div class="in">you@example.com</div></div>
 <div class="f"><label>密码</label><div class="in">••••••••<b>👁</b></div></div>
 <div class="row"><span>☑ 记住我</span><a>忘记密码？</a></div>
 <div class="btn">登录</div>
 <div class="or">或</div>
 <div class="s"><span>G 谷歌</span><span>  GitHub</span></div>
 <div class="ft">还没有账号？<a>立即注册</a></div>
</div></div>`,

  'form-02': `
<style>
.w{height:100%;background:#f7f5f0;display:grid;place-items:center}
.card{width:330px;background:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 20px 40px -22px rgba(29,26,21,.45)}
.steps{display:flex;align-items:center;justify-content:center;gap:0;margin-bottom:14px}
.st{display:flex;align-items:center;gap:6px;font-size:10px;color:#8b8476}
.st i{width:22px;height:22px;border-radius:50%;background:#f1eee7;display:grid;place-items:center;font-style:normal;font-size:10px;font-weight:700}
.st.done i{background:#d1fae5;color:#16a34a}
.st.on{color:#1d1a15;font-weight:700}
.st.on i{background:#6d3bf5;color:#fff}
.line{width:22px;height:1.5px;background:#e4ddf3;margin:0 6px}
h3{margin:0 0 10px;font-size:14px}
.f{margin-bottom:8px}
.f label{display:block;font-size:10px;color:#5b554a;margin-bottom:3px;font-weight:600}
.in{height:32px;border:1px solid #e4ddf3;border-radius:8px;display:flex;align-items:center;padding:0 9px;font-size:11px;color:#b0a89a}
.strength{display:flex;gap:4px;margin-top:5px}
.strength span{flex:1;height:3px;border-radius:2px;background:#f1eee7}
.strength .a{background:#f59e0b}.strength .b{background:#f59e0b}
.avatars{display:flex;gap:6px;margin-top:4px}
.avatars span{width:28px;height:28px;border-radius:50%;background:#f4f1e9;display:grid;place-items:center;font-size:14px}
.avatars .sel{border:2px solid #6d3bf5;background:#ede9fe}
.foot{display:flex;justify-content:space-between;margin-top:14px}
.foot span{padding:7px 16px;border-radius:9px;font-size:11px;font-weight:600}
.back{border:1px solid #e4ddf3;color:#5b554a}
.next{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff}
</style>
<div class="w"><div class="card">
 <div class="steps"><div class="st done"><i>✓</i>账号</div><span class="line"></span><div class="st on"><i>2</i>资料</div><span class="line"></span><div class="st"><i>3</i>完成</div></div>
 <h3>完善你的个人资料</h3>
 <div class="f"><label>昵称</label><div class="in">林夏</div></div>
 <div class="f"><label>密码</label><div class="in">••••••••••</div><div class="strength"><span class="a"></span><span class="b"></span><span></span></div></div>
 <div class="f"><label>选个头像</label><div class="avatars"><span class="sel">🧑‍🎨</span><span>🧑‍💻</span><span>🧑‍🚀</span><span>🐱</span><span>🌙</span></div></div>
 <div class="foot"><span class="back">上一步</span><span class="next">下一步 →</span></div>
</div></div>`,

  'form-03': `
<style>
.w{height:100%;background:#f1f1f3;display:grid;place-items:center}
.card{width:300px;background:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 18px 36px -20px rgba(29,26,21,.4)}
h3{margin:0 0 2px;font-size:15px}
.sub{font-size:10px;color:#8b8476;margin-bottom:12px}
.f{position:relative;margin-bottom:11px}
.f label{position:absolute;left:10px;top:-6px;font-size:9px;background:#fff;padding:0 4px;color:#5a2ce0;font-weight:600}
.f .in{height:34px;border:1.5px solid #6d3bf5;border-radius:9px;display:flex;align-items:center;padding:0 10px;font-size:11px;color:#1d1a15}
.f .in.ph{border:1px solid #dcdce2;color:#b0a89a}
.f .in.ph label{position:static;background:none;color:#b0a89a;font-weight:400;font-size:11px;padding:0}
.ta{height:56px;border:1px solid #dcdce2;border-radius:9px;padding:8px 10px;font-size:11px;color:#b0a89a;position:relative}
.ta b{position:absolute;right:8px;bottom:6px;font-size:9px;color:#b0a89a;font-weight:400}
.err{font-size:9.5px;color:#e11d48;margin-top:3px}
.btn{height:36px;border-radius:10px;background:#1d1a15;color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;margin-top:12px}
</style>
<div class="w"><div class="card">
 <h3>联系我们</h3><div class="sub">我们会在 1 个工作日内回复</div>
 <div class="f"><label>姓名</label><div class="in">林夏</div></div>
 <div class="f"><label>邮箱</label><div class="in" style="border-color:#e11d48">linxia@</div><div class="err">请输入完整的邮箱地址</div></div>
 <div class="f"><div class="in ph"><label>主题（下拉选择）</label><span style="margin-left:auto">▾</span></div></div>
 <div class="f"><div class="ta">想和你聊聊官网改版的事…<b>18 / 300</b></div></div>
 <div class="btn">发送留言</div>
</div></div>`,

  'form-04': `
<style>
.w{height:100%;background:#f7f5f0;padding:24px 60px}
.s{height:40px;border-radius:12px;background:#fff;border:1.5px solid #6d3bf5;box-shadow:0 0 0 4px rgba(109,59,245,.12);display:flex;align-items:center;gap:8px;padding:0 12px;font-size:12px}
.s b{font-weight:400}
.s i{margin-left:auto;font-style:normal;font-size:10px;color:#8b8476;border:1px solid #e6e0d6;border-radius:5px;padding:0 5px}
.panel{margin-top:8px;background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:14px;box-shadow:0 18px 36px -18px rgba(29,26,21,.35);padding:12px 14px}
.panel h4{margin:0 0 6px;font-size:10px;color:#8b8476;letter-spacing:.06em}
.rec{display:flex;gap:6px;margin-bottom:10px}
.rec span{font-size:10.5px;background:#f4f1e9;padding:3px 9px;border-radius:999px;color:#5b554a}
.rec span em{font-style:normal;color:#b0a89a;margin-left:4px}
.hot{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.hot span{font-size:10.5px;padding:3px 9px;border-radius:999px;color:#fff;font-weight:600}
.res{border-top:1px solid rgba(29,26,21,.08);padding-top:8px}
.res div{display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;font-size:11.5px}
.res .on{background:#f1ecff}
.res mark{background:#d9cffb;color:#3b1d9e;border-radius:3px;padding:0 2px}
.res small{margin-left:auto;font-size:9.5px;color:#8b8476}
</style>
<div class="w">
 <div class="s">🔍 <b>液态</b><i>/</i></div>
 <div class="panel">
  <h4>最近搜索</h4>
  <div class="rec"><span>骨架屏<em>✕</em></span><span>视差滚动<em>✕</em></span><span>Toast<em>✕</em></span></div>
  <h4>热门搜索</h4>
  <div class="hot"><span style="background:#6d3bf5">液态玻璃</span><span style="background:#e0428f">开场动画</span><span style="background:#0ea5a4">按钮</span><span style="background:#f59e0b">导航栏</span></div>
  <div class="res">
   <div class="on">🔘 液态<mark>玻璃</mark>按钮 · 高光 + 按压回弹 <small>按钮</small></div>
   <div>🎨 液态<mark>玻璃</mark>风 · Glassmorphism 整站皮肤 <small>风格</small></div>
  </div>
 </div>
</div>`,

  'form-05': `
<style>
.w{height:100%;background:#fff8f1;display:flex;gap:22px;padding:22px 30px}
.l{flex:1;display:flex;flex-direction:column;justify-content:center}
.k{display:inline-block;width:fit-content;font-size:10px;font-weight:700;color:#ea580c;background:#ffedd5;padding:3px 9px;border-radius:999px}
h2{margin:8px 0 6px;font-size:24px;line-height:1.2}
.l p{margin:0 0 8px;font-size:11px;color:#8a7a6c;line-height:1.7}
.l b{font-size:10.5px;color:#1d1a15}
.card{width:300px;background:#fff;border-radius:16px;padding:14px 16px;box-shadow:0 18px 36px -20px rgba(234,88,12,.45)}
.card label{display:block;font-size:9.5px;color:#8a7a6c;font-weight:600;margin:6px 0 4px}
.in{height:30px;border:1px solid #f2e3d5;border-radius:8px;display:flex;align-items:center;padding:0 9px;font-size:11px;color:#b0a89a}
.days{display:flex;gap:4px}
.days span{flex:1;height:34px;border-radius:8px;border:1px solid #f2e3d5;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9px;color:#8a7a6c}
.days b{font-size:12px;color:#1d1a15}
.days .on{background:#ea580c;border-color:#ea580c;color:#fff}
.days .on b{color:#fff}
.times{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}
.times span{height:26px;border-radius:7px;border:1px solid #f2e3d5;display:grid;place-items:center;font-size:10px}
.times .sel{background:#fff1e6;border-color:#ea580c;color:#ea580c;font-weight:700}
.times .full{color:#c9bdb1;text-decoration:line-through}
.btn{height:34px;border-radius:9px;background:#ea580c;color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700;margin-top:10px}
</style>
<div class="w">
 <div class="l"><span class="k">1 对 1 咨询</span><h2>预约你的<br>产品演示</h2><p>30 分钟线上演示，针对你的业务场景讲解。</p><b>👥 已预约 1,280 人</b></div>
 <div class="card">
  <label>姓名</label><div class="in">林夏</div>
  <label>日期</label>
  <div class="days"><span><b>12</b>周六</span><span><b>13</b>周日</span><span class="on"><b>14</b>周一</span><span><b>15</b>周二</span><span><b>16</b>周三</span><span><b>17</b>周四</span></div>
  <label>时间段</label>
  <div class="times"><span class="full">10:00</span><span class="sel">14:00</span><span>15:00</span><span class="full">16:00</span><span>17:00</span><span>18:00</span></div>
  <div class="btn">确认预约</div>
 </div>
</div>`,

  /* ============ 弹窗 modal ============ */
  'modal-01': `
<style>
.w{height:100%;background:#e9e5dc;position:relative;padding:20px 30px}
.bg{opacity:.45;filter:blur(1px)}
.bg .ln{height:12px;border-radius:6px;background:#cfc9bb;margin-bottom:10px}
.bg .ln.s{width:55%}
.mask{position:absolute;inset:0;background:rgba(15,12,25,.45);display:grid;place-items:center}
.dlg{width:290px;background:#fff;border-radius:16px;padding:16px 18px;box-shadow:0 30px 60px -20px rgba(0,0,0,.5)}
.ic{width:36px;height:36px;border-radius:50%;background:#fee2e2;display:grid;place-items:center;font-size:17px;margin-bottom:10px}
.dlg h3{margin:0 0 4px;font-size:14.5px}
.dlg p{margin:0 0 14px;font-size:11px;color:#6b6458;line-height:1.6}
.btns{display:flex;gap:8px;justify-content:flex-end}
.btns span{padding:7px 15px;border-radius:9px;font-size:11.5px;font-weight:600}
.cancel{border:1px solid #e4ddf3;color:#5b554a;box-shadow:0 0 0 2px rgba(109,59,245,.25)}
.del{background:#e11d48;color:#fff}
</style>
<div class="w">
 <div class="bg"><div class="ln s"></div><div class="ln"></div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln"></div></div>
 <div class="mask"><div class="dlg">
  <div class="ic">🗑</div>
  <h3>确认删除这个项目？</h3>
  <p>删除后项目里的 128 条任务和附件将不可恢复，请确认。</p>
  <div class="btns"><span class="cancel">取消</span><span class="del">确认删除</span></div>
 </div></div>
</div>`,

  'modal-02': `
<style>
.w{height:100%;background:#0b0b10;position:relative;display:grid;place-items:center;overflow:hidden}
.big{width:360px;height:230px;border-radius:14px;background:linear-gradient(135deg,#6d3bf5,#c084fc 45%,#f472b6 80%,#fb923c);box-shadow:0 30px 70px -20px rgba(109,59,245,.7);display:grid;place-items:center;font-size:52px}
.ar{position:absolute;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:50%;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.2);display:grid;place-items:center;color:#fff;font-size:17px}
.pre{left:26px}.nxt{right:26px}
.cl{position:absolute;right:18px;top:14px;width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.14);display:grid;place-items:center;color:#fff;font-size:14px}
.cnt{position:absolute;right:24px;bottom:16px;font-family:Consolas,monospace;font-size:12px;color:#c9c2e6}
.thumbs{position:absolute;left:24px;bottom:16px;display:flex;gap:6px}
.thumbs span{width:30px;height:20px;border-radius:4px;background:linear-gradient(135deg,#7c4dff,#f472b6);opacity:.5}
.thumbs .on{opacity:1;outline:1.5px solid #fff}
</style>
<div class="w">
 <div class="big">🌄</div>
 <span class="ar pre">‹</span><span class="ar nxt">›</span><span class="cl">✕</span>
 <div class="thumbs"><span></span><span></span><span class="on"></span><span></span></div>
 <div class="cnt">3 / 6 &nbsp;·&nbsp; ← → 切换 · Esc 关闭</div>
</div>`,

  'modal-03': `
<style>
.w{height:100%;background:#f4f4f7;position:relative;padding:22px 30px}
.pg .ln{height:11px;border-radius:6px;background:#e2e2ea;margin-bottom:10px}
.pg .ln.s{width:48%}
.stack{position:absolute;right:18px;top:16px;display:flex;flex-direction:column;gap:8px;width:230px}
.t{display:flex;align-items:center;gap:8px;background:#fff;border-radius:11px;padding:10px 12px;font-size:11.5px;box-shadow:0 14px 28px -14px rgba(29,26,21,.35);border-left:3px solid #16a34a}
.t i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:10px;color:#fff;background:#16a34a;flex:none}
.t span{margin-left:auto;color:#b0a89a;font-size:11px}
.err{border-left-color:#e11d48}.err i{background:#e11d48}
.warn{border-left-color:#f59e0b}.warn i{background:#f59e0b}
.load{border-left-color:#6d3bf5}.load i{background:none;border:2px solid #ddd;border-top-color:#6d3bf5;border-radius:50%}
</style>
<div class="w">
 <div class="pg"><div class="ln s"></div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln"></div><div class="ln s"></div></div>
 <div class="stack">
  <div class="t"><i>✓</i>已保存到剪贴板<span>✕</span></div>
  <div class="t err"><i>✕</i>网络异常，请重试<span>✕</span></div>
  <div class="t warn"><i>!</i>最多只能选择 3 项<span>✕</span></div>
  <div class="t load"><i></i>正在提交…</div>
 </div>
</div>`,

  'modal-04': `
<style>
.w{height:100%;background:#f7f5f0;position:relative;padding:22px 30px;overflow:hidden}
.bg .ln{height:11px;border-radius:6px;background:#e6e1d6;margin-bottom:10px}
.bg .ln.s{width:52%}
.mask{position:absolute;inset:0;background:rgba(15,12,25,.4)}
.dr{position:absolute;right:0;top:0;bottom:0;width:250px;background:#fff;padding:16px 16px 14px;display:flex;flex-direction:column;box-shadow:-20px 0 40px -20px rgba(0,0,0,.4)}
.hd{display:flex;justify-content:space-between;align-items:center;font-size:13.5px;font-weight:800;margin-bottom:12px}
.hd span{font-weight:400;color:#8b8476;font-size:12px}
.it{display:flex;gap:9px;align-items:center;padding:8px 0;border-bottom:1px solid #f1eee7}
.im{width:38px;height:38px;border-radius:9px;display:grid;place-items:center;font-size:18px;flex:none}
.a{background:#ede9fe}.b{background:#fce7f3}
.it b{display:block;font-size:11px}
.it small{font-size:9.5px;color:#8b8476}
.qty{margin-left:auto;display:flex;align-items:center;gap:6px;font-size:10.5px}
.qty i{width:17px;height:17px;border-radius:5px;border:1px solid #e4ddf3;display:grid;place-items:center;font-style:normal}
.sum{display:flex;justify-content:space-between;font-size:12px;font-weight:700;margin:12px 0 8px}
.sum small{font-size:9.5px;color:#8b8476;font-weight:400}
.btn{margin-top:auto;height:36px;border-radius:10px;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;display:grid;place-items:center;font-size:12px;font-weight:700}
</style>
<div class="w">
 <div class="bg"><div class="ln s"></div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln"></div></div>
 <div class="mask"></div>
 <div class="dr">
  <div class="hd">购物车（3）<span>✕</span></div>
  <div class="it"><div class="im a">🧴</div><div><b>云朵香薰蜡烛</b><small>¥68</small></div><div class="qty"><i>−</i>1<i>＋</i></div></div>
  <div class="it"><div class="im b">👟</div><div><b>轻云跑步鞋</b><small>¥299</small></div><div class="qty"><i>−</i>1<i>＋</i></div></div>
  <div class="it"><div class="im a">🎧</div><div><b>降噪耳机 Pro</b><small>¥499</small></div><div class="qty"><i>−</i>1<i>＋</i></div></div>
  <div class="sum"><span>小计 <small>共 3 件</small></span><span>¥866</span></div>
  <div class="btn">去结算</div>
 </div>
</div>`,

  'modal-05': `
<style>
.w{height:100%;background:#e9e6f2;position:relative;padding:24px 30px}
.bg{opacity:.4}.bg .ln{height:11px;border-radius:6px;background:#c9c3d8;margin-bottom:10px}
.mask{position:absolute;inset:0;background:rgba(20,15,35,.45);display:grid;place-items:start center;padding-top:36px}
.pn{width:420px;background:#17151f;color:#e9e6f5;border-radius:14px;border:1px solid rgba(255,255,255,.12);box-shadow:0 30px 60px -20px rgba(0,0,0,.6);overflow:hidden}
.sr{display:flex;align-items:center;gap:8px;padding:12px 14px;border-bottom:1px solid rgba(255,255,255,.09);font-size:12.5px}
.sr i{margin-left:auto;font-style:normal;font-size:9.5px;border:1px solid rgba(255,255,255,.2);border-radius:4px;padding:0 4px;color:#9b95b3}
.sec{padding:8px 8px 4px}
.sec h4{margin:0 4px 4px;font-size:9px;color:#7f7896;letter-spacing:.08em}
.cmd{display:flex;align-items:center;gap:8px;padding:7px 9px;border-radius:8px;font-size:11.5px}
.cmd.on{background:rgba(124,92,255,.25);color:#fff}
.cmd i{width:20px;height:20px;border-radius:6px;background:rgba(255,255,255,.1);display:grid;place-items:center;font-style:normal;font-size:11px}
.cmd small{margin-left:auto;font-size:9.5px;color:#7f7896}
</style>
<div class="w">
 <div class="bg"><div class="ln" style="width:44%"></div><div class="ln"></div><div class="ln"></div><div class="ln" style="width:60%"></div><div class="ln"></div></div>
 <div class="mask"><div class="pn">
  <div class="sr">🔍 搜索命令或页面… <i>ESC</i></div>
  <div class="sec"><h4>页面</h4>
   <div class="cmd on"><i>🏠</i>首页 <small>↵</small></div>
   <div class="cmd"><i>💰</i>定价 <small>P</small></div>
   <div class="cmd"><i>📘</i>文档 <small>D</small></div>
  </div>
  <div class="sec"><h4>操作</h4>
   <div class="cmd"><i>🌙</i>切换深浅色 <small>⌘ J</small></div>
   <div class="cmd"><i>🔗</i>复制当前链接 <small>⌘ C</small></div>
  </div>
 </div></div>
</div>`
};