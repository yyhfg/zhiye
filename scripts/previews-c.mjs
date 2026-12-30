// 预览页源码 C：开场动画 + 加载过渡 + 滚动动效 + 风格主题

export default {

  /* ============ 开场动画 splash ============ */
  'splash-01': `
<style>
.w{height:100%;background:radial-gradient(420px 260px at 50% 45%,rgba(124,77,255,.35),transparent 70%),#0d0b16;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
svg{overflow:visible}
.star{fill:none;stroke:url(#sg);stroke-width:5;stroke-linejoin:round;stroke-dasharray:420;stroke-dashoffset:60;filter:drop-shadow(0 0 14px rgba(157,123,255,.8))}
.fill{fill:url(#sg);opacity:.75}
.tl{display:flex;gap:8px;margin-top:16px}
.tl span{font-size:10px;padding:4px 10px;border-radius:999px;border:1px solid rgba(255,255,255,.18);color:#cfc8e6}
.tl .on{background:rgba(157,123,255,.25);border-color:rgba(157,123,255,.6);color:#fff}
.cap{font-family:Consolas,monospace;font-size:10px;color:#7f7896;letter-spacing:.14em}
</style>
<div class="w">
 <svg width="150" height="150" viewBox="0 0 120 120">
  <defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#f472b6"/></linearGradient></defs>
  <path class="star" d="M60 14 L76 44 L110 50 L86 74 L92 108 L60 92 L28 108 L34 74 L10 50 L44 44 Z"/>
  <path class="fill" d="M60 14 L76 44 L110 50 L86 74 L92 108 L60 92 L28 108 L34 74 L10 50 L44 44 Z" opacity=".35"/>
 </svg>
 <div class="tl"><span class="on">① 描边</span><span>② 填充</span><span>③ 淡出</span></div>
 <div class="cap">SPLASH · 2.5S</div>
</div>`,

  'splash-02': `
<style>
.w{height:100%;background:#1a1630;position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
.w:before{content:"";position:absolute;width:340px;height:340px;border-radius:50%;background:radial-gradient(closest-side,rgba(157,123,255,.35),transparent);top:30px}
.cor{position:absolute;right:26px;top:20px;font-family:Consolas,monospace;font-size:10.5px;color:#8b84a8;letter-spacing:.14em}
.n{font-family:Consolas,monospace;font-size:150px;font-weight:700;line-height:1;color:#fff;letter-spacing:-.04em;position:relative}
.n i{font-style:normal;font-size:44px;color:#a78bfa;margin-left:6px}
.ln{position:relative;width:300px;height:3px;border-radius:2px;background:rgba(255,255,255,.14);margin-top:16px;overflow:hidden}
.ln b{position:absolute;left:0;top:0;bottom:0;width:100%;background:linear-gradient(90deg,#7c4dff,#f472b6);border-radius:2px}
.lb{position:relative;margin-top:12px;font-size:10.5px;color:#8b84a8}
</style>
<div class="w">
 <span class="cor">LOADING EXPERIENCE</span>
 <div class="n">100<i>%</i></div>
 <div class="ln"><b></b></div>
 <div class="lb">进度走完 → 数字淡出 → 覆盖层向上揭幕</div>
</div>`,

  'splash-03': `
<style>
.w{height:100%;background:radial-gradient(360px 240px at 50% 50%,rgba(224,66,143,.22),transparent 70%),#0e0c16;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#f5f3ee}
.s{font-family:"Songti SC","SimSun",serif;font-weight:900;font-size:54px;letter-spacing:.04em;white-space:nowrap}
.s span{display:inline-block;animation:up .8s cubic-bezier(.22,1,.36,1) both}
@keyframes up{from{opacity:0;transform:translateY(24px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
.cap{margin-top:20px;font-family:Consolas,monospace;font-size:10px;letter-spacing:.18em;color:#7f7896}
</style>
<div class="w">
 <div class="s"><span style="animation-delay:.05s">把</span><span style="animation-delay:.11s">想</span><span style="animation-delay:.17s">法</span><span style="animation-delay:.23s">，</span><span style="animation-delay:.29s">变</span><span style="animation-delay:.35s">成</span><span style="animation-delay:.41s">作</span><span style="animation-delay:.47s">品</span></div>
 <div class="cap">STAGGER 60MS · BLUR → CLEAR</div>
</div>`,

  'splash-04': `
<style>
.w{height:100%;position:relative;overflow:hidden;background:radial-gradient(360px 240px at 50% 45%,rgba(109,59,245,.18),transparent 70%),#f7f5f0;display:grid;place-items:center}
.mid{text-align:center}
.mid h2{margin:0;font-family:"Songti SC","SimSun",serif;font-size:40px;font-weight:900}
.mid p{margin:6px 0 0;font-size:11.5px;color:#8b8476}
.pn{position:absolute;top:0;bottom:0;width:31%;background:#14111f;display:grid;place-items:center;color:#fff;box-shadow:0 0 40px rgba(0,0,0,.35)}
.pl{left:0;border-radius:0 6px 6px 0}
.pr{right:0;border-radius:6px 0 0 6px;background:#1f1838}
.pn b{font-family:Consolas,monospace;font-size:11px;letter-spacing:.14em;color:#a78bfa}
.ar{position:absolute;top:50%;font-size:20px;color:#a78bfa}
.a1{left:24%;transform:translate(-50%,-50%)}
.a2{right:24%;transform:translate(50%,-50%)}
.cap{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-family:Consolas,monospace;font-size:10px;letter-spacing:.14em;color:#8b8476}
</style>
<div class="w">
 <div class="mid"><h2>欢迎来到<br>新世界</h2><p>两扇门向两侧滑开，露出首页</p></div>
 <div class="pn pl"><b>← 面板 A</b></div>
 <div class="pn pr"><b>面板 B →</b></div>
 <span class="ar a1">←</span><span class="ar a2">→</span>
 <div class="cap">SPLIT REVEAL · 0.9S</div>
</div>`,

  'splash-05': `
<style>
.w{height:100%;background:#07070d;position:relative}
canvas{display:block}
.cap{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-family:Consolas,monospace;font-size:10px;letter-spacing:.16em;color:#6f6a8a}
</style>
<canvas id="c" width="640" height="400"></canvas>
<div class="cap">CANVAS · 200 粒子汇聚成 LOGO</div>
<script>
(function(){
  var c=document.getElementById('c'),x=c.getContext('2d'),W=640,H=400;
  var o=document.createElement('canvas');o.width=W;o.height=H;var g=o.getContext('2d');
  g.fillStyle='#fff';g.beginPath();
  var cx=320,cy=190,R=92,r=36;
  for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=(i%2)?r:R;g.lineTo(cx+Math.cos(a)*rad,cy+Math.sin(a)*rad);}
  g.closePath();g.fill();
  var d=g.getImageData(0,0,W,H).data,pts=[];
  for(var y=0;y<H;y+=7)for(var xx=0;xx<W;xx+=7){if(d[(y*W+xx)*4+3]>128)pts.push([xx,y]);}
  x.fillStyle='#07070d';x.fillRect(0,0,W,H);
  for(var k=0;k<220;k++){x.fillStyle='rgba(140,130,210,'+(0.08+Math.random()*0.3)+')';x.beginPath();x.arc(Math.random()*W,Math.random()*H,Math.random()*1.4+0.3,0,7);x.fill();}
  var cols=['#a78bfa','#f472b6','#22d3ee','#fbbf24','#ffffff'];
  pts.forEach(function(p){x.fillStyle=cols[(p[0]+p[1])%cols.length];x.globalAlpha=0.5+Math.random()*0.5;x.beginPath();x.arc(p[0]+(Math.random()-0.5)*3,p[1]+(Math.random()-0.5)*3,1.5+Math.random()*1.6,0,7);x.fill();});
})();
</script>`,

  /* ============ 加载过渡 loader ============ */
  'loader-01': `
<style>
.w{height:100%;background:#f7f5f0;padding:22px 28px}
.t{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:11px;color:#8b8476}
.t b{font-size:13px;color:#1d1a15}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.c{background:#fff;border:1px solid rgba(29,26,21,.06);border-radius:14px;padding:12px;box-shadow:0 6px 14px -10px rgba(29,26,21,.2)}
.sk{background:linear-gradient(90deg,#ece8df 25%,#f7f5f0 37%,#ece8df 63%);background-size:400% 100%;border-radius:7px;animation:sh 1.4s linear infinite}
@keyframes sh{0%{background-position:100% 0}100%{background-position:0 0}}
.top{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.av{width:26px;height:26px;border-radius:50%}
.l1{height:9px;width:70px}
.cv{height:74px;border-radius:10px;margin-bottom:10px;background:linear-gradient(90deg,#e4dff5 25%,#f1eefb 37%,#e4dff5 63%);background-size:400% 100%;animation:sh 1.4s linear infinite}
.l2{height:8px;margin-bottom:6px}
.l3{height:8px;width:55%}
</style>
<div class="w">
 <div class="t"><b>推荐阅读</b><span>骨架屏加载中 · 1.8s 后替换为真实内容</span></div>
 <div class="g">
  <div class="c"><div class="top"><div class="sk av"></div><div class="sk l1"></div></div><div class="cv"></div><div class="sk l2"></div><div class="sk l3"></div></div>
  <div class="c"><div class="top"><div class="sk av"></div><div class="sk l1"></div></div><div class="cv"></div><div class="sk l2"></div><div class="sk l3"></div></div>
  <div class="c"><div class="top"><div class="sk av"></div><div class="sk l1"></div></div><div class="cv"></div><div class="sk l2"></div><div class="sk l3"></div></div>
 </div>
</div>`,

  'loader-02': `
<style>
.w{height:100%;background:#f7f5f0;display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:30px 28px;align-items:center}
.c{background:#fff;border:1px solid rgba(29,26,21,.06);border-radius:14px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;box-shadow:0 6px 14px -10px rgba(29,26,21,.2)}
.c small{font-size:10.5px;color:#8b8476}
.ring{width:38px;height:38px;border-radius:50%;border:4px solid #ebe5fb;border-top-color:#6d3bf5;animation:sp .9s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.dots{display:flex;gap:5px}
.dots i{width:9px;height:9px;border-radius:50%;background:#e0428f;animation:bn 1s infinite ease-in-out}
.dots i:nth-child(2){animation-delay:.15s}.dots i:nth-child(3){animation-delay:.3s}
@keyframes bn{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-8px);opacity:1}}
.dual{width:38px;height:38px;position:relative}
.dual:before,.dual:after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid transparent}
.dual:before{border-top-color:#6d3bf5;border-right-color:#6d3bf5;animation:sp .8s linear infinite}
.dual:after{inset:7px;border-bottom-color:#e0428f;border-left-color:#e0428f;animation:sp .8s linear infinite reverse}
.pulse{width:14px;height:14px;border-radius:50%;background:#6d3bf5;position:relative;box-shadow:0 0 0 0 rgba(109,59,245,.5);animation:pl 1.4s infinite}
@keyframes pl{0%{box-shadow:0 0 0 0 rgba(109,59,245,.5)}100%{box-shadow:0 0 0 22px rgba(109,59,245,0)}}
</style>
<div class="w">
 <div class="c"><div class="ring"></div><small>① 缺口圆环旋转</small></div>
 <div class="c"><div class="dots"><i></i><i></i><i></i></div><small>② 三点弹跳</small></div>
 <div class="c"><div class="dual"></div><small>③ 双环反向</small></div>
 <div class="c"><div class="pulse"></div><small>④ 脉冲扩散</small></div>
</div>`,

  'loader-03': `
<style>
.w{height:100%;background:#fff;position:relative}
.bar{position:absolute;left:0;top:0;height:4px;width:64%;background:linear-gradient(90deg,#6d3bf5,#e0428f);box-shadow:0 0 12px rgba(109,59,245,.8);border-radius:0 2px 2px 0}
.body{padding:34px 40px 0}
.body h2{margin:0 0 6px;font-size:20px;opacity:.55}
.body .ln{height:10px;border-radius:6px;background:#eeebf5;margin-bottom:10px;opacity:.6}
.body .ln.s{width:62%}
.btn{display:inline-block;margin-top:10px;padding:8px 18px;border-radius:9px;background:#1d1a15;color:#fff;font-size:11.5px;font-weight:600}
.cap{position:absolute;left:40px;bottom:20px;font-size:10.5px;color:#8b8476}
.cap b{font-family:Consolas,monospace;color:#5a2ce0}
</style>
<div class="w">
 <div class="bar"></div>
 <div class="body"><h2>正在加载页面…</h2><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln s"></div><span class="btn">开始加载</span></div>
 <div class="cap">进度条：<b>0 → 90% 缓慢爬升 → 100% 淡出</b> · 同时内容区变淡</div>
</div>`,

  'loader-04': `
<style>
.w{height:100%;background:#f4f2fb;display:flex;align-items:center;justify-content:center;gap:26px;padding:0 30px}
.pg{width:220px;height:250px;border-radius:16px;background:#fff;border:1px solid rgba(29,26,21,.08);padding:18px;box-shadow:0 18px 36px -20px rgba(29,26,21,.35)}
.pg .k{font-family:Consolas,monospace;font-size:10px;color:#8b8476;letter-spacing:.1em}
.pg h3{margin:8px 0 6px;font-size:20px}
.pg .ln{height:9px;border-radius:5px;background:#eeebf5;margin-bottom:7px}
.pg .ln.s{width:62%}
.old{opacity:.35;transform:translateY(14px)}
.old h3,.old .ln{background:#dcd6ea;color:transparent}
.new{transform:translateY(-6px);border-color:#d9cffb;box-shadow:0 22px 40px -18px rgba(109,59,245,.45)}
.new h3{color:#1d1a15}
.new .ln{background:#ede9fe}
.ar{font-size:20px;color:#6d3bf5}
.cap{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-family:Consolas,monospace;font-size:10px;letter-spacing:.12em;color:#8b8476}
</style>
<div class="w">
 <div class="pg old"><div class="k">PAGE A · OUT</div><h3>旧页面</h3><div class="ln"></div><div class="ln"></div><div class="ln s"></div></div>
 <span class="ar">→</span>
 <div class="pg new"><div class="k" style="color:#5a2ce0">PAGE B · IN</div><h3>新页面</h3><div class="ln"></div><div class="ln"></div><div class="ln s"></div></div>
 <div class="cap">旧页淡出下移 12px · 新页淡入上浮 260ms</div>
</div>`,

  'loader-05': `
<style>
.w{height:100%;background:#fff;padding:20px 26px}
.h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}
.h b{font-size:14px}
.h span{font-size:10.5px;color:#8b8476}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}
.t{height:88px;border-radius:12px;position:relative;overflow:hidden;display:grid;place-items:center}
.t span{font-size:26px}
.blur{filter:blur(10px);transform:scale(1.08)}
.over{position:absolute;inset:0;background:linear-gradient(90deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.45) 50%,rgba(255,255,255,0) 70%);background-size:200% 100%;animation:sw 1.3s linear infinite}
@keyframes sw{0%{background-position:200% 0}100%{background-position:-200% 0}}
.a{background:linear-gradient(135deg,#c7d2fe,#fbcfe8)}.b{background:linear-gradient(135deg,#fde68a,#fb923c)}.c3{background:linear-gradient(135deg,#a7f3d0,#22d3ee)}.d{background:linear-gradient(135deg,#ddd6fe,#f9a8d4)}.e{background:linear-gradient(135deg,#bfdbfe,#93c5fd)}.f{background:linear-gradient(135deg,#fecdd3,#fdba74)}
.loading:after{content:"◌";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);color:#fff;font-size:20px}
</style>
<div class="w">
 <div class="h"><b>相册</b><span>进入视口才加载 · 加载完从模糊变清晰</span></div>
 <div class="g">
  <div class="t a"><span>🏔</span></div>
  <div class="t b"><span>🌅</span></div>
  <div class="t c3"><span>🏝</span></div>
  <div class="t d loading"><span class="blur">🌌</span><i class="over"></i></div>
  <div class="t e"><span>🌊</span></div>
  <div class="t f loading"><span class="blur">🌇</span><i class="over"></i></div>
 </div>
</div>`,

  /* ============ 滚动动效 scroll ============ */
  'scroll-01': `
<style>
.w{height:100%;background:#f7f5f0;padding:22px 30px;position:relative}
.h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px}
.h b{font-size:14px}
.h span{font-size:10.5px;color:#8b8476;font-family:Consolas,monospace}
.g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.c{background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:14px;padding:12px;box-shadow:0 8px 18px -12px rgba(29,26,21,.25)}
.c .cv{height:56px;border-radius:9px;background:linear-gradient(135deg,#c4b5fd,#f9a8d4);margin-bottom:8px}
.c b{font-size:12px}
.c p{margin:3px 0 0;font-size:10px;color:#8b8476}
.c2{opacity:.55;transform:translateY(10px)}
.c3{opacity:.22;transform:translateY(20px)}
.lab{display:inline-block;font-size:9.5px;font-weight:700;color:#5a2ce0;background:#ede9fe;padding:1px 7px;border-radius:999px;margin-bottom:6px}
</style>
<div class="w">
 <div class="h"><b>滚动渐显 · 错开 80ms</b><span>已显示 1 / 8</span></div>
 <div class="g">
  <div class="c"><div class="cv"></div><span class="lab">已进入视口</span><b>卡片一 · 完全显示</b><p>opacity 1 · translateY 0</p></div>
  <div class="c c2"><div class="cv"></div><span class="lab">80ms 后</span><b>卡片二 · 正在跟上</b><p>opacity .55 · y +10px</p></div>
  <div class="c c3"><div class="cv"></div><span class="lab">160ms 后</span><b>卡片三 · 刚刚开始</b><p>opacity .22 · y +20px</p></div>
 </div>
</div>`,

  'scroll-02': `
<style>
.w{height:100%;background:#f7f5f0;position:relative;padding:20px 26px}
.bar{position:absolute;left:0;top:0;height:3px;width:38%;background:linear-gradient(90deg,#6d3bf5,#e0428f)}
.cap{font-size:10.5px;color:#8b8476;margin-bottom:12px;font-family:Consolas,monospace}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.c{background:#fff;border:1px solid rgba(29,26,21,.08);border-radius:14px;padding:14px 12px;box-shadow:0 8px 16px -12px rgba(29,26,21,.25)}
.lb{font-size:10px;color:#8b8476}
.n{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1.25;margin-top:2px}
.n small{font-size:14px;color:#6d3bf5}
.c p{margin:4px 0 0;font-size:9.5px;color:#8b8476}
</style>
<div class="w">
 <div class="bar"></div>
 <div class="cap" style="margin-top:6px">滚动到视口时：0 → 目标值 · easeOutExpo · 1.2s</div>
 <div class="g">
  <div class="c"><div class="lb">累计用户</div><div class="n">5,280</div><p>▲ 本月新增</p></div>
  <div class="c"><div class="lb">满意度</div><div class="n">98.6<small>%</small></div><p>▲ 较上月</p></div>
  <div class="c"><div class="lb">服务国家</div><div class="n">12</div><p>覆盖五大洲</p></div>
  <div class="c"><div class="lb">合作品牌</div><div class="n">300<small>+</small></div><p>含 40 家世界 500 强</p></div>
 </div>
</div>`,

  'scroll-03': `
<style>
.w{height:100%;position:relative;overflow:hidden;background:linear-gradient(180deg,#2b1a4d 0%,#7c3f8f 38%,#e07a5f 62%,#f6c177 78%,#fbe3b5 100%)}
.sun{position:absolute;left:50%;top:44%;width:74px;height:74px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff3c4,#ffb347);transform:translate(-50%,-50%);box-shadow:0 0 60px rgba(255,179,71,.8)}
.m{position:absolute;left:-5%;right:-5%;bottom:0}
.m svg{width:110%;display:block}
.h{position:absolute;left:0;right:0;top:34px;text-align:center;color:#fff}
.h h2{margin:0;font-family:"Songti SC","SimSun",serif;font-size:36px;letter-spacing:.14em;text-shadow:0 2px 20px rgba(43,26,77,.6)}
.h p{margin:5px 0 0;font-size:10.5px;letter-spacing:.18em;opacity:.8}
.cap{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-family:Consolas,monospace;font-size:10px;letter-spacing:.12em;color:#3b1d4d;opacity:.75}
</style>
<div class="w">
 <div class="sun"></div>
 <div class="h"><h2>山 河 湖 海</h2><p>三 层 视 差 · 0.15 / 0.3 / 0.5</p></div>
 <div class="m">
  <svg viewBox="0 0 640 170" preserveAspectRatio="none" height="120"><path d="M0 120 L90 60 L170 96 L260 40 L350 100 L440 52 L540 104 L640 58 L640 170 L0 170Z" fill="#7a4a9e" opacity=".75"/></svg>
  <svg viewBox="0 0 640 140" preserveAspectRatio="none" height="96" style="margin-top:-50px"><path d="M0 100 L80 60 L160 88 L250 52 L340 96 L430 62 L520 92 L640 48 L640 140 L0 140Z" fill="#4c2a78" opacity=".9"/></svg>
  <svg viewBox="0 0 640 100" preserveAspectRatio="none" height="70" style="margin-top:-48px"><path d="M0 80 L70 52 L150 76 L240 46 L330 80 L420 56 L520 82 L640 50 L640 100 L0 100Z" fill="#2a1650"/></svg>
 </div>
 <div class="cap">SCROLL PARALLAX · 远山慢 · 近山快</div>
</div>`,

  'scroll-04': `
<style>
.w{height:100%;background:#fbfaf6;position:relative;display:flex;gap:24px;padding:28px 34px 20px}
.bar{position:absolute;left:0;top:0;height:3px;width:62%;background:#1d1a15}
.bar b{display:block;height:100%;width:100%;background:linear-gradient(90deg,#6d3bf5,#e0428f)}
.art{flex:1}
.art .k{font-family:Consolas,monospace;font-size:9.5px;color:#8b8476;letter-spacing:.12em}
.art h2{margin:6px 0 10px;font-family:"Songti SC","SimSun",serif;font-size:22px}
.art .ln{height:8px;border-radius:4px;background:#ece8dd;margin-bottom:8px}
.art .ln.s{width:58%}
.toc{width:140px;font-size:10.5px;color:#8b8476;padding-top:24px}
.toc div{padding:5px 0 5px 10px;border-left:2px solid #ece8dd;line-height:1.5}
.toc .on{color:#1d1a15;font-weight:700;border-left-color:#6d3bf5}
.cap{position:absolute;bottom:10px;left:34px;font-family:Consolas,monospace;font-size:9.5px;color:#8b8476}
</style>
<div class="w">
 <div class="bar"><b></b></div>
 <div class="art">
  <span class="k">CHAPTER 03</span>
  <h2>把复杂留给自己，把简单留给用户</h2>
  <div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div><div class="ln"></div><div class="ln s"></div><div class="ln"></div>
 </div>
 <div class="toc">
  <div>01 为什么是现在</div>
  <div>02 三个常见误区</div>
  <div class="on">03 把复杂留给自己</div>
  <div>04 设计的克制</div>
  <div>05 写在最后</div>
 </div>
 <div class="cap">阅读进度 62% · 目录自动高亮当前章节</div>
</div>`,

  'scroll-05': `
<style>
.w{height:100%;background:#0d0b16;position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:center}
.h{position:absolute;top:20px;left:30px;font-family:Consolas,monospace;font-size:10px;letter-spacing:.16em;color:#7f7896}
.track{display:flex;gap:16px;padding:0 30px;align-items:center}
.c{flex:none;width:150px;height:210px;border-radius:18px;padding:14px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;position:relative;overflow:hidden}
.c b{font-family:Consolas,monospace;font-size:11px;opacity:.8}
.c strong{font-size:16px;line-height:1.3}
.a{background:linear-gradient(160deg,#6d3bf5,#c084fc)}
.b{background:linear-gradient(160deg,#e0428f,#fb923c);transform:scale(1.12);border:2px solid rgba(255,255,255,.75);box-shadow:0 24px 50px -18px rgba(224,66,143,.7);z-index:2}
.c3{background:linear-gradient(160deg,#0ea5e9,#22d3ee)}
.d{background:linear-gradient(160deg,#16a34a,#a3e635)}
.hint{position:absolute;right:26px;bottom:18px;font-size:10px;color:#7f7896;font-family:Consolas,monospace}
.ar{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);color:#a78bfa;font-size:18px}
</style>
<div class="w">
 <div class="h">HORIZONTAL SCROLL · 竖向滚动 → 横向移动</div>
 <div class="track">
  <div class="c a"><b>01 / 06</b><strong>初雪</strong></div>
  <div class="c b"><b>02 / 06</b><strong>海边公路</strong></div>
  <div class="c c3"><b>03 / 06</b><strong>云上</strong></div>
  <div class="c d"><b>04 / 06</b><strong>林间</strong></div>
 </div>
 <div class="ar">↓ 滚动 → 横向推进</div>
</div>`,

  /* ============ 风格主题 style ============ */
  'style-01': `
<style>
.w{height:100%;position:relative;overflow:hidden;background:#120f1f}
.b1,.b2,.b3{position:absolute;border-radius:50%;filter:blur(30px)}
.b1{width:300px;height:300px;left:-60px;top:-80px;background:#7c3aed;opacity:.8}
.b2{width:280px;height:280px;right:-40px;top:20px;background:#ec4899;opacity:.7}
.b3{width:260px;height:260px;left:200px;bottom:-120px;background:#f59e0b;opacity:.6}
.nav{position:absolute;top:18px;left:50%;transform:translateX(-50%);padding:7px 16px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(14px);font-size:11px;color:#fff;display:flex;gap:12px}
.gc{position:absolute;left:34px;top:86px;width:250px;padding:16px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.32),rgba(255,255,255,.08));border:1px solid rgba(255,255,255,.45);backdrop-filter:blur(18px);box-shadow:0 20px 40px -16px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.7);color:#fff}
.gc h3{margin:0 0 4px;font-size:16px}
.gc p{margin:0 0 12px;font-size:10.5px;opacity:.8;line-height:1.6}
.gb{display:inline-block;padding:8px 16px;border-radius:999px;font-size:11.5px;font-weight:700;color:#1d1a15;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.4));border:1px solid rgba(255,255,255,.8);box-shadow:0 8px 18px -8px rgba(0,0,0,.5),inset 0 1px 0 #fff}
.gi{position:absolute;right:34px;bottom:36px;width:220px;height:40px;border-radius:12px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(14px);display:flex;align-items:center;padding:0 14px;font-size:11px;color:rgba(255,255,255,.7)}
.cap{position:absolute;right:36px;top:100px;font-family:Consolas,monospace;font-size:10px;letter-spacing:.14em;color:rgba(255,255,255,.6)}
</style>
<div class="w">
 <div class="b1"></div><div class="b2"></div><div class="b3"></div>
 <div class="nav"><span>首页</span><span>功能</span><span>定价</span></div>
 <div class="gc"><h3>液态玻璃卡片</h3><p>半透明 + 背景模糊 + 顶部高光 + 细描边，只用在卡片和控件上。</p><span class="gb">玻璃按钮 →</span></div>
 <div class="gi">玻璃输入框 · you@example.com</div>
 <div class="cap">GLASSMORPHISM</div>
</div>`,

  'style-02': `
<style>
.w{height:100%;background:#ffe14d;background-image:radial-gradient(rgba(17,17,17,.2) 1px,transparent 1px);background-size:16px 16px;padding:26px 32px;position:relative;overflow:hidden}
.k{display:inline-block;border:2.5px solid #111;background:#ff8fc8;padding:3px 10px;border-radius:999px;font-size:10.5px;font-weight:800;box-shadow:3px 3px 0 #111}
h2{margin:10px 0 14px;font-size:44px;line-height:1;font-weight:900;letter-spacing:-.02em;text-shadow:3px 3px 0 #fff}
.g{display:flex;gap:14px}
.c{flex:1;background:#fff;border:2.5px solid #111;border-radius:8px;padding:12px;box-shadow:6px 6px 0 #111}
.c.pink{background:#ff8fc8}.c.blue{background:#7cc4ff}
.c b{display:block;font-size:15px;margin-bottom:3px}
.c small{font-size:10px;font-weight:600}
.btn{display:inline-block;margin-top:16px;background:#111;color:#ffe14d;font-weight:900;font-size:13px;padding:11px 24px;border:2.5px solid #111;border-radius:8px;box-shadow:5px 5px 0 #fff,5px 5px 0 2.5px #111}
.in{position:absolute;right:32px;bottom:26px;width:180px;height:38px;background:#fff;border:2.5px solid #111;border-radius:6px;box-shadow:4px 4px 0 #111;display:flex;align-items:center;padding:0 12px;font-size:11px;font-weight:700}
</style>
<div class="w">
 <span class="k">NEW · 新粗野</span>
 <h2>丑得很有态度</h2>
 <div class="g">
  <div class="c"><b>粗描边</b><small>2.5px 纯黑</small></div>
  <div class="c pink"><b>硬阴影</b><small>6px 6px 0 #000</small></div>
  <div class="c blue"><b>高饱和</b><small>亮黄 / 亮粉 / 亮蓝</small></div>
 </div>
 <span class="btn">买它 →</span>
 <div class="in">输入框也要粗描边</div>
</div>`,

  'style-03': `
<style>
.w{height:100%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0 36px}
.k{font-size:11px;color:#6e6e73;letter-spacing:.02em}
h2{margin:6px 0 4px;font-size:50px;font-weight:800;letter-spacing:-.03em;line-height:1.05}
h2 em{font-style:normal;background:linear-gradient(90deg,#0071e3,#5ac8fa);-webkit-background-clip:text;background-clip:text;color:transparent}
p{margin:6px 0 14px;font-size:13px;color:#6e6e73}
.btns{display:flex;gap:12px;margin-bottom:20px}
.btns span{font-size:12px;padding:8px 18px;border-radius:999px}
.p1{background:#0071e3;color:#fff;font-weight:600}
.p2{color:#0071e3}
.cards{display:flex;gap:12px;width:100%}
.c{flex:1;height:110px;border-radius:18px;background:#f5f5f7;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 12px 28px -18px rgba(0,0,0,.25)}
.c i{font-style:normal;font-size:30px}
.c b{font-size:11.5px}
</style>
<div class="w">
 <span class="k">iPhone 17 Pro</span>
 <h2>轻盈。<em>强大。</em></h2>
 <p>钛金属机身，重量只有 186 克。</p>
 <div class="btns"><span class="p1">立即购买</span><span class="p2">了解更多 ›</span></div>
 <div class="cards">
  <div class="c"><i>📱</i><b>iPhone 17</b></div>
  <div class="c"><i>💻</i><b>MacBook Air</b></div>
  <div class="c"><i>⌚️</i><b>Apple Watch</b></div>
 </div>
</div>`,

  'style-04': `
<style>
.w{height:100%;background:#0a0a0f;position:relative;display:flex;flex-direction:column;justify-content:center;padding:0 44px;color:#f2f2f7;overflow:hidden}
.w:before{content:"";position:absolute;left:10%;top:-40%;width:70%;height:80%;background:radial-gradient(closest-side,rgba(124,77,255,.28),transparent);filter:blur(10px)}
.k{font-size:10.5px;letter-spacing:.18em;color:#9d7bff;font-family:Consolas,monospace}
h2{margin:8px 0 8px;font-size:36px;letter-spacing:-.02em;line-height:1.12;position:relative}
p{margin:0 0 18px;font-size:12px;color:#8b8b99;position:relative}
.g{display:flex;gap:12px;position:relative}
.c{flex:1;background:#141419;border-radius:14px;padding:14px;position:relative}
.c:before{content:"";position:absolute;inset:0;border-radius:14px;padding:1px;background:linear-gradient(140deg,rgba(157,123,255,.7),rgba(255,255,255,.06) 45%,rgba(244,114,182,.5));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.c i{font-style:normal;font-size:18px}
.c b{display:block;font-size:12.5px;margin:6px 0 2px}
.c small{font-size:9.5px;color:#8b8b99}
.b{position:relative;display:inline-block;width:fit-content;margin-top:16px;padding:9px 20px;border-radius:10px;background:linear-gradient(120deg,#7c4dff,#c084fc);font-size:12px;font-weight:700;box-shadow:0 0 28px rgba(124,77,255,.5)}
</style>
<div class="w">
 <span class="k">DARK · PREMIUM</span>
 <h2>深沉，但会发光</h2>
 <p>#0a0a0f 底色 · 微光渐变 · 1px 发光描边</p>
 <div class="g">
  <div class="c"><i>⚡</i><b>微光边框</b><small>悬停时渐亮</small></div>
  <div class="c"><i>🌌</i><b>低对比背景</b><small>#141419 卡片</small></div>
  <div class="c"><i>✨</i><b>紫色点缀</b><small>只用在关键处</small></div>
 </div>
 <span class="b">开始使用 →</span>
</div>`,

  'style-05': `
<style>
.w{height:100%;background:#f3ede0;background-image:radial-gradient(rgba(60,40,20,.05) 1px,transparent 1px);background-size:5px 5px;position:relative;padding:34px 44px;color:#1f1a14;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#7a6a55;letter-spacing:.14em}
h2{margin:34px 0 8px;font-family:"Songti SC","SimSun",serif;font-size:60px;font-weight:900;letter-spacing:.08em;line-height:1.1}
.seal{position:absolute;right:64px;top:70px;width:38px;height:38px;border-radius:6px;background:#b93a2f;color:#f8efe0;display:grid;place-items:center;font-family:"Songti SC","SimSun",serif;font-size:19px;font-weight:900;box-shadow:0 0 0 2px #f3ede0 inset}
.sub{font-size:12.5px;color:#5f5243;letter-spacing:.1em;line-height:2}
.line{position:absolute;left:44px;right:44px;bottom:64px;height:1px;background:rgba(60,40,20,.25)}
.foot{position:absolute;left:44px;right:44px;bottom:26px;display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#7a6a55}
.btn{border:1px solid #b93a2f;color:#b93a2f;padding:5px 16px;border-radius:3px;font-size:11px}
.card{position:absolute;right:60px;bottom:90px;width:150px;border:1px solid rgba(185,58,47,.5);background:rgba(255,252,244,.6);border-radius:4px;padding:10px;font-size:10px;line-height:1.8;color:#5f5243}
.card b{display:block;color:#b93a2f;font-family:"Songti SC","SimSun",serif;font-size:13px}
</style>
<div class="w">
 <div class="top"><span>山 水 志</span><span>VOL. 03</span></div>
 <h2>山高水长</h2>
 <div class="seal">织</div>
 <div class="sub">宣纸为底，朱红点睛。<br>留白处，皆是呼吸。</div>
 <div class="card"><b>新中式</b>宣纸底 · 朱红 · 宋体 · 方印</div>
 <div class="line"></div>
 <div class="foot"><span>© 2026 山水志</span><span class="btn">了解更多</span></div>
</div>`
};