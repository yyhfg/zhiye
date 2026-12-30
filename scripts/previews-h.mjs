// 预览页源码 H：图标组件（icon-01 ~ icon-05）
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 图标组件 icon ============ */
  'icon-01': `
<style>
.w{height:100%;background:#f6f7fb;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#1f2937;padding:18px 22px;overflow:hidden;display:flex;flex-direction:column}
.top{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.top h1{margin:0;font-size:17px;letter-spacing:-.01em}
.top h1 small{font-size:10px;color:#6b7280;font-weight:400;margin-left:6px}
.badge{font-family:Consolas,monospace;font-size:9px;color:#2563eb;background:#e8efff;border:1px solid #cfdcff;border-radius:99px;padding:3px 10px}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px}
.c{background:#fff;border-radius:12px;padding:14px 0 9px;text-align:center;box-shadow:0 1px 2px rgba(15,23,42,.05),0 8px 18px -14px rgba(15,23,42,.25);position:relative;cursor:pointer;transition:transform .18s ease,box-shadow .18s ease}
.c:hover{transform:translateY(-2px);box-shadow:0 0 0 2px #2563eb,0 10px 20px -12px rgba(37,99,235,.5)}
.c:hover svg{stroke:#2563eb}
.c svg{width:26px;height:26px;stroke:#1f2937;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.c span{display:block;margin-top:8px;font-size:7.5px;color:#6b7280;font-family:Consolas,monospace}
.c.on{box-shadow:0 0 0 2px #2563eb,0 10px 20px -12px rgba(37,99,235,.5)}
.c.on svg{stroke:#2563eb}
.c.on:after{content:"已复制 ✓";position:absolute;left:50%;top:-8px;transform:translateX(-50%);background:#111827;color:#fff;font-size:7px;border-radius:99px;padding:1px 6px;white-space:nowrap}
.foot{margin-top:auto;display:flex;justify-content:space-between;font-size:8.5px;color:#9ca3af;font-family:Consolas,monospace}
</style>
<div class="w">
 <div class="top"><h1>线性图标库<small>12 个常用图标 · 手写 SVG</small></h1><span class="badge">24×24 · stroke 2 · currentColor</span></div>
 <div class="grid">
  <div class="c"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>menu</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/></svg><span>search</span></div>
  <div class="c on"><svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg><span>home</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg><span>user</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg><span>settings</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg><span>heart</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.3.9-4.5 4.3 1 6.2L12 17l-5.5 3 1-6.2L3 9.5l6.3-.9z"/></svg><span>star</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg><span>bell</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg><span>mail</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14"/></svg><span>download</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg><span>play</span></div>
  <div class="c"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11"/></svg><span>check</span></div>
 </div>
 <div class="foot"><span>hover → 变蓝上浮 · click → 复制 svg</span><span>12 / 24 · viewBox 0 0 24 24</span></div>
</div>`,

  'icon-02': `
<style>
.w{height:100%;background:#0f1320;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#e5e7eb;padding:18px 26px;overflow:hidden;display:flex;flex-direction:column}
.head{display:flex;align-items:baseline;justify-content:space-between}
.head h1{margin:0;font-size:16px;color:#fff}
.head span{font-family:Consolas,monospace;font-size:9px;color:#6b7a99}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px;flex:1}
.t{background:#171c2e;border:1px solid rgba(255,255,255,.08);border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;position:relative;overflow:hidden}
.btn{width:54px;height:54px;border-radius:50%;background:#1d2438;border:1px solid rgba(255,255,255,.1);display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;transition:transform .18s ease,filter .18s ease,background-color .18s ease}
.btn:hover{filter:brightness(1.2);transform:scale(1.06);background:#232c46}
.btn svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.t small{font-size:8.5px;color:#8b93ad}
.t b{position:absolute;top:8px;left:10px;font-family:Consolas,monospace;font-size:8px;color:#4b5673}
.b1 .btn{color:#60a5fa}.b2 .btn{color:#f472b6}.b3 .btn{color:#fb7185}
.b4 .btn{color:#34d399}.b5 .btn{color:#fbbf24}.b6 .btn{color:#a78bfa}
.ring{position:absolute;width:54px;height:54px;border-radius:50%;border:2px solid #fb7185;opacity:.35;transform:scale(1.28)}
.ring.r2{transform:scale(1.6);opacity:.15}
.dot{position:absolute;top:8px;right:10px;width:5px;height:5px;border-radius:50%;background:#34d399;box-shadow:0 0 8px #34d399}
.spin{animation:sp 1s linear infinite}
@keyframes sp{to{transform:rotate(360deg)}}
.shake{animation:sk .5s ease-in-out infinite alternate}
@keyframes sk{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.dl{animation:dl .8s ease-in-out infinite alternate}
@keyframes dl{from{transform:translateY(-3px)}to{transform:translateY(3px)}}
.beat{animation:bt .9s ease-in-out infinite}
@keyframes bt{0%,100%{transform:scale(1)}40%{transform:scale(1.22)}}
</style>
<div class="w">
 <div class="head"><h1>动态图标按钮 · 微交互</h1><span>200–240ms ease · hover / active / loading</span></div>
 <div class="grid">
  <div class="t b1"><b>01 菜单 ↔ 关闭</b><div class="btn"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></div><small>三条线旋转成 X</small></div>
  <div class="t b2"><b>02 播放 ↔ 暂停</b><div class="btn"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg></div><small>play / pause 交叉淡入</small></div>
  <div class="t b3"><b>03 点赞回弹</b><div class="btn"><span class="ring"></span><span class="ring r2"></span><svg class="beat" viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" fill="currentColor"/></svg></div><small>scale 1.25 + 光环扩散</small></div>
  <div class="t b4"><b>04 下载箭头</b><div class="btn"><span class="dot"></span><svg class="dl" viewBox="0 0 24 24"><path d="M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14"/></svg></div><small>箭头下移 4px 回弹</small></div>
  <div class="t b5"><b>05 铃铛抖动</b><div class="btn"><svg class="shake" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1 1 12 0v5l2 2H4z"/><path d="M10 21a2 2 0 0 0 4 0"/></svg></div><small>±12° 抖动三次</small></div>
  <div class="t b6"><b>06 加载旋转</b><div class="btn"><svg class="spin" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 9 9" /></svg></div><small>1s linear infinite</small></div>
 </div>
</div>`,

  'icon-03': `
<style>
.w{height:100%;background:#eef1f7;font-family:"Microsoft YaHei","PingFang SC",sans-serif;display:flex;align-items:center;justify-content:center;position:relative}
.panel{width:560px;background:#fff;border-radius:18px;box-shadow:0 24px 50px -22px rgba(15,23,42,.35);padding:16px 18px 12px;position:relative}
.search{display:flex;align-items:center;gap:8px;border:1.5px solid #e2e6f0;border-radius:10px;padding:7px 10px;font-size:10.5px;color:#9aa3b5}
.search.on{border-color:#2563eb;box-shadow:0 0 0 3px rgba(37,99,235,.12)}
.search span{flex:1}
.search kbd{font-family:Consolas,monospace;font-size:8px;border:1px solid #e2e6f0;border-radius:4px;padding:1px 5px;color:#9aa3b5}
.tabs{display:flex;gap:6px;margin:10px 0 8px}
.tabs i{font-style:normal;font-size:9px;padding:3px 9px;border-radius:99px;background:#f2f5fb;color:#5b6478}
.tabs i.on{background:#2563eb;color:#fff;font-weight:600}
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:7px}
.g{height:46px;border-radius:9px;display:flex;align-items:center;justify-content:center;position:relative;border:1px solid transparent}
.g svg{width:19px;height:19px;stroke:#374151;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.g:hover,.g.on{background:#eef3ff;border-color:#2563eb}
.g.on svg{stroke:#2563eb}
.g.on:after{content:"点击复制";position:absolute;left:50%;top:-17px;transform:translateX(-50%);background:#111827;color:#fff;font-size:7px;border-radius:4px;padding:1px 5px;white-space:nowrap;z-index:2}
.foot{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:8.5px;color:#8b93a6}
.foot b{color:#16a34a;font-weight:600}
.recent{display:flex;align-items:center;gap:5px;font-family:Consolas,monospace;font-size:8.5px;color:#5b6478}
.recent svg{width:13px;height:13px;stroke:#2563eb;fill:none;stroke-width:2;stroke-linecap:round}
</style>
<div class="w">
 <div class="panel">
  <div class="search on"><span>🔍 home</span><kbd>⌘K</kbd></div>
  <div class="tabs"><i class="on">全部</i><i>箭头</i><i>通讯</i><i>媒体</i><i>系统</i></div>
  <div class="grid" id="g"></div>
  <div class="foot"><span class="recent">最近使用 <svg viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg> home.svg</span><b>已复制 home.svg ✓</b></div>
 </div>
</div>
<script>
(function(){
 var P={menu:'M4 7h16M4 12h16M4 17h16',search:'M18 18l3.5 3.5',home:'M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z',user:'M4 20c0-4 3.6-6 8-6s8 2 8 6',heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',star:'M12 3l2.7 5.6 6.3.9-4.5 4.3 1 6.2L12 17l-5.5 3 1-6.2L3 9.5l6.3-.9z',bell:'M6 16V11a6 6 0 1 1 12 0v5l2 2H4z',mail:'M3 7l9 6 9-6',download:'M12 4v11M7.5 11.5L12 16l4.5-4.5M5 20h14',play:'M8 5l11 7-11 7z',check:'M4.5 12.5l5 5 10-11',settings:'M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',plus:'M12 5v14M5 12h14',close:'M6 6l12 12M18 6L6 18',arrow:'M5 12h14M13 6l6 6-6 6',clock:'M12 7v5l3 2',lock:'M6 11h12v9H6zM8 11V8a4 4 0 0 1 8 0v3',camera:'M4 8h4l2-2h4l2 2h4v11H4z',image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4',file:'M6 3h8l4 4v14H6zM14 3v4h4',folder:'M3 6h6l2 2h10v10H3z',trash:'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',edit:'M4 20l4-1 11-11-3-3L5 16z',wifi:'M4 9c4.5-4 11.5-4 16 0M7 12.5c2.8-2.5 7.2-2.5 10 0M10 16c1.2-1 2.8-1 4 0'};
 var N={menu:'menu',search:'search',home:'home',user:'user',heart:'heart',star:'star',bell:'bell',mail:'mail',download:'download',play:'play',check:'check',settings:'settings',plus:'plus',close:'close',arrow:'arrow',clock:'clock',lock:'lock',camera:'camera',image:'image',file:'file',folder:'folder',trash:'trash',edit:'edit',wifi:'wifi'};
 var g=document.getElementById('g'),h='';
 Object.keys(P).forEach(function(k,i){
  var extra='';
  if(k==='search')extra='<circle cx="11" cy="11" r="6"/>';
  if(k==='user')extra='<circle cx="12" cy="8" r="4"/>';
  if(k==='settings')extra='<circle cx="12" cy="12" r="3"/>';
  if(k==='clock')extra='<circle cx="12" cy="12" r="9"/>';
  if(k==='lock')extra='';
  if(k==='camera')extra='<circle cx="12" cy="13.5" r="3"/>';
  if(k==='folder')extra='';
  h+='<div class="g'+(k==='home'?' on':'')+'"><svg viewBox="0 0 24 24">'+extra+'<path d="'+P[k]+'"/></svg></div>';
 });
 g.innerHTML=h;
})();
</script>`,

  'icon-04': `
<style>
.w{height:100%;background:#0b1020;font-family:"Microsoft YaHei",sans-serif;display:flex;align-items:center;justify-content:center;position:relative}
.box{width:600px;height:326px;border-radius:14px;overflow:hidden;display:flex;box-shadow:0 24px 50px -20px rgba(0,0,0,.6)}
.code{width:318px;background:#0d1117;padding:14px 16px;font-family:Consolas,"Cascadia Mono",monospace;font-size:10px;line-height:1.85;color:#c9d1d9;flex:none;position:relative}
.code .bar{display:flex;gap:5px;margin-bottom:9px}
.code .bar i{width:8px;height:8px;border-radius:50%;background:#ff5f56;display:inline-block}
.code .bar i:nth-child(2){background:#ffbd2e}.code .bar i:nth-child(3){background:#27c93f}
.tag{color:#7ee787}.att{color:#79c0ff}.str{color:#a5d6ff}.dim{color:#6e7681}.fn{color:#d2a8ff}
.demo{flex:1;background:#fff;padding:14px 16px;display:flex;flex-direction:column}
.demo h4{margin:0 0 6px;font-size:9px;color:#8b93a6;font-family:Consolas,monospace;font-weight:500;letter-spacing:.08em}
.row{display:flex;gap:16px;align-items:center;margin-bottom:8px}
.row svg{stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.sizes{display:flex;gap:12px;align-items:flex-end;margin-top:auto;padding-top:8px;border-top:1px solid #eef0f4;color:#1f2937}
.sizes svg{stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
</style>
<div class="w">
 <div class="box">
  <div class="code">
   <div class="bar"><i></i><i></i><i></i><span class="dim" style="margin-left:6px">icons.html</span></div>
   <div><span class="tag">&lt;ui-icon</span> <span class="att">name</span>=<span class="str">"star"</span><span class="tag">&gt;&lt;/ui-icon&gt;</span></div>
   <div><span class="tag">&lt;ui-icon</span> <span class="att">name</span>=<span class="str">"heart"</span> <span class="att">size</span>=<span class="str">"32"</span> <span class="att">color</span>=<span class="str">"#f97316"</span><span class="tag">&gt;&lt;/ui-icon&gt;</span></div>
   <div><span class="tag">&lt;ui-icon</span> <span class="att">name</span>=<span class="str">"check"</span> <span class="att">stroke</span>=<span class="str">"1.5"</span><span class="tag">&gt;&lt;/ui-icon&gt;</span></div>
   <div class="dim" style="margin-top:8px">// customElements.define</div>
   <div><span class="fn">class</span> <span class="tag">UiIcon</span> <span class="fn">extends</span> HTMLElement {</div>
   <div style="padding-left:10px"><span class="fn">static get</span> observedAttributes() {</div>
   <div style="padding-left:22px"><span class="fn">return</span> [<span class="str">'name'</span>,<span class="str">'size'</span>,<span class="str">'color'</span>,<span class="str">'stroke'</span>]</div>
   <div style="padding-left:10px">}</div>
   <div>}</div>
   <div class="dim" style="margin-top:8px">// 10 个图标 · 1 个组件 · 任意尺寸</div>
  </div>
  <div class="demo">
   <h4>PREVIEW · 渲染结果</h4>
   <div class="row"><svg width="24" height="24" viewBox="0 0 24 24" style="color:#1f2937"><path d="M12 3l2.7 5.6 6.3.9-4.5 4.3 1 6.2L12 17l-5.5 3 1-6.2L3 9.5l6.3-.9z"/></svg><span style="font-size:9px;color:#6b7280;font-family:Consolas,monospace">name="star" size="24"</span></div>
   <div class="row"><svg width="32" height="32" viewBox="0 0 24 24" style="color:#f97316"><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></svg><span style="font-size:9px;color:#6b7280;font-family:Consolas,monospace">name="heart" size="32" color="#f97316"</span></div>
   <div class="row"><svg width="24" height="24" viewBox="0 0 24 24" style="color:#16a34a;stroke-width:1.5"><path d="M4.5 12.5l5 5 10-11"/></svg><span style="font-size:9px;color:#6b7280;font-family:Consolas,monospace">name="check" stroke="1.5"</span></div>
   <div class="sizes">
    <svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
    <svg width="16" height="16" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
    <svg width="20" height="20" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
    <svg width="24" height="24" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
    <svg width="32" height="32" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
    <svg width="48" height="48" viewBox="0 0 24 24"><path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/></svg>
   </div>
  </div>
 </div>
</div>`,

  'icon-05': `
<style>
.w{height:100%;background:#f1f3f8;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#1f2937;padding:20px 30px;display:flex;flex-direction:column;overflow:hidden}
.head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:12px}
.head h1{margin:0;font-size:17px}
.head span{font-family:Consolas,monospace;font-size:9px;color:#8b93a6}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;flex:1}
.item{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:#fff;border-radius:16px;box-shadow:0 10px 24px -18px rgba(15,23,42,.4)}
.ic{width:88px;height:88px;border-radius:24px;position:relative;display:flex;align-items:center;justify-content:center;font-size:40px;overflow:hidden;box-shadow:0 14px 26px -10px var(--sh);transition:transform .2s ease,box-shadow .2s ease;cursor:pointer}
.ic:hover{transform:translateY(-4px) scale(1.04);box-shadow:0 20px 34px -12px var(--sh)}
.ic:before{content:"";position:absolute;inset:0;background:linear-gradient(150deg,rgba(255,255,255,.42),rgba(255,255,255,0) 55%)}
.ic:after{content:"";position:absolute;left:0;right:0;bottom:0;height:26px;background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.16))}
.ic span{position:relative;z-index:1;filter:drop-shadow(0 3px 4px rgba(0,0,0,.18))}
.a{background:linear-gradient(150deg,#ff9a5a,#ff5a8a);--sh:rgba(255,90,138,.55)}
.b{background:linear-gradient(150deg,#8b5cf6,#3b82f6);--sh:rgba(99,102,241,.55)}
.c{background:linear-gradient(150deg,#fbbf24,#f59e0b);--sh:rgba(245,158,11,.55)}
.d{background:linear-gradient(150deg,#38bdf8,#0ea5e9);--sh:rgba(14,165,233,.55)}
.e{background:linear-gradient(150deg,#34d399,#10b981);--sh:rgba(16,185,129,.55)}
.f{background:linear-gradient(150deg,#f472b6,#ec4899);--sh:rgba(236,72,153,.55)}
.item b{font-size:9.5px;font-weight:600}
.item small{font-size:8px;color:#8b93a6;font-family:Consolas,monospace}
</style>
<div class="w">
 <div class="head"><h1>App 图标组件 · 渐变底 + 高光 + 同色投影</h1><span>96px · radius 24 · ::before 高光 · ::after 内阴影</span></div>
 <div class="grid">
  <div class="item"><div class="ic a"><span>📷</span></div><b>相机</b><small>#ff9a5a → #ff5a8a</small></div>
  <div class="item"><div class="ic b"><span>🎵</span></div><b>音乐</b><small>#8b5cf6 → #3b82f6</small></div>
  <div class="item"><div class="ic c"><span>📒</span></div><b>笔记</b><small>#fbbf24 → #f59e0b</small></div>
  <div class="item"><div class="ic d"><span>⛅</span></div><b>天气</b><small>#38bdf8 → #0ea5e9</small></div>
  <div class="item"><div class="ic e"><span>✅</span></div><b>日历</b><small>#34d399 → #10b981</small></div>
  <div class="item"><div class="ic f"><span>💳</span></div><b>钱包</b><small>#f472b6 → #ec4899</small></div>
 </div>
</div>`
};