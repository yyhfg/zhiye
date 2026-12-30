// 预览页源码 A：页面类（hero / landing）+ 按钮 + 页脚
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 首页首屏 hero ============ */
  'hero-01': `
<style>
.w{position:relative;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:radial-gradient(360px 220px at 50% 40%,rgba(109,59,245,.22),transparent 70%),radial-gradient(320px 200px at 74% 16%,rgba(224,66,143,.18),transparent 70%),#f7f5f0}
.w:before{content:"";position:absolute;inset:0;background-image:linear-gradient(rgba(29,26,21,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(29,26,21,.06) 1px,transparent 1px);background-size:28px 28px;-webkit-mask-image:radial-gradient(ellipse 60% 55% at 50% 42%,#000,transparent 78%);mask-image:radial-gradient(ellipse 60% 55% at 50% 42%,#000,transparent 78%)}
.w>*{position:relative}
.nav{position:absolute;top:0;left:0;right:0;display:flex;justify-content:space-between;align-items:center;padding:14px 24px;font-size:11px;color:#6b6458}
.logo{font-weight:800;font-size:13px;color:#1d1a15;letter-spacing:.04em}
.nav b{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;padding:5px 12px;border-radius:999px;font-size:10.5px;margin-left:8px}
.pill{font-size:10.5px;padding:4px 11px;border-radius:999px;background:#fff;border:1px solid rgba(29,26,21,.1);color:#6b6458;margin-bottom:12px}
h2{margin:0;font-family:"Songti SC","SimSun",serif;font-size:42px;line-height:1.15;letter-spacing:.02em;font-weight:900}
h2 em{font-style:normal;background:linear-gradient(120deg,#6d3bf5,#e0428f);-webkit-background-clip:text;background-clip:text;color:transparent}
p{margin:10px 0 16px;color:#6b6458;font-size:12.5px}
.btns{display:flex;gap:8px}
.btns span{padding:8px 18px;border-radius:999px;font-size:12px;font-weight:600}
.p1{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;box-shadow:0 8px 20px -8px rgba(109,59,245,.7)}
.p2{background:#fff;color:#1d1a15;border:1px solid rgba(29,26,21,.15)}
</style>
<div class="w">
  <div class="nav"><span class="logo">Nimbus</span><span>产品 · 定价 · 文档<b>免费试用</b></span></div>
  <span class="pill">● 全新 2.0 版本已发布</span>
  <h2>让团队协作<br><em>快人一步</em></h2>
  <p>一站式项目管理平台，两周内即可上线使用。</p>
  <div class="btns"><span class="p1">立即开始</span><span class="p2">预约演示</span></div>
</div>`,

  'hero-02': `
<style>
.w{display:flex;height:100%;align-items:center;gap:22px;padding:0 40px;background:linear-gradient(180deg,#fff,#f5f2fb)}
.l{flex:1}
.tag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.12em;color:#6d3bf5;background:rgba(109,59,245,.1);padding:3px 9px;border-radius:999px}
h2{margin:10px 0 8px;font-size:34px;line-height:1.15;letter-spacing:-.01em}
p{margin:0 0 14px;color:#6b6458;font-size:12.5px}
.btns{display:flex;gap:8px;margin-bottom:12px}
.b1{background:#1d1a15;color:#fff;padding:8px 16px;border-radius:10px;font-size:12px;font-weight:600}
.b2{background:#fff;border:1px solid rgba(29,26,21,.15);padding:8px 16px;border-radius:10px;font-size:12px}
.small{font-size:10.5px;color:#8b8476}
.r{flex:1;position:relative;height:250px}
.win{position:absolute;left:6px;top:30px;width:280px;background:#fff;border:1px solid rgba(29,26,21,.1);border-radius:12px;box-shadow:0 24px 50px -20px rgba(29,26,21,.35);transform:rotate(3deg);overflow:hidden}
.bar{display:flex;gap:4px;padding:8px 10px;border-bottom:1px solid rgba(29,26,21,.08);background:#faf9f6}
.bar i{width:6px;height:6px;border-radius:50%;background:#e5e0d5}
.bod{padding:10px}
.row{height:8px;border-radius:4px;background:#eee9f8;margin-bottom:6px}
.row.s{width:60%}
.row.g{background:linear-gradient(90deg,#b79cff,#f5a3c9);height:18px}
.grid3{display:flex;gap:6px}
.grid3 div{flex:1;height:30px;border-radius:5px;background:#f4f1fb}
.float{position:absolute;background:#fff;border-radius:9px;padding:6px 9px;font-size:10px;box-shadow:0 10px 24px -10px rgba(29,26,21,.3);border:1px solid rgba(29,26,21,.06);font-weight:600}
.f1{right:0;top:4px}
.f2{right:14px;bottom:2px}
</style>
<div class="w">
  <div class="l">
    <span class="tag">NEW · 2.0 上线</span>
    <h2>把想法<br>变成产品</h2>
    <p>拖拽式搭建，10 分钟上线你的第一个页面。</p>
    <div class="btns"><span class="b1">免费开始</span><span class="b2">看看演示</span></div>
    <div class="small">★ 4.9 · 已服务 1000+ 团队</div>
  </div>
  <div class="r">
    <div class="win"><div class="bar"><i></i><i></i><i></i></div><div class="bod"><div class="row g"></div><div class="row"></div><div class="row s"></div><div class="grid3"><div></div><div></div><div></div></div></div></div>
    <div class="float f1">✅ 新用户 +128</div>
    <div class="float f2">📈 转化率 12.4%</div>
  </div>
</div>`,

  'hero-03': `
<style>
.w{height:100%;background:#0a0a12;color:#f2f2f7;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;position:relative;overflow:hidden}
.w:before{content:"";position:absolute;width:440px;height:320px;left:-80px;top:-90px;background:radial-gradient(closest-side,rgba(124,77,255,.6),transparent);filter:blur(22px)}
.w:after{content:"";position:absolute;width:400px;height:300px;right:-70px;top:50px;background:radial-gradient(closest-side,rgba(0,200,255,.36),transparent);filter:blur(22px)}
.g{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:32px 32px;-webkit-mask-image:linear-gradient(180deg,transparent,#000 30%,transparent);mask-image:linear-gradient(180deg,transparent,#000 30%,transparent)}
.c{position:relative}
.k{font-family:Consolas,monospace;font-size:10.5px;color:#b7a1ff;border:1px solid rgba(157,123,255,.45);padding:3px 11px;border-radius:999px;letter-spacing:.08em}
h2{margin:12px 0 8px;font-size:40px;line-height:1.12;letter-spacing:-.02em}
h2 em{font-style:normal;background:linear-gradient(90deg,#9d7bff,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent}
p{margin:0 0 16px;color:#8b8b99;font-size:12.5px}
.b{display:inline-block;padding:9px 20px;border-radius:10px;background:linear-gradient(120deg,#7c4dff,#22d3ee);font-size:12px;font-weight:700;color:#06121c;box-shadow:0 0 26px rgba(124,77,255,.55)}
.logos{margin-top:18px;display:flex;gap:20px;font-size:10px;letter-spacing:.14em;color:#5d5d70}
</style>
<div class="w"><div class="g"></div>
 <div class="c">
  <span class="k">v2.4 · 全新发布</span>
  <h2>为开发者打造的<br><em>下一代云引擎</em></h2>
  <p>毫秒级冷启动 · 全球边缘节点 · 按量计费</p>
  <span class="b">立即体验 →</span>
  <div class="logos"><span>ACME</span><span>VERTEX</span><span>NOVA</span><span>ORBIT</span><span>PIXEL</span></div>
 </div>
</div>`,

  'hero-04': `
<style>
.w{height:100%;background:#fffbf2;display:flex;flex-direction:column;align-items:center;padding:24px 36px}
h2{margin:0;font-size:30px;letter-spacing:-.01em}
p{margin:4px 0 12px;color:#8a7f6c;font-size:12px}
.s{width:370px;height:36px;border-radius:999px;background:#fff;border:1.5px solid #6d3bf5;box-shadow:0 0 0 4px rgba(109,59,245,.12);display:flex;align-items:center;padding:0 12px;gap:8px;font-size:12px;color:#b0a89a}
.s b{margin-left:auto;font-family:Consolas,monospace;font-size:10px;border:1px solid #e6dfd2;border-radius:5px;padding:0 5px;color:#8a7f6c;font-weight:400}
.chips{display:flex;gap:6px;margin:10px 0 14px}
.chips span{font-size:10.5px;padding:3px 10px;border-radius:999px;color:#fff;font-weight:600}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
.c{background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:12px;padding:9px;box-shadow:0 6px 16px -10px rgba(29,26,21,.18)}
.i{width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font-size:14px;background:#f1ecff;margin-bottom:6px}
.c b{display:block;font-size:11.5px}
.c small{font-size:9.5px;color:#8a7f6c}
</style>
<div class="w">
 <h2>找到趁手的工具</h2>
 <p>收录 200+ 款精选在线工具，即开即用</p>
 <div class="s"><span>🔍</span> 搜索工具、场景或功能… <b>/</b></div>
 <div class="chips"><span style="background:#6d3bf5">🔥 热门</span><span style="background:#e0428f">设计</span><span style="background:#0ea5a4">效率</span><span style="background:#f59e0b">AI</span><span style="background:#3b82f6">开发</span></div>
 <div class="g">
  <div class="c"><div class="i">🎨</div><b>配色生成器</b><small>一键生成调色板</small></div>
  <div class="c"><div class="i" style="background:#ffe8f1">✂️</div><b>图片压缩</b><small>无损瘦身 80%</small></div>
  <div class="c"><div class="i" style="background:#e6f7f5">📝</div><b>Markdown 排版</b><small>实时预览导出</small></div>
  <div class="c"><div class="i" style="background:#fff3dc">🔤</div><b>字体配对</b><small>中英文字体推荐</small></div>
  <div class="c"><div class="i" style="background:#e8f0ff">🧮</div><b>单位换算</b><small>长度 面积 重量</small></div>
  <div class="c"><div class="i" style="background:#f3e8ff">🤖</div><b>提示词库</b><small>网页提示词合集</small></div>
 </div>
</div>`,

  'hero-05': `
<style>
.w{height:100%;background:#f7f5f0;padding:24px 40px;display:flex;flex-direction:column;position:relative;overflow:hidden}
.top{display:flex;justify-content:space-between;font-size:10px;letter-spacing:.18em;color:#8b8476}
h2{margin:24px 0 0;font-family:"Songti SC","SimSun",serif;font-weight:900;font-size:64px;line-height:1.04;letter-spacing:-.01em}
h2 span{color:#c8322b}
.side{position:absolute;right:40px;top:118px;width:136px;font-size:11px;line-height:1.9;color:#5b554a}
.bot{margin-top:auto;border-top:1px solid rgba(29,26,21,.18);padding-top:10px;display:flex;justify-content:space-between;align-items:center;font-size:11px;color:#5b554a}
.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#c8322b;margin-right:6px;vertical-align:middle}
</style>
<div class="w">
 <div class="top"><span>VOL.07 — 2026 冬季刊</span><span>慢 · 设计 · 生活</span></div>
 <h2>慢慢来，<br>比较快<span>。</span></h2>
 <div class="side">一本关于设计、手艺与日常的独立刊物。每季一期，只讲一件事。</div>
 <div class="bot"><span><span class="dot"></span>向下滚动</span><span>↓</span></div>
</div>`,

  /* ============ 整页模板 landing ============ */
  'landing-01': `
<style>
.w{width:1280px;height:800px;transform:scale(.5);transform-origin:0 0;background:#fff;font-size:18px}
.nav{display:flex;justify-content:space-between;align-items:center;padding:20px 60px;border-bottom:1px solid #eee;font-size:17px;color:#555}
.nav b{font-size:22px;color:#1d1a15}
.nav i{font-style:normal;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;padding:8px 20px;border-radius:10px;font-size:15px;margin-left:16px}
.hero{text-align:center;padding:44px 0 34px;background:radial-gradient(400px 200px at 50% 0,rgba(109,59,245,.12),transparent 70%)}
.hero h1{margin:0;font-size:62px;line-height:1.1}
.hero h1 em{font-style:normal;color:#6d3bf5}
.hero p{margin:14px 0 22px;color:#777;font-size:20px}
.hero span{display:inline-block;padding:14px 34px;border-radius:12px;font-size:18px;font-weight:700;margin:0 8px}
.b1{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff}
.b2{border:2px solid #ddd}
.feat{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:0 60px}
.f{border:1px solid #ececec;border-radius:16px;padding:20px}
.f i{display:block;width:40px;height:40px;border-radius:10px;background:#f1ecff;margin-bottom:12px;font-style:normal;display:grid;place-items:center;font-size:20px}
.f b{font-size:20px}
.f p{margin:6px 0 0;font-size:15px;color:#888}
.price{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:26px 60px 0}
.p{border:1px solid #e8e8e8;border-radius:16px;padding:18px 20px;text-align:center}
.p.hot{border:2px solid #6d3bf5;box-shadow:0 14px 30px -14px rgba(109,59,245,.45);position:relative}
.p.hot:after{content:"最受欢迎";position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#6d3bf5;color:#fff;font-size:12px;padding:2px 12px;border-radius:999px}
.p b{font-size:15px}
.p strong{display:block;font-size:36px;margin:6px 0}
.p span{display:block;font-size:14px;color:#888;line-height:2}
.p i{display:block;margin-top:10px;padding:8px;border-radius:8px;background:#f3f0ff;color:#6d3bf5;font-style:normal;font-size:15px;font-weight:700}
.p.hot i{background:#6d3bf5;color:#fff}
</style>
<div class="w">
 <div class="nav"><b>Nimbus</b><span>功能 &nbsp; 定价 &nbsp; 文档 &nbsp; 博客 <i>免费试用</i></span></div>
 <div class="hero"><h1>让团队协作 <em>快人一步</em></h1><p>一站式项目管理平台，两周内即可上线使用。</p><span class="b1">立即开始</span><span class="b2">预约演示</span></div>
 <div class="feat">
  <div class="f"><i>⚡</i><b>极速上手</b><p>5 分钟完成配置</p></div>
  <div class="f"><i>🔒</i><b>安全可靠</b><p>企业级数据加密</p></div>
  <div class="f"><i>📊</i><b>数据洞察</b><p>实时看板与报表</p></div>
 </div>
 <div class="price">
  <div class="p"><b>基础版</b><strong>¥0</strong><span>3 个项目</span><span>基础看板</span><i>免费开始</i></div>
  <div class="p hot"><b>专业版</b><strong>¥39</strong><span>无限项目</span><span>高级报表</span><i>立即升级</i></div>
  <div class="p"><b>旗舰版</b><strong>¥99</strong><span>私有部署</span><span>专属客服</span><i>联系销售</i></div>
 </div>
</div>`,

  'landing-02': `
<style>
.w{height:100%;background:#fff;padding:20px 36px;display:flex;flex-direction:column}
.nav{display:flex;justify-content:space-between;font-size:11.5px;color:#6b6458}
.nav b{color:#1d1a15;font-size:13px}
.hero{display:flex;justify-content:space-between;align-items:flex-end;margin:14px 0 14px}
.hero h2{margin:0;font-size:42px;line-height:1.05;letter-spacing:-.01em}
.hero h2 small{display:block;font-size:15px;font-weight:400;color:#8b8476;letter-spacing:0;margin-top:6px}
.hero span{font-size:11px;color:#8b8476}
.g{display:grid;grid-template-columns:1fr 1fr;gap:10px;flex:1}
.p{border-radius:14px;padding:12px;display:flex;flex-direction:column;justify-content:flex-end;color:#fff;position:relative;overflow:hidden}
.p b{font-size:14px}
.p small{font-size:10px;opacity:.85}
.p:after{content:"↗";position:absolute;right:12px;top:10px;font-size:16px}
.a{background:linear-gradient(135deg,#6d3bf5,#c084fc)}
.b{background:linear-gradient(135deg,#f472b6,#fb923c)}
.c{background:linear-gradient(135deg,#0ea5e9,#22d3ee)}
.d{background:linear-gradient(135deg,#1d1a15,#4b5563)}
</style>
<div class="w">
 <div class="nav"><b>林夏 · LIN XIA</b><span>关于 &nbsp; 作品 &nbsp; 联系</span></div>
 <div class="hero"><h2>设计师 林夏<small>专注品牌与界面设计 · 深圳</small></h2><span>2022 — 2026</span></div>
 <div class="g">
  <div class="p a"><b>气泡水品牌视觉</b><small>品牌 / 包装</small></div>
  <div class="p b"><b>晴日 App 改版</b><small>界面 / 动效</small></div>
  <div class="p c"><b>海洋环保海报</b><small>插画 / 平面</small></div>
  <div class="p d"><b>书店空间导视</b><small>空间 / 标识</small></div>
 </div>
</div>`,

  'landing-03': `
<style>
.w{height:100%;background:radial-gradient(400px 260px at 50% 0,rgba(34,211,238,.25),transparent 70%),linear-gradient(180deg,#0d1024,#141a3a);color:#eef;display:flex;flex-direction:column;align-items:center;padding:22px 36px}
.top{width:100%;display:flex;justify-content:space-between;font-size:11px;color:#9fb0d8}
.top b{background:linear-gradient(120deg,#22d3ee,#7c4dff);padding:5px 12px;border-radius:999px;color:#06121c;font-size:10.5px}
.k{font-size:10.5px;letter-spacing:.2em;color:#22d3ee;margin-top:10px}
h2{margin:6px 0 2px;font-size:30px;letter-spacing:.02em}
p{margin:0;font-size:11.5px;color:#9fb0d8}
.cd{display:flex;gap:8px;margin:14px 0 12px}
.cd div{width:64px;padding:8px 0;border-radius:12px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14);text-align:center}
.cd b{display:block;font-family:Consolas,monospace;font-size:26px;line-height:1.1;color:#fff}
.cd small{font-size:9.5px;color:#9fb0d8}
.ag{width:100%;display:flex;gap:10px}
.ag div{flex:1;padding:8px 10px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);font-size:10px;color:#c9d4f0}
.ag b{display:block;color:#22d3ee;font-family:Consolas,monospace;font-size:11px}
</style>
<div class="w">
 <div class="top"><span>◆ NOVA TECH</span><b>立即报名</b></div>
 <div class="k">2027 SPRING LAUNCH</div>
 <h2>2027 春季新品发布会</h2>
 <p>2027 年 1 月 1 日 20:00 · 线上直播</p>
 <div class="cd"><div><b>00</b><small>天</small></div><div><b>12</b><small>时</small></div><div><b>36</b><small>分</small></div><div><b>45</b><small>秒</small></div></div>
 <div class="ag">
  <div><b>20:00</b>开场致辞</div>
  <div><b>20:20</b>新品揭晓</div>
  <div><b>20:50</b>嘉宾对谈</div>
  <div><b>21:30</b>抽奖环节</div>
 </div>
</div>`,

  'landing-04': `
<style>
.w{height:100%;background:#fff7f3;display:flex;align-items:center;padding:0 40px;gap:20px}
.l{flex:1}
.k{display:inline-block;font-size:10px;font-weight:700;color:#e0428f;background:#ffe3ec;padding:3px 10px;border-radius:999px;letter-spacing:.06em}
h2{margin:10px 0 6px;font-size:34px;line-height:1.12;letter-spacing:-.01em}
p{margin:0 0 14px;color:#7a6a64;font-size:12.5px}
.dl{display:flex;gap:8px}
.dl span{display:flex;align-items:center;gap:5px;background:#1d1a15;color:#fff;font-size:10.5px;padding:7px 12px;border-radius:9px}
.st{font-size:10.5px;color:#8b7a74;margin-top:10px}
.ph{width:168px;height:318px;border-radius:32px;background:#1d1a15;padding:7px;box-shadow:0 30px 50px -22px rgba(29,26,21,.5);flex:none}
.sc{height:100%;border-radius:26px;background:linear-gradient(180deg,#ffe6ee,#fff);padding:22px 12px 12px;position:relative;overflow:hidden}
.isl{position:absolute;top:9px;left:50%;transform:translateX(-50%);width:48px;height:12px;border-radius:999px;background:#1d1a15}
.sc h3{margin:0 0 8px;font-size:13px;line-height:1.3}
.sc .q{height:52px;border-radius:12px;background:linear-gradient(120deg,#ff7a9c,#ffb36b);margin-bottom:8px}
.sc .r{height:9px;border-radius:5px;background:#ffe0e8;margin-bottom:6px}
.sc .r.s{width:62%}
.sc .t{display:flex;gap:6px;margin-top:8px}
.sc .t div{flex:1;height:44px;border-radius:10px;background:#fff;border:1px solid #ffe0e8;font-size:15px;display:grid;place-items:center}
</style>
<div class="w">
 <div class="l">
  <span class="k">全新 3.0</span>
  <h2>把每天的<br>好心情记下来</h2>
  <p>轻量日记 App，三秒记录，自动生成月报。</p>
  <div class="dl"><span>🍎 App Store</span><span>▶ Android</span></div>
  <div class="st">★ 4.8 · 12 万条评价</div>
 </div>
 <div class="ph"><div class="sc"><div class="isl"></div><h3>今天心情不错 🌤</h3><div class="q"></div><div class="r"></div><div class="r s"></div><div class="t"><div>😊</div><div>📷</div><div>🎵</div></div></div></div>
</div>`,

  'landing-05': `
<style>
.w{height:100%;background:#0b0b10;color:#e9e9ef;padding:26px 40px;display:flex;flex-direction:column;align-items:center;font-family:Consolas,"Courier New",monospace}
h2{margin:0;font-size:34px;letter-spacing:-.02em}
h2 span{color:#7cffb2}
p{margin:6px 0 14px;font-family:"Microsoft YaHei",sans-serif;font-size:12px;color:#8b8b9c}
.cmd{display:flex;align-items:center;gap:10px;background:#14141c;border:1px solid rgba(255,255,255,.1);border-radius:10px;padding:10px 14px;font-size:12.5px;width:400px}
.cmd i{color:#7cffb2;font-style:normal}
.cmd b{margin-left:auto;font-size:10.5px;font-weight:600;background:#23232f;border:1px solid rgba(255,255,255,.14);padding:3px 8px;border-radius:6px;color:#c9c9d6;font-family:"Microsoft YaHei",sans-serif}
.btns{display:flex;gap:8px;margin:12px 0 16px;font-family:"Microsoft YaHei",sans-serif}
.btns span{font-size:11px;padding:6px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.16)}
.btns .st{background:#fff;color:#0b0b10;font-weight:700;border-color:#fff}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%;font-family:"Microsoft YaHei",sans-serif}
.c{background:#12121a;border:1px solid rgba(255,255,255,.08);border-radius:10px;padding:9px 10px}
.c b{display:block;font-size:11.5px;margin-bottom:2px}
.c small{font-size:9.5px;color:#8b8b9c}
.c em{font-style:normal;margin-right:4px}
</style>
<div class="w">
 <h2>tinyfetch<span>_</span></h2>
 <p>一个 3KB 的零依赖请求库，自动重试 · 超时取消 · 类型提示</p>
 <div class="cmd"><i>$</i> npm install tinyfetch <b>复制</b></div>
 <div class="btns"><span class="st">★ Star 12.4k</span><span>GitHub</span><span>文档</span></div>
 <div class="g">
  <div class="c"><b><em>⚡</em>3KB 体积</b><small>gzip 后仅 1.2KB</small></div>
  <div class="c"><b><em>🔁</em>自动重试</b><small>指数退避策略</small></div>
  <div class="c"><b><em>🧩</em>零依赖</b><small>可直接 CDN 引入</small></div>
  <div class="c"><b><em>⏱</em>超时取消</b><small>AbortController</small></div>
  <div class="c"><b><em>📦</em>TypeScript</b><small>完整类型声明</small></div>
  <div class="c"><b><em>🧪</em>100% 测试</b><small>覆盖核心流程</small></div>
 </div>
</div>`,

  /* ============ 按钮 button ============ */
  'button-01': `
<style>
.w{height:100%;display:flex;gap:14px;padding:20px}
.pane{flex:1;border-radius:18px;display:grid;place-items:center;position:relative;overflow:hidden}
.light{background:linear-gradient(135deg,#e9d5ff,#fbcfe8 55%,#fed7aa)}
.dark{background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#4c1d95)}
.gb{position:relative;padding:14px 34px;border-radius:999px;font-size:14px;font-weight:700;color:#1d1a15;cursor:pointer;background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(255,255,255,.18));border:1px solid rgba(255,255,255,.7);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 10px 26px -10px rgba(29,26,21,.45),inset 0 1px 0 rgba(255,255,255,.9),inset 0 -6px 12px rgba(255,255,255,.15)}
.gb:before{content:"";position:absolute;inset:0;border-radius:999px;background:linear-gradient(120deg,rgba(255,255,255,.75),transparent 45%);opacity:.6;pointer-events:none}
.dark .gb{color:#fff;background:linear-gradient(180deg,rgba(255,255,255,.28),rgba(255,255,255,.08));border-color:rgba(255,255,255,.35);box-shadow:0 14px 30px -10px rgba(0,0,0,.6),inset 0 1px 0 rgba(255,255,255,.5);transition:transform .18s ease,box-shadow .18s ease}
.gb:hover{transform:translateY(-2px);box-shadow:0 16px 32px -12px rgba(29,26,21,.55),inset 0 1px 0 rgba(255,255,255,.9)}
.gb:active{transform:scale(.95)}
.dark .gb:hover{box-shadow:0 18px 36px -12px rgba(0,0,0,.7),inset 0 1px 0 rgba(255,255,255,.5)}
.lab{position:absolute;left:14px;top:12px;font-size:10.5px;color:rgba(29,26,21,.55);font-weight:600}
.dark .lab{color:rgba(255,255,255,.6)}
.st{position:absolute;bottom:12px;font-size:10px;color:rgba(29,26,21,.45)}
.dark .st{color:rgba(255,255,255,.5)}
</style>
<div class="w">
 <div class="pane light"><span class="lab">浅色背景</span><span class="gb">开启探索 →</span><span class="st">模糊 14px · 顶部高光 · 按压回弹</span></div>
 <div class="pane dark"><span class="lab">深色背景</span><span class="gb">开启探索 →</span><span class="st">按下 scale(.96) 再回弹</span></div>
</div>`,

  'button-02': `
<style>
.w{height:100%;background:#f7f5f0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.r{display:flex;gap:12px;align-items:center}
.p{position:relative;overflow:hidden;padding:13px 30px;border-radius:12px;font-size:13.5px;font-weight:700;color:#fff;background:linear-gradient(120deg,#6d3bf5,#e0428f);box-shadow:0 12px 26px -12px rgba(109,59,245,.8)}
.p:after{content:"";position:absolute;top:-40%;left:-30%;width:40%;height:180%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:rotate(18deg)}
.p{cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
.p:hover{transform:translateY(-2px);box-shadow:0 18px 30px -12px rgba(109,59,245,.9)}
.p:hover:after{animation:sh .8s ease}
@keyframes sh{from{left:-30%}to{left:125%}}
.p:active{transform:scale(.96)}
.s{padding:13px 28px;border-radius:12px;font-size:13.5px;font-weight:700;color:#5a2ce0;background:#fff;border:1.5px solid #d9cffb;cursor:pointer;transition:all .18s ease}
.s:hover{border-color:#6d3bf5;color:#3f1fc9;background:#f7f3ff}
.s:active{transform:scale(.97)}
.d{padding:13px 28px;border-radius:12px;font-size:13.5px;font-weight:700;color:#fff;background:linear-gradient(120deg,#6d3bf5,#e0428f);opacity:.45;box-shadow:none}
.i{display:flex;align-items:center;gap:6px;padding:13px 24px;border-radius:12px;font-size:13.5px;font-weight:700;background:#1d1a15;color:#fff;cursor:pointer;transition:transform .18s ease}
.i:hover{transform:translateY(-2px)}
.i i{font-style:normal;font-size:15px;display:inline-block;transition:transform .18s ease}
.i:hover i{transform:translateX(4px)}
.cap{font-size:10.5px;color:#8b8476}
</style>
<div class="w">
 <div class="r"><span class="p">主按钮 · 悬停流光</span><span class="s">次级按钮</span></div>
 <div class="r"><span class="i">带图标按钮 <i>→</i></span><span class="d">禁用态</span></div>
 <div class="cap">渐变主按钮 / 描边次按钮 / 图标位移 / 禁用态</div>
</div>`,

  'button-03': `
<style>
.w{height:100%;background:#fdf6e3;background-image:radial-gradient(rgba(29,26,21,.16) 1px,transparent 1px);background-size:18px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.r{display:flex;gap:16px}
.b{padding:12px 26px;border:2.5px solid #111;border-radius:6px;font-weight:900;font-size:14px;box-shadow:4px 4px 0 #111;letter-spacing:.02em;cursor:pointer;transition:transform .12s ease,box-shadow .12s ease}
.b:hover{transform:translate(2px,2px);box-shadow:2px 2px 0 #111}
.b:active{transform:translate(4px,4px);box-shadow:0 0 0 #111}
.y{background:#ffe14d}.b2{background:#7cc4ff}.p2{background:#ff8fc8;color:#111}
.a{width:50px;padding:12px 0;text-align:center;background:#fff}
.pushed{transform:translate(4px,4px);box-shadow:0 0 0 #111;background:#c9f27e}
.cap{font-size:10.5px;font-weight:700;color:#111;background:#fff;border:2px solid #111;padding:3px 10px;border-radius:999px}
</style>
<div class="w">
 <div class="r"><span class="b y">开始使用</span><span class="b b2">看文档</span><span class="b p2">买它</span></div>
 <div class="r"><span class="b a">←</span><span class="b a">→</span><span class="b pushed">按下去啦</span></div>
 <div class="cap">粗描边 · 硬阴影 · 悬停位移 · 按下贴底</div>
</div>`,

  'button-04': `
<style>
.w{height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px}
.r{display:flex;gap:12px;align-items:center}
.b{height:48px;padding:0 26px;border-radius:12px;font-size:14px;font-weight:700;display:flex;align-items:center;gap:8px;cursor:pointer;transition:transform .16s ease,filter .16s ease}
.b:hover{transform:translateY(-2px);filter:brightness(1.07)}
.b:active{transform:scale(.97)}
.a{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;box-shadow:0 12px 24px -12px rgba(109,59,245,.75)}
.b2{background:#6d3bf5;color:#fff}
.c{background:#16a34a;color:#fff}
.sp{width:14px;height:14px;border-radius:50%;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;animation:sp .8s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.ck{width:16px;height:16px}
.cap{font-size:10.5px;color:#8b8476}
</style>
<div class="w">
 <div class="r">
  <span class="b a">提交申请</span>
  <span class="b b2"><span class="sp"></span>提交中…</span>
  <span class="b c"><svg class="ck" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>已提交</span>
 </div>
 <div class="cap">默认 → loading（禁用 + 转圈）→ 成功（变绿 + 对勾）</div>
</div>`,

  'button-05': `
<style>
.w{height:100%;background:#13111c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.r{display:flex;gap:10px;align-items:center}
.b{padding:9px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.28);color:#e9e6f5;font-size:12.5px;background:transparent;cursor:pointer;transition:background-color .2s ease,border-color .2s ease,color .2s ease}
.b:hover{background:#7c5cff;border-color:#7c5cff;color:#fff}
.b:active{transform:scale(.96)}
.s{padding:6px 13px;font-size:11px}
.l{padding:12px 24px;font-size:14px}
.act{background:#7c5cff;border-color:#7c5cff;color:#fff;font-weight:700}
.ic{width:38px;height:38px;padding:0;display:grid;place-items:center;border-radius:50%;font-size:15px}
.dg{border-color:#f87171;color:#f87171}
.h{background:linear-gradient(90deg,#7c5cff,#7c5cff) no-repeat;background-size:100% 100%;border-color:transparent;color:#fff}
.cap{font-size:10.5px;color:#7f7896}
</style>
<div class="w">
 <div class="r"><span class="b s">小号</span><span class="b">中号</span><span class="b l">大号按钮</span></div>
 <div class="r"><span class="b act">选中态</span><span class="b ic">♥</span><span class="b ic">＋</span><span class="b dg">删除</span></div>
 <div class="r"><span class="b h">悬停填充滑入</span></div>
 <div class="cap">幽灵描边 · 四种尺寸 · 悬停从左到右填充</div>
</div>`,

  /* ============ 页脚 footer ============ */
  'footer-01': `
<style>
.w{height:100%;background:#fff;display:flex;flex-direction:column;justify-content:center;padding:0 40px}
.top{display:flex;gap:30px}
.brand{width:180px}
.lg{display:flex;align-items:center;gap:8px;font-weight:800;font-size:16px}
.lg i{width:26px;height:26px;border-radius:8px;background:linear-gradient(120deg,#6d3bf5,#e0428f);display:grid;place-items:center;color:#fff;font-style:normal;font-size:13px}
.brand p{margin:8px 0 12px;font-size:11px;color:#8b8476;line-height:1.7}
.soc{display:flex;gap:6px}
.soc span{width:24px;height:24px;border-radius:50%;background:#f4f1e9;display:grid;place-items:center;font-size:11px}
.cols{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.cols b{display:block;font-size:11.5px;margin-bottom:8px}
.cols a{display:block;font-size:10.5px;color:#8b8476;line-height:2;text-decoration:none}
.hr{height:1px;background:rgba(29,26,21,.1);margin:16px 0 12px}
.bot{display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#8b8476}
.bot span{padding:3px 8px;border:1px solid rgba(29,26,21,.14);border-radius:6px}
</style>
<div class="w">
 <div class="top">
  <div class="brand"><div class="lg"><i>N</i>Nimbus</div><p>让团队协作快人一步。为成长型团队打造的项目管理平台。</p><div class="soc"><span>𝕏</span><span>in</span><span>▶</span></div></div>
  <div class="cols">
   <div><b>产品</b><a>功能</a><a>定价</a><a>更新日志</a><a>下载</a></div>
   <div><b>解决方案</b><a>市场团队</a><a>研发团队</a><a>设计团队</a><a>大型企业</a></div>
   <div><b>资源</b><a>文档</a><a>博客</a><a>帮助中心</a><a>API</a></div>
   <div><b>公司</b><a>关于我们</a><a>加入我们</a><a>联系我们</a><a>合作伙伴</a></div>
  </div>
 </div>
 <div class="hr"></div>
 <div class="bot"><span>© 2026 Nimbus Inc.</span><span>隐私条款 · 服务条款 · 粤ICP备00000000号</span><span>简体中文 ▾</span></div>
</div>`,

  'footer-02': `
<style>
.w{height:100%;background:#f7f5f0;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:0 40px}
h2{margin:0;font-family:"Songti SC","SimSun",serif;font-size:40px;font-weight:900;letter-spacing:.02em}
a{display:inline-block;margin:14px 0 26px;padding:10px 24px;border-radius:999px;background:#1d1a15;color:#fff;font-size:12.5px;text-decoration:none}
.hr{width:100%;height:1px;background:rgba(29,26,21,.12)}
.bot{width:100%;display:flex;justify-content:space-between;align-items:center;padding-top:12px;font-size:11px;color:#8b8476}
.bot b{color:#1d1a15;font-weight:600}
</style>
<div class="w">
 <h2>有想法？一起聊聊</h2>
 <a href="#">hello@studio.design →</a>
 <div class="hr"></div>
 <div class="bot"><span>© 2026 Studio</span><span>关于 · 作品 · 联系</span><span><b>回到顶部 ↑</b></span></div>
</div>`,

  'footer-03': `
<style>
.w{height:100%;background:#0b0b10;color:#f5f3ee;position:relative;overflow:hidden;display:flex;flex-direction:column}
.top{display:flex;justify-content:space-between;padding:22px 40px 0;font-size:11px;color:#8b8b9c}
.top b{color:#f5f3ee;border:1px solid rgba(255,255,255,.2);padding:4px 12px;border-radius:999px;font-weight:500}
.big{position:absolute;left:36px;bottom:-52px;font-size:170px;font-weight:900;letter-spacing:-.04em;line-height:1;background:linear-gradient(180deg,#f5f3ee 10%,rgba(245,243,238,0) 92%);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap}
.glow{position:absolute;left:40px;bottom:0;width:420px;height:160px;background:radial-gradient(closest-side,rgba(157,123,255,.35),transparent);filter:blur(10px)}
</style>
<div class="w">
 <div class="top"><span>产品 · 关于 · 博客 · 联系</span><span>© 2026 ORBIT</span><b>Back to top ↑</b></div>
 <div class="glow"></div>
 <div class="big">ORBIT</div>
</div>`,

  'footer-04': `
<style>
.w{height:100%;background:linear-gradient(180deg,#0d1226,#0a0f1f);color:#e8ecf7;display:flex;flex-direction:column;justify-content:center;padding:0 44px}
.top{display:flex;gap:30px;align-items:flex-start}
.l{width:210px}
.l b{font-size:18px;letter-spacing:.02em}
.l p{margin:6px 0 0;font-size:11px;color:#93a0bf;line-height:1.7}
.r{flex:1}
.r h3{margin:0 0 8px;font-size:15px}
.box{display:flex;align-items:center;gap:8px;background:#141b33;border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:5px 5px 5px 14px;font-size:12px;color:#7f8db0}
.box b{margin-left:auto;background:#ffe14d;color:#111;font-size:12px;font-weight:800;padding:8px 16px;border-radius:9px}
.tip{font-size:10px;color:#7f8db0;margin-top:6px}
.links{display:flex;gap:24px;margin-top:20px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1);font-size:10px;color:#7f8db0}
.links i{font-style:normal;color:#e8ecf7}
</style>
<div class="w">
 <div class="top">
  <div class="l"><b>Nightly</b><p>每周一封，只推荐本周最值得读的设计与开发文章。</p></div>
  <div class="r"><h3>订阅我们的更新</h3><div class="box">you@example.com <b>订阅</b></div><div class="tip">✓ 已有 8,240 人订阅，随时可退订</div></div>
 </div>
 <div class="links"><span>© 2026 Nightly</span><i>产品</i><i>归档</i><i>关于</i><i>隐私</i></div>
</div>`,

  'footer-05': `
<style>
.w{height:100%;background:#101014;color:#ececf2;display:flex;flex-direction:column;justify-content:center;padding:0 44px}
.top{display:flex;justify-content:space-between;align-items:center}
.b{display:flex;align-items:center;gap:9px;font-weight:800;font-size:17px}
.b i{width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#22d3ee,#7c4dff);display:grid;place-items:center;font-style:normal;font-size:13px}
.badges{display:flex;gap:10px}
.bd{display:flex;align-items:center;gap:7px;background:#000;border:1px solid rgba(255,255,255,.25);border-radius:9px;padding:6px 12px;font-size:9.5px;line-height:1.25;color:#b8b8c8}
.bd b{display:block;color:#fff;font-size:12px}
.hr{height:1px;background:rgba(255,255,255,.1);margin:18px 0 12px}
.bot{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#8b8b9c}
.bot span a{color:#c9c9d6;text-decoration:none;margin:0 6px}
.sel{border:1px solid rgba(255,255,255,.2);border-radius:7px;padding:3px 9px;color:#c9c9d6}
</style>
<div class="w">
 <div class="top">
  <div class="b"><i>◆</i>Pulse</div>
  <div class="badges"><div class="bd">🍎<span>下载于<b>App Store</b></span></div><div class="bd">▶<span>获取自<b>Google Play</b></span></div></div>
 </div>
 <div class="hr"></div>
 <div class="bot"><span>© 2026 Pulse Labs</span><span><a>产品</a><a>支持</a><a>隐私</a><a>条款</a></span><span class="sel">简体中文 ▾</span></div>
</div>`
};