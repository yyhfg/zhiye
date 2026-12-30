// 预览页源码 D：苹果系列（apple-01 ~ apple-08）
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 苹果系列 apple ============ */
  'apple-01': `
<style>
.w{height:100%;background:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#1d1d1f;display:flex;flex-direction:column;align-items:center;text-align:center;padding:22px 40px 0;position:relative;overflow:hidden}
.nav{position:absolute;top:0;left:0;right:0;height:28px;display:flex;align-items:center;justify-content:center;gap:22px;font-size:9.5px;color:#1d1d1f;border-bottom:1px solid #f0f0f2;opacity:.85}
.nav b{font-weight:600}
.eyebrow{margin-top:26px;font-size:11px;color:#bf4800;font-weight:600;letter-spacing:.02em}
h1{margin:4px 0 2px;font-size:46px;font-weight:700;letter-spacing:-.035em;line-height:1.02}
h1 em{font-style:normal;background:linear-gradient(100deg,#3d3d42,#8e8e93 38%,#c7c7cc 52%,#6e6e73 66%,#3a3a3f);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{margin:4px 0 12px;font-size:12.5px;color:#6e6e73}
.cta{display:flex;gap:16px;align-items:center}
.pill{background:#0071e3;color:#fff;font-size:11.5px;font-weight:600;padding:7px 16px;border-radius:999px}
.link{color:#0071e3;font-size:11.5px}
.link:after{content:" ›"}
.phone{margin-top:14px;width:150px;height:170px;border-radius:26px;background:linear-gradient(160deg,#f5f5f7,#d9d9de 40%,#8e8e93 70%,#3a3a3c);box-shadow:0 18px 40px -16px rgba(0,0,0,.35),inset 0 0 0 4px #1d1d1f;position:relative}
.phone:before{content:"";position:absolute;left:6px;right:6px;top:6px;bottom:6px;border-radius:20px;background:radial-gradient(80px 70px at 30% 20%,#7cc4ff,transparent 70%),radial-gradient(70px 80px at 80% 80%,#ff9bd0,transparent 70%),#0b0b0f}
.island{position:absolute;left:50%;top:12px;transform:translateX(-50%);width:42px;height:12px;border-radius:99px;background:#000;z-index:2;display:block}
</style>
<div class="w">
 <div class="nav"><b>iPhone 17 Pro</b><span>概览</span><span>技术规格</span><span>对比</span><span>购买</span></div>
 <span class="eyebrow">全新 · 钛金属设计</span>
 <h1>iPhone <em>17 Pro</em></h1>
 <p class="sub">A19 Pro 芯片 · 30 小时续航 · 仅 186 克</p>
 <div class="cta"><span class="pill">立即购买</span><span class="link">了解更多</span></div>
 <div class="phone"><i class="island"></i></div>
</div>`,

  'apple-02': `
<style>
.w{height:100%;background:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#1d1d1f;display:flex;flex-direction:column;overflow:hidden}
.nav{height:30px;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font-size:9.5px;border-bottom:1px solid #f0f0f2;background:rgba(251,251,253,.9);flex:none}
.nav .l{font-weight:700;font-size:10.5px}
.nav ul{display:flex;gap:14px;list-style:none;margin:0;padding:0;align-items:center}
.nav .buy{background:#0071e3;color:#fff;padding:3px 9px;border-radius:99px;font-weight:600}
.hero{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.hero small{color:#bf4800;font-size:9.5px;font-weight:600}
.hero h1{margin:2px 0;font-size:30px;letter-spacing:-.03em;font-weight:700}
.hero p{margin:0 0 7px;font-size:10.5px;color:#6e6e73}
.hero .cta{display:flex;gap:12px;align-items:center;font-size:10px}
.hero .p{background:#0071e3;color:#fff;padding:5px 12px;border-radius:99px;font-weight:600}
.hero .lk{color:#0071e3}
.hero .lk:after{content:" ›"}
.buds{margin-top:8px;display:flex;align-items:center;justify-content:center;gap:8px;height:56px}
.buds i{display:block;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#e5e5ea 60%,#b8b8bf);box-shadow:0 6px 12px -4px rgba(0,0,0,.25);position:relative}
.buds i:after{content:"";position:absolute;left:10px;top:19px;width:6px;height:22px;border-radius:3px;background:linear-gradient(#fff,#d1d1d6)}
.feats{display:flex;gap:8px;padding:0 40px 10px;flex:none}
.f{flex:1;background:#f5f5f7;border-radius:14px;padding:9px 10px}
.f b{display:block;font-size:10px;margin-bottom:2px}
.f span{font-size:8.5px;color:#6e6e73;line-height:1.45}
.f i{font-style:normal;font-size:14px;display:block;margin-bottom:4px}
.foot{height:26px;background:#f5f5f7;display:flex;align-items:center;justify-content:space-between;padding:0 40px;font-size:8px;color:#6e6e73;flex:none}
</style>
<div class="w">
 <div class="nav"><span class="l">AirPods 4</span><ul><li>概览</li><li>技术规格</li><li>对比</li><li class="buy">购买</li></ul></div>
 <div class="hero">
  <small>全新</small>
  <h1>AirPods 4</h1>
  <p>声临其境，轻若无物。</p>
  <div class="cta"><span class="p">立即购买</span><span class="lk">了解更多</span></div>
  <div class="buds"><i></i><i></i></div>
 </div>
 <div class="feats">
  <div class="f"><i>🎧</i><b>主动降噪</b><span>两倍于前代的消噪能力</span></div>
  <div class="f"><i>🔋</i><b>30 小时续航</b><span>充电盒小巧，随身携带</span></div>
  <div class="f"><i>💧</i><b>IP54 防水</b><span>运动出汗也不怕</span></div>
 </div>
 <div class="foot"><span>选购 AirPods</span><span>© 2026 示例产品页</span></div>
</div>`,

  'apple-03': `
<style>
.w{height:100%;position:relative;background:#fff;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#1d1d1f;overflow:hidden}
.bg{position:absolute;inset:0;padding:66px 40px 0;filter:blur(1.5px);opacity:.5}
.bg h2{margin:0 0 6px;font-size:34px;letter-spacing:-.03em}
.bg p{margin:0;color:#6e6e73;font-size:12px}
.bg .big{margin-top:14px;height:130px;border-radius:18px;background:linear-gradient(120deg,#dbeafe,#fae8ff)}
.nav{position:relative;height:44px;display:flex;align-items:center;justify-content:space-between;padding:0 40px;background:rgba(251,251,253,.82);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,.08);font-size:11px;z-index:3}
.nav ul{display:flex;gap:20px;list-style:none;margin:0;padding:0}
.nav li{position:relative;padding:14px 0;cursor:pointer;transition:color .15s}
.nav li:hover{color:#0071e3}
.nav li.on{color:#0071e3;font-weight:600}
.nav li.on:after{content:"";position:absolute;left:0;right:0;bottom:8px;height:2px;background:#0071e3;border-radius:2px}
.panel{position:relative;z-index:2;background:rgba(251,251,253,.94);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid rgba(0,0,0,.08);box-shadow:0 24px 40px -18px rgba(0,0,0,.22);padding:18px 40px 22px;display:flex;gap:34px}
.col b{display:block;font-size:9.5px;color:#6e6e73;font-weight:500;margin-bottom:8px}
.col a{display:block;font-size:10.5px;color:#1d1d1f;text-decoration:none;margin-bottom:6px;font-weight:500;cursor:pointer}
.col a:hover{color:#0071e3}
.cap{position:absolute;left:40px;bottom:18px;font-size:10px;color:#6e6e73;font-family:Consolas,monospace}
.tag{position:absolute;right:40px;top:56px;font-size:9px;background:#0071e3;color:#fff;border-radius:99px;padding:3px 9px;z-index:4;font-weight:600}
</style>
<div class="w">
 <div class="bg"><h2>MacBook Pro</h2><p>为 Apple 智能精心打造。</p><div class="big"></div></div>
 <div class="nav"><b style="font-size:13px">◉</b><ul><li class="on">商店</li><li>Mac</li><li>iPad</li><li>iPhone</li><li>Watch</li></ul><span style="font-size:12px">🔍 🛍</span></div>
 <div class="panel">
  <div class="col"><b>选购</b><a>Mac</a><a>iPad</a><a>iPhone</a></div>
  <div class="col"><b>快速链接</b><a>查找门店</a><a>教育商店</a><a>以旧换新</a></div>
  <div class="col"><b>专属商店</b><a>官方商城</a><a>认证翻新</a><a>企业采购</a></div>
  <div class="col"><b>了解更多</b><a>最新活动</a><a>分期付款</a><a>配送信息</a></div>
 </div>
 <span class="tag">毛玻璃吸顶 · 全宽下拉</span>
 <span class="cap">backdrop-filter: saturate(180%) blur(20px)</span>
</div>`,

  'apple-04': `
<style>
.w{height:100%;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#1d1d1f;display:flex;flex-direction:column}
.light{flex:1;background:#fff;padding:20px 44px 8px}
.dark{height:150px;background:#000;color:#f5f5f7;padding:18px 44px;flex:none}
h3{margin:0 0 12px;font-size:10.5px;letter-spacing:.12em;color:#6e6e73;font-weight:600;font-family:Consolas,monospace}
.row{display:flex;align-items:center;gap:12px;margin-bottom:12px;flex-wrap:wrap}
.pill{font-size:12px;font-weight:600;padding:8px 18px;border-radius:999px;display:inline-flex;align-items:center;cursor:pointer;transition:background-color .16s ease,transform .16s ease,box-shadow .16s ease}
.pill.blue{background:#0071e3;color:#fff}
.pill.blue:hover{background:#0077ed}
.pill.blue:active{transform:scale(.96)}
.pill.blue.press{background:#0060c0;transform:scale(.96);box-shadow:inset 0 2px 4px rgba(0,0,0,.25)}
.pill.line{border:1px solid #0071e3;color:#0071e3;background:transparent}
.pill.line:hover{background:rgba(0,113,227,.08)}
.pill.dis{background:#e8e8ed;color:#a1a1a6;cursor:not-allowed;filter:none}
.link{color:#0071e3;font-size:12.5px;cursor:pointer}
.link:hover{text-decoration:underline;text-underline-offset:3px}
.link:after{content:" ›"}
.link.u{text-decoration:underline;text-underline-offset:3px}
.spin{width:11px;height:11px;border-radius:50%;border:2px solid rgba(255,255,255,.35);border-top-color:#fff;display:inline-block;margin-right:6px}
.sm{padding:5px 13px;font-size:11px}
.lg{padding:11px 26px;font-size:13.5px}
.dark h3{color:#86868b}
.dark .link{color:#2997ff}
.dark .pill.ghost{border:1px solid #86868b;color:#f5f5f7}
.tip{font-size:9.5px;color:#86868b;font-family:Consolas,monospace;margin-top:2px}
</style>
<div class="w">
 <div class="light">
  <h3>LIGHT · 白底</h3>
  <div class="row">
   <span class="pill blue">立即购买</span>
   <span class="pill blue sm">立即购买（小）</span>
   <span class="pill blue lg">立即购买（大）</span>
   <span class="pill blue press">按下 · scale .96</span>
  </div>
  <div class="row">
   <span class="pill line">了解更多</span>
   <span class="link">了解更多 ›</span>
   <span class="link u">了解更多 ›</span>
   <span class="pill dis">已售罄</span>
  </div>
  <div class="tip">#0071e3 · hover #0077ed · active #0060c0 · radius 999px</div>
 </div>
 <div class="dark">
  <h3>DARK · 黑底</h3>
  <div class="row">
   <span class="pill blue">立即购买</span>
   <span class="pill ghost">了解更多 ›</span>
   <span class="link">了解更多 ›</span>
   <span class="pill blue"><i class="spin"></i>处理中…</span>
  </div>
 </div>
</div>`,

  'apple-05': `
<style>
.w{height:100%;background:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#1d1d1f;padding:26px 0 0;overflow:hidden}
.head{display:flex;align-items:flex-end;justify-content:space-between;padding:0 40px 14px}
.head h2{margin:0;font-size:24px;letter-spacing:-.025em;font-weight:700}
.head p{margin:3px 0 0;font-size:11px;color:#6e6e73}
.arrows{display:flex;gap:8px}
.arrows i{width:28px;height:28px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.14);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px;color:#1d1d1f}
.arrows i.off{color:#c7c7cc}
.strip{display:flex;gap:12px;padding:0 40px}
.card{flex:none;width:156px;background:#fff;border-radius:18px;padding:14px 12px 12px;text-align:center;box-shadow:0 2px 10px -4px rgba(0,0,0,.12);transition:transform .2s ease,box-shadow .2s ease;cursor:pointer}
.card:hover{transform:translateY(-4px);box-shadow:0 14px 26px -12px rgba(0,0,0,.3)}
.pic{height:104px;border-radius:12px;margin-bottom:9px;display:flex;align-items:center;justify-content:center;font-size:42px}
.c1{background:linear-gradient(150deg,#e8e2ff,#c7b9ff)}
.c2{background:linear-gradient(150deg,#ffe2d6,#ffb39c)}
.c3{background:linear-gradient(150deg,#d8f3ea,#a5dfc8)}
.c4{background:linear-gradient(150deg,#e3ecff,#b3c9ff)}
.card b{display:block;font-size:12px;font-weight:600}
.card small{display:block;font-size:10px;color:#6e6e73;margin:3px 0 5px}
.card em{font-style:normal;font-size:10.5px;color:#1d1d1f;font-weight:600}
.hint{margin:14px 40px 0;font-family:Consolas,monospace;font-size:9.5px;color:#86868b}
</style>
<div class="w">
 <div class="head">
  <div><h2>选购新品 ›</h2><p>横向滑动 · scroll-snap 对齐 · 悬停上浮</p></div>
  <div class="arrows"><i class="off">‹</i><i>›</i></div>
 </div>
 <div class="strip">
  <div class="card"><div class="pic c1">🎧</div><b>AirPods Pro</b><small>主动降噪</small><em>¥1899 起</em></div>
  <div class="card"><div class="pic c2">⌚️</div><b>Watch S10</b><small>轻薄新色</small><em>¥2999 起</em></div>
  <div class="card"><div class="pic c3">📱</div><b>iPhone 17</b><small>6.3 英寸屏</small><em>¥5999 起</em></div>
  <div class="card"><div class="pic c4">💻</div><b>MacBook Air</b><small>M4 芯片</small><em>¥7999 起</em></div>
 </div>
 <div class="hint">scroll-snap-type: x mandatory · scrollBy(168, 0) · 卡片比容器宽一点暗示可滑</div>
</div>`,

  'apple-06': `
<style>
.w{height:100%;background:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#424245;display:flex;flex-direction:column;padding:18px 44px 14px;font-size:10px}
.crumb{font-size:9.5px;color:#6e6e73;padding-bottom:10px;border-bottom:1px solid #d2d2d7;margin-bottom:14px}
.crumb b{color:#1d1d1f;font-weight:500}
.cols{display:flex;gap:26px;flex:1}
.col{flex:1}
.col b{display:block;color:#1d1d1f;font-size:10.5px;font-weight:600;margin-bottom:8px}
.col a{display:block;color:#424245;text-decoration:none;margin-bottom:5px;font-size:9.5px}
.legal{margin-top:8px;padding-top:8px;border-top:1px solid #d2d2d7;font-size:8.5px;color:#6e6e73;line-height:1.7}
.legal a{color:#424245;text-decoration:none}
.legal span{margin:0 4px;color:#d2d2d7}
</style>
<div class="w">
 <div class="crumb">商店 › <b>选购 AirPods</b></div>
 <div class="cols">
  <div class="col"><b>选购</b><a>商店</a><a>Mac</a><a>iPad</a><a>iPhone</a><a>Watch</a></div>
  <div class="col"><b>服务</b><a>延保服务</a><a>以旧换新</a><a>预约维修</a><a>教育优惠</a><a>分期付款</a></div>
  <div class="col"><b>账户</b><a>管理账户</a><a>订单状态</a><a>购物车</a><a>收藏清单</a></div>
  <div class="col"><b>关于</b><a>公司介绍</a><a>加入我们</a><a>新闻中心</a><a>联系客服</a></div>
  <div class="col"><b>商务</b><a>企业采购</a><a>批量定制</a><a>开发者</a><a>合作洽谈</a></div>
 </div>
 <div class="legal">Copyright © 2026 示例公司 保留所有权利。<br><a>隐私政策</a><span>|</span><a>使用条款</a><span>|</span><a>销售政策</a><span>|</span><a>网站地图</a></div>
</div>`,

  'apple-07': `
<style>
.w{height:100%;background:#000;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI","Microsoft YaHei",sans-serif;color:#f5f5f7;display:flex;align-items:center;gap:24px;padding:0 34px;position:relative;overflow:hidden}
.stage{flex:none;width:246px;height:296px;border-radius:26px;position:relative;background:linear-gradient(155deg,#2b2b33,#57575f 40%,#9d9da6 65%,#3a3a40);box-shadow:0 30px 50px -20px rgba(0,0,0,.8),inset 0 1px 0 rgba(255,255,255,.35)}
.stage:before{content:"";position:absolute;inset:14px;border-radius:18px;background:radial-gradient(120px 90px at 30% 25%,rgba(120,190,255,.85),transparent 70%),radial-gradient(110px 110px at 80% 80%,rgba(255,150,220,.7),transparent 70%),#0b0b10}
.copy{flex:1}
.copy .line{font-size:33px;font-weight:700;letter-spacing:-.03em;margin:0 0 8px;color:rgba(245,245,247,.2);line-height:1.1}
.copy .line span{color:#f5f5f7}
.copy .line.dim span{color:rgba(245,245,247,.3)}
.num{display:flex;align-items:baseline;gap:6px;margin-top:18px}
.num b{font-size:52px;font-weight:700;letter-spacing:-.04em;background:linear-gradient(90deg,#f5f5f7,#a1a1a6);-webkit-background-clip:text;background-clip:text;color:transparent;line-height:1}
.num small{font-size:11px;color:#86868b}
.tag{position:absolute;left:34px;top:18px;font-size:9.5px;letter-spacing:.16em;color:#86868b;font-family:Consolas,monospace}
.bar{position:absolute;left:0;top:0;height:3px;width:64%;background:linear-gradient(90deg,#2997ff,#bf5af2)}
</style>
<div class="w">
 <div class="bar"></div>
 <span class="tag">SCROLL STORY · 滚动叙事</span>
 <div class="stage"></div>
 <div class="copy">
  <p class="line"><span>钛金属。</span></p>
  <p class="line dim"><span>轻，</span></p>
  <p class="line"><span>186 克。</span></p>
  <div class="num"><b>186</b><small>g · 随滚动 0 → 186</small></div>
 </div>
</div>`,

  'apple-08': `
<style>
.w{height:100%;background:#000;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","PingFang SC","Microsoft YaHei",sans-serif;color:#f5f5f7;display:flex;flex-direction:column;align-items:center;justify-content:center;position:relative;overflow:hidden}
.halo{position:absolute;width:360px;height:360px;border-radius:50%;background:radial-gradient(closest-side,rgba(120,140,255,.32),transparent 72%)}
.logo{width:76px;height:76px;border-radius:18px;border:1.5px solid rgba(245,245,247,.92);position:relative;display:flex;align-items:center;justify-content:center;margin-bottom:24px;box-shadow:0 0 40px rgba(120,140,255,.35)}
.logo:before{content:"";width:24px;height:24px;border:1.5px solid #f5f5f7;border-radius:50% 50% 50% 0;transform:rotate(-45deg);opacity:.92}
h1{margin:0;font-size:26px;font-weight:600;letter-spacing:.08em;position:relative}
h1 span{opacity:.38}
h1 b{font-weight:600}
.subline{margin-top:12px;font-size:11px;color:#86868b;letter-spacing:.22em}
.rule{margin-top:14px;width:280px;height:1px;background:linear-gradient(90deg,transparent,#f5f5f7 30%,#f5f5f7 70%,transparent)}
.skip{position:absolute;right:26px;bottom:20px;font-size:10px;color:#86868b;font-family:Consolas,monospace}
.date{position:absolute;left:26px;bottom:20px;font-size:10px;color:#86868b;font-family:Consolas,monospace}
</style>
<div class="w">
 <div class="halo"></div>
 <div class="logo"></div>
 <h1><span>2027</span> 春季发布会</h1>
 <div class="rule"></div>
 <div class="subline">3 月 10 日 · 上午 10 点</div>
 <span class="date">00:01.4 / 00:03.5</span>
 <span class="skip">点击跳过 ›</span>
</div>`
};