// 预览页源码 E：电商页面（ecom-01 ~ ecom-05）+ 个人简历（resume-01 ~ resume-05）
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 电商页面 ecom ============ */
  'ecom-01': `
<style>
.w{height:100%;background:#f5f5f7;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#1f1f24;overflow:hidden;display:flex;flex-direction:column}
.top{height:42px;background:#fff;display:flex;align-items:center;gap:10px;padding:0 18px;border-bottom:1px solid #eee;flex:none}
.logo{font-weight:800;font-size:14px;color:#ff4d4f}
.search{flex:1;height:26px;border-radius:99px;background:#f3f4f6;display:flex;align-items:center;padding:0 12px;font-size:10px;color:#9aa0a6}
.search b{color:#ff4d4f;margin-left:auto;font-weight:600;background:#ffe9e9;border-radius:99px;padding:2px 9px;font-size:9px}
.cart{position:relative;font-size:15px}
.cart:after{content:"3";position:absolute;right:-7px;top:-5px;background:#ff4d4f;color:#fff;font-size:8px;border-radius:99px;padding:0 4px;font-weight:700}
.cats{display:flex;justify-content:space-around;background:#fff;padding:9px 14px 7px;flex:none}
.cat{text-align:center;font-size:8.5px;color:#555}
.cat i{display:flex;width:30px;height:30px;border-radius:50%;align-items:center;justify-content:center;font-style:normal;font-size:15px;margin:0 auto 3px}
.cat:nth-child(1) i{background:#fff0e6}.cat:nth-child(2) i{background:#e8f1ff}.cat:nth-child(3) i{background:#e9fbf0}.cat:nth-child(4) i{background:#fdeaf3}.cat:nth-child(5) i{background:#f3edff}.cat:nth-child(6) i{background:#fff8db}
.banner{margin:8px 14px 0;height:86px;border-radius:12px;background:linear-gradient(115deg,#ff5a5f,#ff9a3d 60%,#ffd25a);position:relative;color:#fff;padding:14px 16px;overflow:hidden;flex:none}
.banner b{display:block;font-size:19px;letter-spacing:.02em}
.banner small{font-size:9.5px;opacity:.95}
.banner .price{position:absolute;right:18px;top:14px;background:#fff;color:#ff4d4f;font-weight:800;font-size:17px;border-radius:10px;padding:6px 10px;transform:rotate(6deg);box-shadow:0 6px 14px rgba(0,0,0,.18)}
.dots{position:absolute;left:16px;bottom:8px;display:flex;gap:4px}
.dots i{width:4px;height:4px;border-radius:99px;background:rgba(255,255,255,.55)}
.dots i.on{width:12px;background:#fff}
.flash{display:flex;align-items:center;gap:10px;margin:8px 14px 0;background:#fff;border-radius:12px;padding:7px 10px;flex:none}
.flash .t{font-size:11px;font-weight:700;color:#ff4d4f}
.flash .cd{display:flex;gap:3px;font-size:9px;font-weight:700}
.flash .cd b{background:#1f1f24;color:#fff;border-radius:4px;padding:1px 4px}
.p-items{display:flex;gap:8px;margin-left:auto}
.p-item{background:#f7f7fa;border-radius:10px;padding:4px 7px;display:flex;align-items:center;gap:5px;font-size:9px}
.p-item i{font-style:normal;font-size:15px}
.p-item em{font-style:normal;color:#ff4d4f;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:8px 14px 0}
.g{background:#fff;border-radius:10px;overflow:hidden}
.g .img{height:74px;display:flex;align-items:center;justify-content:center;font-size:32px;background:linear-gradient(150deg,#eef2ff,#dbe4ff)}
.g:nth-child(2) .img{background:linear-gradient(150deg,#fff1e6,#ffe0c2)}
.g:nth-child(3) .img{background:linear-gradient(150deg,#e9fbf0,#c8f1d9)}
.g:nth-child(4) .img{background:linear-gradient(150deg,#fdeaf3,#f9cfe3)}
.g .b{padding:5px 7px 7px}
.g .tt{font-size:8.5px;line-height:1.35;height:23px;overflow:hidden;color:#333}
.g .pr{display:flex;align-items:baseline;gap:3px;margin-top:2px}
.g .pr b{color:#ff4d4f;font-size:12px;font-weight:800}
.g .pr b i{font-size:8px;font-style:normal}
.g .pr s{color:#b0b0b6;font-size:8px}
.g .sl{font-size:7.5px;color:#9aa0a6;margin-top:1px}
</style>
<div class="w">
 <div class="top"><span class="logo">惠选</span><span class="search">🔍 搜索商品 / 品牌 / 型号<b>搜索</b></span><span class="cart">🛒</span></div>
 <div class="cats">
  <div class="cat"><i>📱</i>数码</div><div class="cat"><i>🎧</i>耳机</div><div class="cat"><i>👗</i>女装</div><div class="cat"><i>💄</i>美妆</div><div class="cat"><i>🏠</i>家居</div><div class="cat"><i>🍎</i>生鲜</div>
 </div>
 <div class="banner">
  <b>双旦狂欢 · 全场 5 折起</b><small>满 300 减 50 · 12 月 31 日 23:59 截止</small>
  <span class="price">¥50 券</span>
  <div class="dots"><i class="on"></i><i></i><i></i></div>
 </div>
 <div class="flash"><span class="t">⚡ 限时秒杀</span><span class="cd"><b>02</b>:<b>14</b>:<b>36</b></span>
  <div class="p-items">
   <span class="p-item"><i>🎧</i>耳机 <em>¥59</em></span>
   <span class="p-item"><i>⌚️</i>手表 <em>¥99</em></span>
   <span class="p-item"><i>🧴</i>面霜 <em>¥39</em></span>
  </div>
 </div>
 <div class="grid">
  <div class="g"><div class="img">🎧</div><div class="b"><div class="tt">无线蓝牙降噪耳机 长续航</div><div class="pr"><b><i>¥</i>129</b><s>¥299</s></div><div class="sl">已售 1.2 万件</div></div></div>
  <div class="g"><div class="img">⌚️</div><div class="b"><div class="tt">智能运动手表 心率监测</div><div class="pr"><b><i>¥</i>199</b><s>¥399</s></div><div class="sl">已售 8600 件</div></div></div>
  <div class="g"><div class="img">🧦</div><div class="b"><div class="tt">加绒保暖袜 5 双装</div><div class="pr"><b><i>¥</i>29.9</b><s>¥59</s></div><div class="sl">已售 3.1 万件</div></div></div>
  <div class="g"><div class="img">🕯️</div><div class="b"><div class="tt">圣诞香薰蜡烛礼盒</div><div class="pr"><b><i>¥</i>49</b><s>¥99</s></div><div class="sl">已售 5200 件</div></div></div>
 </div>
</div>`,

  'ecom-02': `
<style>
.w{height:100%;background:#fff;font-family:"Microsoft YaHei",sans-serif;color:#1c1c1e;display:flex;flex-direction:column;overflow:hidden}
.bar{height:34px;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:11px;border-bottom:1px solid #f0f0f0;background:#fbfbfd;flex:none}
.bar .sp{flex:1}
.body{flex:1;display:flex;gap:16px;padding:12px 16px 0;min-height:0}
.left{width:246px;flex:none}
.main{height:212px;border-radius:14px;background:radial-gradient(140px 120px at 50% 40%,#fff,#e8e8ee);display:flex;align-items:center;justify-content:center;position:relative;border:1px solid #eee}
.cube{width:100px;height:100px;border-radius:26px;background:linear-gradient(150deg,#ffffff,#c9ccd6 55%,#7c8190);box-shadow:0 16px 30px -12px rgba(0,0,0,.35),inset 0 2px 2px #fff;position:relative}
.cube:before,.cube:after{content:"";position:absolute;border-radius:50%;background:#2c2f36;left:22px;top:40px;width:20px;height:10px}
.cube:after{left:auto;right:22px}
.cube i{position:absolute;left:50%;transform:translateX(-50%);top:12px;width:26px;height:5px;border-radius:99px;background:#d7d7de}
.thumbs{display:flex;gap:8px;margin-top:8px}
.thumbs i{flex:1;height:36px;border-radius:8px;background:#f2f2f5;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:15px;border:1px solid #eee}
.thumbs i.on{border:2px solid #ff4d4f}
.right{flex:1;min-width:0}
.price{display:flex;align-items:baseline;gap:6px}
.price b{color:#ff2d2d;font-size:26px;font-weight:800}
.price b i{font-style:normal;font-size:13px}
.price s{color:#a1a1a6;font-size:10px}
.price .off{background:#ff2d2d;color:#fff;font-size:9px;font-weight:700;border-radius:4px;padding:2px 5px}
.price .sold{margin-left:auto;font-size:9.5px;color:#8e8e93}
h2{margin:6px 0 6px;font-size:13.5px;font-weight:700;line-height:1.4}
.tags{display:flex;gap:5px;margin-bottom:8px}
.tags span{font-size:8.5px;color:#ff4d4f;background:#fff1f0;border:1px solid #ffd6d3;border-radius:4px;padding:1px 5px}
.lab{font-size:9.5px;color:#8e8e93;margin:6px 0 4px}
.specs{display:flex;gap:6px;flex-wrap:wrap}
.specs span{font-size:10px;padding:4px 10px;border-radius:99px;border:1px solid #e2e2e7;color:#333}
.specs span.on{border-color:#ff4d4f;color:#ff2d2d;background:#fff5f5;font-weight:600}
.footbar{height:46px;border-top:1px solid #eee;display:flex;align-items:center;gap:10px;padding:0 14px;background:#fff;flex:none}
.footbar .ci{font-size:16px;position:relative}
.footbar .ci:after{content:"1";position:absolute;right:-6px;top:-4px;background:#ff4d4f;color:#fff;font-size:8px;border-radius:99px;padding:0 4px}
.qty{display:flex;align-items:center;border:1px solid #e2e2e7;border-radius:8px;overflow:hidden;font-size:11px}
.qty b{padding:4px 9px;background:#f7f7fa;font-weight:500}
.qty span{padding:0 10px}
.add{flex:1;text-align:center;font-size:11.5px;font-weight:700;padding:8px 0;border-radius:99px;background:#fff1e8;color:#ff5a00;border:1px solid #ffb98a}
.buy{flex:1;text-align:center;font-size:11.5px;font-weight:700;padding:8px 0;border-radius:99px;color:#fff;background:linear-gradient(90deg,#ff7a00,#ff2d2d)}
</style>
<div class="w">
 <div class="bar"><span>‹</span><span style="flex:1;text-align:center;font-weight:600">商品详情</span><span>⇪</span><span>🛒</span></div>
 <div class="body">
  <div class="left">
   <div class="main"><div class="cube"><i></i></div></div>
   <div class="thumbs"><i class="on">🎧</i><i>🧊</i><i>📦</i><i>🎁</i></div>
  </div>
  <div class="right">
   <div class="price"><b><i>¥</i>399</b><s>¥599</s><span class="off">立省 ¥200</span><span class="sold">已售 2.3 万</span></div>
   <h2>SoundCore 无线降噪耳机 · 48 小时长续航 · 蓝牙 5.4</h2>
   <div class="tags"><span>包邮</span><span>7 天无理由</span><span>正品险</span><span>次日达</span></div>
   <div class="lab">颜色</div>
   <div class="specs"><span class="on">云雾白</span><span>曜石黑</span><span>雾霾蓝</span></div>
   <div class="lab">版本</div>
   <div class="specs"><span class="on">标准版</span><span>降噪旗舰版</span></div>
  </div>
 </div>
 <div class="footbar"><span class="ci">🛒</span><div class="qty"><b>−</b><span>1</span><b>+</b></div><span class="add">加入购物车</span><span class="buy">立即购买</span></div>
</div>`,

  'ecom-03': `
<style>
.w{height:100%;background:#fff7e8;font-family:"Microsoft YaHei",sans-serif;overflow:hidden}
.hero{background:linear-gradient(120deg,#c8102e,#ff3b1f 55%,#ff8a00);color:#fff;padding:14px 20px 12px;position:relative;overflow:hidden}
.hero:before{content:"";position:absolute;right:-30px;top:-40px;width:160px;height:160px;border-radius:50%;background:rgba(255,255,255,.12)}
.hero:after{content:"";position:absolute;right:40px;top:20px;width:80px;height:80px;border-radius:50%;background:rgba(255,255,255,.08)}
.hero h1{margin:0;font-size:21px;font-weight:800;letter-spacing:.02em}
.hero p{margin:2px 0 8px;font-size:10px;opacity:.92}
.cd{display:flex;gap:4px;align-items:center;font-size:9px}
.cd b{background:#1c1c1e;color:#fff;border-radius:5px;padding:2px 6px;font-size:13px;font-family:Consolas,monospace}
.cd i{font-style:normal;font-size:9px;opacity:.9}
.tabs{display:flex;gap:18px;padding:9px 20px 6px;font-size:10.5px;color:#8a6b43}
.tabs b{color:#c8102e;font-weight:700;position:relative}
.tabs b:after{content:"";position:absolute;left:50%;transform:translateX(-50%);bottom:-5px;width:18px;height:2.5px;border-radius:2px;background:#c8102e}
.list{padding:6px 14px 0;display:flex;flex-direction:column;gap:8px}
.row{display:flex;background:#fff;border-radius:12px;padding:8px;gap:10px;align-items:center;box-shadow:0 2px 6px rgba(200,16,46,.06)}
.pic{width:66px;height:66px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:30px;flex:none}
.a{background:linear-gradient(150deg,#ffe9d6,#ffc69e)}
.b{background:linear-gradient(150deg,#e6f0ff,#b9d2ff)}
.c{background:linear-gradient(150deg,#eaf7e6,#c2e9b6)}
.info{flex:1;min-width:0}
.info h3{margin:0 0 3px;font-size:11px;font-weight:600;color:#222;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.info .p{display:flex;align-items:baseline;gap:5px}
.info .p b{color:#ff1f1f;font-size:17px;font-weight:800}
.info .p b i{font-size:10px;font-style:normal}
.info .p s{color:#b2b2b7;font-size:9px}
.info .bar{height:7px;border-radius:99px;background:#ffe1dc;margin-top:5px;position:relative;overflow:hidden}
.info .bar i{position:absolute;left:0;top:0;bottom:0;width:82%;border-radius:99px;background:linear-gradient(90deg,#ff8a00,#ff1f1f)}
.info .sold{font-size:8px;color:#b25000;margin-top:3px}
.go{flex:none;background:linear-gradient(90deg,#ff7a00,#ff1f1f);color:#fff;font-size:10.5px;font-weight:700;border-radius:99px;padding:7px 12px}
.go.off{background:#e5e5ea;color:#a1a1a6}
</style>
<div class="w">
 <div class="hero">
  <h1>双旦狂欢 · 限时秒杀</h1>
  <p>距离本场结束还有</p>
  <div class="cd"><b>02</b><i>时</i><b>14</b><i>分</i><b>36</b><i>秒</i></div>
 </div>
 <div class="tabs"><b>正在疯抢</b><span>即将开抢</span><span>已结束</span></div>
 <div class="list">
  <div class="row"><div class="pic a">🎧</div><div class="info"><h3>无线蓝牙降噪耳机 · 长续航版</h3><div class="p"><b><i>¥</i>59</b><s>¥199</s></div><div class="bar"><i></i></div><div class="sold">已抢 82% · 仅剩 18 件</div></div><span class="go">马上抢</span></div>
  <div class="row"><div class="pic b">⌚️</div><div class="info"><h3>智能运动手表 · 心率血氧监测</h3><div class="p"><b><i>¥</i>99</b><s>¥399</s></div><div class="bar"><i style="width:95%"></i></div><div class="sold">已抢 95% · 仅剩 4 件</div></div><span class="go">马上抢</span></div>
  <div class="row"><div class="pic c">🧴</div><div class="info"><h3>烟酰胺身体乳 200ml · 双瓶装</h3><div class="p"><b><i>¥</i>39</b><s>¥129</s></div><div class="bar"><i style="width:64%"></i></div><div class="sold">已抢 64% · 仅剩 72 件</div></div><span class="go off">已抢光</span></div>
 </div>
</div>`,

  'ecom-04': `
<style>
.w{height:100%;background:#f6f6f8;font-family:"Microsoft YaHei",sans-serif;display:flex;flex-direction:column;color:#1c1c1e;overflow:hidden}
.hd{display:flex;justify-content:space-between;align-items:center;padding:12px 18px 8px;font-size:15px;font-weight:700;flex:none}
.hd span{font-size:10.5px;color:#8e8e93;font-weight:400}
.rows{padding:0 12px;display:flex;flex-direction:column;gap:8px}
.row{display:flex;align-items:center;gap:9px;background:#fff;border-radius:12px;padding:9px 10px}
.chk{width:17px;height:17px;border-radius:50%;border:1.5px solid #d1d1d6;flex:none;display:flex;align-items:center;justify-content:center;font-size:10px;color:#fff}
.chk.on{background:#007aff;border-color:#007aff}
.pic{width:52px;height:52px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:25px;flex:none}
.a{background:linear-gradient(150deg,#ffe8f0,#ffc3d8)}
.b{background:linear-gradient(150deg,#e2f4ff,#aedbff)}
.c{background:linear-gradient(150deg,#eaf7e6,#c2e9b6)}
.info{flex:1;min-width:0}
.info b{display:block;font-size:10.5px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.info small{font-size:8.5px;color:#8e8e93;display:block;margin-bottom:4px}
.info .pr{color:#ff2d2d;font-weight:800;font-size:12px}
.stepper{display:flex;align-items:center;border:1px solid #e5e5ea;border-radius:7px;font-size:11px;flex:none;overflow:hidden}
.stepper i{font-style:normal;width:20px;text-align:center;background:#f7f7fa;line-height:20px;color:#333}
.stepper i.dis{color:#c7c7cc}
.stepper span{width:22px;text-align:center;font-weight:600}
.coupon{margin:8px 12px 0;background:#fff;border-radius:12px;padding:9px 12px;display:flex;justify-content:space-between;font-size:10.5px}
.coupon b{color:#ff2d2d;font-weight:600}
.pay{background:#fff;border-top:1px solid #eee;padding:9px 14px;display:flex;align-items:center;gap:9px;margin-top:auto}
.pay .all{display:flex;align-items:center;gap:5px;font-size:10.5px}
.pay .total{margin-left:auto;text-align:right;line-height:1.25}
.pay .total small{display:block;font-size:8.5px;color:#8e8e93}
.pay .total b{color:#ff2d2d;font-size:16px;font-weight:800}
.pay .total b i{font-size:10px;font-style:normal}
.pay .btn{background:linear-gradient(90deg,#ff7a00,#ff2d2d);color:#fff;font-size:11.5px;font-weight:700;border-radius:99px;padding:8px 18px}
</style>
<div class="w">
 <div class="hd">购物车（3）<span>管理</span></div>
 <div class="rows">
  <div class="row"><span class="chk on">✓</span><div class="pic a">🎧</div><div class="info"><b>无线蓝牙降噪耳机</b><small>云雾白 · 标准版</small><span class="pr">¥129</span></div><div class="stepper"><i class="dis">−</i><span>1</span><i>+</i></div></div>
  <div class="row"><span class="chk on">✓</span><div class="pic b">⌚️</div><div class="info"><b>智能运动手表 S10</b><small>曜石黑 · 46mm</small><span class="pr">¥199</span></div><div class="stepper"><i>−</i><span>2</span><i>+</i></div></div>
  <div class="row"><span class="chk"></span><div class="pic c">🧦</div><div class="info"><b>加绒保暖袜 5 双装</b><small>混色 · 均码</small><span class="pr">¥29.9</span></div><div class="stepper"><i class="dis">−</i><span>1</span><i>+</i></div></div>
 </div>
 <div class="coupon"><span>🎟 优惠券：满 300 减 30</span><b>去使用 ›</b></div>
 <div class="pay">
  <span class="all"><span class="chk on" style="width:15px;height:15px;font-size:9px">✓</span>全选</span>
  <div class="total"><small>合计（已选 2 件）</small><b><i>¥</i>328</b></div>
  <span class="btn">去结算（2）</span>
 </div>
</div>`,

  'ecom-05': `
<style>
.w{height:100%;background:#fff;font-family:"Microsoft YaHei",sans-serif;display:flex;flex-direction:column;align-items:center;color:#1c1c1e;padding:26px 30px 0;overflow:hidden;position:relative}
.halo{position:absolute;top:12px;width:130px;height:130px;border-radius:50%;background:radial-gradient(closest-side,rgba(52,199,89,.22),transparent)}
.ok{width:58px;height:58px;border-radius:50%;background:#34c759;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px -8px rgba(52,199,89,.7);position:relative;margin-top:2px}
.ok:after{content:"";width:22px;height:12px;border-left:4px solid #fff;border-bottom:4px solid #fff;transform:rotate(-45deg) translate(2px,-2px);border-radius:1px}
h1{margin:10px 0 2px;font-size:19px;font-weight:800}
.sub{font-size:9.5px;color:#8e8e93}
.card{margin-top:12px;width:100%;max-width:420px;background:#f7f7fa;border-radius:14px;padding:10px 12px;display:flex;align-items:center;gap:10px}
.card .pic{width:44px;height:44px;border-radius:10px;background:linear-gradient(150deg,#e3e9ff,#b7c6ff);display:flex;align-items:center;justify-content:center;font-size:22px}
.card .i{flex:1;font-size:10px}
.card .i b{display:block;font-size:10.5px;margin-bottom:2px}
.card .i small{color:#8e8e93;font-size:8.5px}
.card .pr{text-align:right;font-size:9px;color:#8e8e93}
.card .pr b{display:block;color:#1c1c1e;font-size:13px}
.btns{display:flex;gap:10px;margin-top:12px}
.btns span{font-size:11px;font-weight:600;border-radius:99px;padding:8px 22px}
.ghost{border:1px solid #1c1c1e;color:#1c1c1e}
.blue{background:#0071e3;color:#fff}
.rec{margin-top:14px;width:100%;max-width:420px}
.rec b{font-size:10px;color:#8e8e93;font-weight:500;display:block;margin-bottom:6px}
.rec .l{display:flex;gap:8px}
.rec .l div{flex:1;background:#f7f7fa;border-radius:10px;height:52px;display:flex;align-items:center;justify-content:center;font-size:22px}
</style>
<div class="w">
 <div class="halo"></div>
 <div class="ok"></div>
 <h1>支付成功</h1>
 <div class="sub">订单号 202612301428 · 预计 12 月 31 日送达</div>
 <div class="card"><div class="pic">🎧</div><div class="i"><b>无线蓝牙降噪耳机 等 2 件</b><small>共 2 件商品 · 含运费 ¥0</small></div><div class="pr">实付<b>¥328</b></div></div>
 <div class="btns"><span class="ghost">查看订单</span><span class="blue">继续逛逛</span></div>
 <div class="rec"><b>猜你喜欢</b><div class="l"><div>⌚️</div><div>🧦</div><div>🕯️</div><div>🧴</div></div></div>
</div>`,

  /* ============ 个人简历 resume ============ */
  'resume-01': `
<style>
.w{height:100%;background:#eef1f6;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#1f2937;display:flex;align-items:center;justify-content:center;padding:12px 0;overflow:hidden}
.paper{width:566px;height:376px;background:#fff;border-radius:8px;box-shadow:0 10px 30px -12px rgba(15,23,42,.3);padding:16px 22px;display:flex;flex-direction:column;position:relative}
.top{display:flex;align-items:center;gap:12px;padding-bottom:9px;border-bottom:1px solid #eef0f4}
.ava{width:44px;height:44px;border-radius:50%;background:linear-gradient(140deg,#2563eb,#60a5fa);color:#fff;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center;flex:none}
.top h1{margin:0;font-size:19px;letter-spacing:.01em}
.top p{margin:2px 0 0;font-size:9px;color:#6b7280}
.top .ct{margin-left:auto;display:flex;gap:8px;font-size:8px;color:#6b7280;flex-wrap:wrap;max-width:200px;justify-content:flex-end;line-height:1.5}
.print{position:absolute;right:22px;top:16px;background:#2563eb;color:#fff;font-size:9px;font-weight:600;border-radius:99px;padding:4px 10px}
.cols{display:flex;gap:18px;flex:1;padding-top:9px;min-height:0}
.left{width:150px;flex:none}
.sec{font-size:7.5px;letter-spacing:.14em;color:#2563eb;font-weight:700;margin:0 0 5px;font-family:Consolas,monospace}
.skill{margin-bottom:6px}
.skill span{display:flex;justify-content:space-between;font-size:8.5px;color:#374151;margin-bottom:2px}
.skill span i{font-style:normal;color:#9ca3af}
.skill .b{height:4px;border-radius:99px;background:#e5e7eb;overflow:hidden}
.skill .b i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#2563eb,#60a5fa)}
.right{flex:1;min-width:0}
.tl{position:relative;padding-left:12px;margin-bottom:7px}
.tl:before{content:"";position:absolute;left:2px;top:4px;bottom:-7px;width:1.5px;background:#dbeafe}
.tl:last-child:before{display:none}
.tl:after{content:"";position:absolute;left:-1px;top:4px;width:7px;height:7px;border-radius:50%;background:#2563eb;box-shadow:0 0 0 2px #dbeafe}
.tl b{font-size:9.5px;display:block}
.tl small{font-size:8px;color:#6b7280;display:block;margin:1px 0 2px}
.tl p{margin:0;font-size:8.3px;color:#4b5563;line-height:1.55}
</style>
<div class="w">
 <div class="paper">
  <span class="print">打印 / 存为 PDF</span>
  <div class="top">
   <div class="ava">林</div>
   <div><h1>林晓雯</h1><p>产品经理 · 5 年 B 端经验 · 深圳</p></div>
   <div class="ct"><span>✉ lin@example.com</span><span>📱 138-0000-0000</span><span>⌘ github.com/linxw</span></div>
  </div>
  <div class="cols">
   <div class="left">
    <p class="sec">SKILLS</p>
    <div class="skill"><span>需求分析<i>92</i></span><div class="b"><i style="width:92%"></i></div></div>
    <div class="skill"><span>数据分析<i>85</i></span><div class="b"><i style="width:85%"></i></div></div>
    <div class="skill"><span>Axure / Figma<i>80</i></span><div class="b"><i style="width:80%"></i></div></div>
    <div class="skill"><span>项目管理<i>75</i></span><div class="b"><i style="width:75%"></i></div></div>
    <p class="sec" style="margin-top:10px">LANGUAGES</p>
    <div class="skill"><span>英语 CET-6<i>80</i></span><div class="b"><i style="width:80%"></i></div></div>
   </div>
   <div class="right">
    <p class="sec">EXPERIENCE</p>
    <div class="tl"><b>星河科技 · 高级产品经理</b><small>2023.03 – 至今</small><p>负责 SaaS 后台 0→1 搭建，月活提升 42%，续费率提升 18%。</p></div>
    <div class="tl"><b>云帆网络 · 产品经理</b><small>2021.07 – 2023.02</small><p>主导订单中台改版，履约耗时下降 35%，服务 200+ 商户。</p></div>
    <div class="tl"><b>青禾大学 · 信息管理学士</b><small>2017.09 – 2021.06</small><p>校一等奖学金 · 全国大学生产品设计大赛二等奖</p></div>
   </div>
  </div>
 </div>
</div>`,

  'resume-02': `
<style>
.w{height:100%;background:#0d1117;font-family:ui-monospace,Consolas,"Cascadia Mono","Microsoft YaHei",monospace;color:#c9d1d9;display:flex;flex-direction:column;overflow:hidden}
.bar{height:30px;background:#161b22;display:flex;align-items:center;gap:6px;padding:0 12px;border-bottom:1px solid #21262d;font-size:9.5px;color:#8b949e;flex:none}
.dot{width:9px;height:9px;border-radius:50%;display:inline-block}
.r{background:#ff5f56}.y{background:#ffbd2e}.g{background:#27c93f}
.bar .tt{margin-left:8px}
.term{padding:14px 18px;font-size:12px;line-height:1.75;flex:1}
.cmd{color:#58a6ff}.cmd:before{content:"$ "}
.green{color:#39d353}.dim{color:#8b949e}.yel{color:#e3b341}.pink{color:#ff7b72}
.bar2{display:inline-block;width:8px;height:13px;background:#39d353;vertical-align:-2px;margin-left:2px}
.line{white-space:pre}
</style>
<div class="w">
 <div class="bar"><i class="dot r"></i><i class="dot y"></i><i class="dot g"></i><span class="tt">zhangsan@resume: ~/portfolio</span></div>
 <div class="term">
  <div class="line"><span class="cmd">whoami</span></div>
  <div class="line green">张三 · 全栈开发工程师 · 深圳</div>
  <div class="line"><span class="cmd">cat skills.txt</span></div>
  <div class="line"><span class="yel">TypeScript</span> <span class="dim">[</span><span class="green">█████████░</span><span class="dim">]</span> 90%</div>
  <div class="line"><span class="yel">React</span> <span class="dim">[</span><span class="green">████████░░</span><span class="dim">]</span> 85%</div>
  <div class="line"><span class="yel">Node.js</span> <span class="dim">[</span><span class="green">███████░░░</span><span class="dim">]</span> 75%</div>
  <div class="line"><span class="cmd">ls projects/</span></div>
  <div class="line"><span class="pink">▸</span> shop-web   <span class="pink">▸</span> resume-cli   <span class="pink">▸</span> canvas-tree</div>
  <div class="line"><span class="cmd">contact</span> <span class="dim">→</span> <span class="green">hi@zhangsan.dev</span> · github.com/zhangsan<i class="bar2"></i></div>
 </div>
</div>`,

  'resume-03': `
<style>
.w{height:100%;background:#f4f1ec;font-family:"Segoe UI","Microsoft YaHei",sans-serif;color:#111;overflow:hidden;position:relative;padding:16px 26px 0}
.top{display:flex;justify-content:space-between;align-items:flex-start}
.top small{font-size:9.5px;color:#444;line-height:1.6;text-align:right}
h1{margin:0 0 10px;font-size:58px;line-height:.95;font-weight:800;letter-spacing:-.045em}
h1 em{font-style:normal;color:#ff5a1f}
.grid{display:grid;grid-template-columns:1.1fr .9fr 1fr;grid-auto-rows:96px;gap:10px}
.card{border-radius:14px;position:relative;overflow:hidden;padding:10px;color:#fff;display:flex;align-items:flex-end;font-size:11px;font-weight:700}
.card small{position:absolute;top:9px;left:10px;font-weight:500;font-size:8.5px;opacity:.85}
.card:nth-child(1){background:linear-gradient(140deg,#5b4bff,#b18cff);grid-row:span 2}
.card:nth-child(2){background:linear-gradient(140deg,#ff7a59,#ffc36b)}
.card:nth-child(3){background:linear-gradient(140deg,#0f9d76,#7be2b6)}
.card:nth-child(4){background:linear-gradient(140deg,#ff4d8d,#ffa1c4);grid-column:span 2}
.card .arrow{position:absolute;right:10px;bottom:8px;font-size:14px}
</style>
<div class="w">
 <div class="top">
  <h1>林<em>言</em><br>作品集</h1>
  <small>品牌设计师 · 5 年经验<br>hi@linyan.design</small>
 </div>
 <div class="grid">
  <div class="card"><small>品牌 / 2026</small>山野茶室 VI 全案<span class="arrow">↗</span></div>
  <div class="card"><small>包装 / 2025</small>拾光咖啡礼盒<span class="arrow">↗</span></div>
  <div class="card"><small>海报 / 2025</small>城市音乐节<span class="arrow">↗</span></div>
  <div class="card"><small>网页 / 2026</small>独立书店线上店 · 视觉与前端<span class="arrow">↗</span></div>
 </div>
</div>`,

  'resume-04': `
<style>
.w{height:100%;background:#fbf7f2;font-family:"Microsoft YaHei",sans-serif;color:#2b1d12;display:flex;overflow:hidden}
.side{width:166px;background:#fff;border-right:1px solid #f0e6da;padding:24px 16px;flex:none}
.ava{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#ff6b35,#ffb37a);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:17px;margin-bottom:8px}
.side b{font-size:13px;display:block}
.side small{font-size:9px;color:#9a8775;display:block;margin:2px 0 12px}
.side .btn{display:block;text-align:center;font-size:9.5px;font-weight:600;border-radius:99px;padding:6px 0;margin-bottom:6px}
.side .b1{background:#ff6b35;color:#fff}
.side .b2{border:1px solid #ff6b35;color:#ff6b35}
.main{flex:1;position:relative;padding:16px 16px 0;overflow:hidden}
.tl{position:absolute;left:50%;top:16px;bottom:-20px;width:2px;background:#f1dfcc}
.tl i{position:absolute;left:0;top:0;width:100%;height:70%;background:#ff6b35;border-radius:2px}
.item{position:relative;background:#fff;border-radius:12px;padding:8px 11px;margin-bottom:9px;box-shadow:0 4px 12px -6px rgba(120,70,20,.25);width:44%}
.item:nth-child(even){margin-right:auto;text-align:right}
.item:nth-child(odd){margin-left:auto}
.item:before{content:"";position:absolute;top:12px;width:9px;height:9px;border-radius:50%;background:#ff6b35;box-shadow:0 0 0 3px #ffe1d0}
.item:nth-child(even):before{right:-25px}
.item:nth-child(odd):before{left:-25px}
.item b{font-size:9.5px;color:#ff6b35;font-family:Consolas,monospace;display:block}
.item strong{font-size:10.5px;display:block;margin:1px 0}
.item p{margin:0;font-size:8.5px;color:#7a6857;line-height:1.5}
</style>
<div class="w">
 <div class="side">
  <div class="ava">陈</div>
  <b>陈一鸣</b><small>运营总监 · 8 年经验</small>
  <span class="btn b1">下载简历</span><span class="btn b2">联系我</span>
 </div>
 <div class="main">
  <div class="tl"><i></i></div>
  <div class="item"><b>2016</b><strong>入读 青禾大学</strong><p>市场营销专业，学生会外联部长</p></div>
  <div class="item"><b>2019</b><strong>实习 · 云帆网络</strong><p>参与首个 10 万用户活动策划</p></div>
  <div class="item"><b>2020</b><strong>毕业 · 入职星河</strong><p>从管培生做起，负责社群增长</p></div>
  <div class="item"><b>2023</b><strong>晋升 · 运营总监</strong><p>带 12 人团队，年 GMV 破 3000 万</p></div>
  <div class="item"><b>2026</b><strong>现在</strong><p>寻找下一个增长曲线</p></div>
 </div>
</div>`,

  'resume-05': `
<style>
.w{height:100%;background:#2f3136;font-family:Georgia,"Songti SC","SimSun",serif;display:flex;align-items:flex-start;justify-content:center;position:relative;overflow:hidden;padding-top:12px}
.paper{width:296px;height:352px;background:#fff;box-shadow:0 18px 40px rgba(0,0,0,.45);position:relative;display:flex;flex-direction:column}
.paper:before{content:"";height:6px;background:#0f766e;flex:none}
.inner{flex:1;display:flex;padding:12px 14px;gap:14px;color:#1f2937}
.l{width:86px;flex:none;border-right:1px solid #e5e7eb;padding-right:10px}
.l .ph{width:46px;height:56px;border-radius:4px;background:linear-gradient(150deg,#d1fae5,#6ee7b7);margin-bottom:8px}
.l h4{margin:0 0 2px;font-size:8px;letter-spacing:.12em;color:#0f766e}
.l p{margin:0 0 7px;font-size:6.8px;line-height:1.6;color:#4b5563}
.r{flex:1;min-width:0}
.r h1{margin:0;font-size:17px;letter-spacing:.02em}
.r h2{margin:2px 0 6px;font-size:8px;color:#0f766e;font-weight:600;letter-spacing:.05em}
.r p{margin:0 0 6px;font-size:6.8px;line-height:1.55;color:#374151}
.r .job{margin-bottom:6px}
.r .job b{font-size:7.5px}
.r .job span{float:right;font-size:6.5px;color:#6b7280}
.r ul{margin:2px 0 0;padding-left:10px;font-size:6.6px;line-height:1.5;color:#4b5563}
.pdf{position:absolute;right:26px;top:20px;background:#0f766e;color:#fff;font-family:"Microsoft YaHei",sans-serif;font-size:10px;font-weight:600;border-radius:99px;padding:7px 14px;box-shadow:0 8px 18px -6px rgba(0,0,0,.5)}
.hint{position:absolute;left:26px;bottom:14px;color:#9ca3af;font-family:Consolas,monospace;font-size:9px}
</style>
<div class="w">
 <div class="paper">
  <div class="inner">
   <div class="l">
    <div class="ph"></div>
    <h4>CONTACT</h4>
    <p>138-0000-0000<br>lin@example.com<br>深圳 · 南山</p>
    <h4>SKILLS</h4>
    <p>用户研究<br>数据分析<br>SQL / Python<br>Figma</p>
    <h4>EDUCATION</h4>
    <p>青禾大学<br>信息管理 学士<br>2017 – 2021</p>
   </div>
   <div class="r">
    <h1>LIN XIAOWEN</h1>
    <h2>PRODUCT MANAGER · 5 YEARS</h2>
    <p>专注 B 端 SaaS 产品，从 0 到 1 做过 3 款产品，擅长用数据驱动增长。</p>
    <div class="job"><b>星河科技 · 高级产品经理</b><span>2023.03 – 至今</span>
     <ul><li>主导 SaaS 后台 0→1，月活提升 42%</li><li>设计会员体系，续费率提升 18%</li></ul></div>
    <div class="job"><b>云帆网络 · 产品经理</b><span>2021.07 – 2023.02</span>
     <ul><li>订单中台改版，履约耗时下降 35%</li><li>服务 200+ 商户，日均订单 3 万单</li></ul></div>
    <div class="job"><b>青禾大学 · 信息管理</b><span>2017.09 – 2021.06</span>
     <ul><li>校一等奖学金 · 产品设计大赛二等奖</li></ul></div>
   </div>
  </div>
 </div>
 <span class="pdf">下载 PDF</span>
 <span class="hint">210mm × 297mm · @media print · -webkit-print-color-adjust: exact</span>
</div>`
};