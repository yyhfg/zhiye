// 预览页源码 K：实用代码（util-01 ~ util-12）
// 640×400 视口，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 实用代码 utility ============ */

  'util-01': `
<style>
.w{height:100%;background:#f7f5f0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:"Microsoft YaHei",system-ui,sans-serif;position:relative;overflow:hidden}
.card{width:440px;background:#fff;border-radius:16px;padding:14px 16px 16px;box-shadow:0 20px 44px -24px rgba(30,20,80,.35);border:1px solid #ece7f6}
.ttl{font-size:12px;font-weight:700;color:#1d1a15;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center}
.ttl em{font-style:normal;font-size:9.5px;color:#8b8476;font-weight:400}
.code{position:relative;background:#0f1220;border-radius:12px;padding:13px 14px;font-family:Consolas,"Courier New",monospace;font-size:10.5px;line-height:1.85;color:#cfd6f5;white-space:pre;overflow:hidden}
.code .p{color:#7ee787}.code .c{color:#5c668a}.code .s{color:#a5f3b0}
.mini{position:absolute;right:10px;top:10px;height:24px;padding:0 9px;border-radius:8px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.07);color:#cfd6f5;font-size:10px;cursor:pointer;font-family:"Microsoft YaHei",sans-serif}
.mini:hover{background:rgba(255,255,255,.16)}
.big{margin-top:14px;height:44px;width:100%;border:0;border-radius:12px;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;font-size:14px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 14px 26px -12px rgba(109,59,245,.7);transition:filter .16s,background .2s}
.big:hover{filter:brightness(1.08)}
.big.ok{background:#0f9d76;box-shadow:0 12px 24px -12px rgba(15,157,118,.8)}
.big.bad{background:#e5484d}
.toast{position:absolute;left:50%;bottom:20px;transform:translate(-50%,20px);opacity:0;background:#17141f;color:#fff;font-size:11.5px;padding:8px 16px;border-radius:99px;transition:all .25s;pointer-events:none;white-space:nowrap}
.toast.on{opacity:1;transform:translate(-50%,0)}
</style>
<div class="w">
 <div class="card">
  <div class="ttl"><span>npm 快速开始</span><em>右上角小按钮也能复制</em></div>
  <div class="code"><button class="mini" id="m1" type="button">复制</button><span class="p">$</span> npm install zhiye-cli
<span class="c"># 或直接跑一条命令</span>
<span class="p">$</span> npx zhiye build --out <span class="s">dist</span>
<span class="c"># 已复制到剪贴板，可粘贴给 AI</span></div>
  <button class="big" id="b1" type="button">📋 复制全部内容</button>
 </div>
 <div class="toast" id="toast">已复制到剪贴板</div>
</div>
<script>
(function(){
  var text = ['$ npm install zhiye-cli','$ npx zhiye build --out dist'].join('\\n');
  function fallback(t){
    try{
      var ta=document.createElement('textarea'); ta.value=t; ta.style.cssText='position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.focus(); ta.select(); var ok=document.execCommand('copy'); ta.remove(); return ok;
    }catch(e){ return false; }
  }
  function copyText(t){
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(t).then(function(){return true;}, function(){return fallback(t);});
    }
    return Promise.resolve(fallback(t));
  }
  var toast=document.getElementById('toast'), timer;
  function show(msg){ toast.textContent=msg; toast.classList.add('on'); clearTimeout(timer); timer=setTimeout(function(){toast.classList.remove('on');},1500); }
  var b1=document.getElementById('b1');
  b1.addEventListener('click', function(){
    copyText(text).then(function(ok){
      if (ok) { b1.classList.add('ok'); b1.textContent='已复制 ✓'; show('已复制到剪贴板');
        setTimeout(function(){ b1.classList.remove('ok'); b1.textContent='📋 复制全部内容'; }, 1500); }
      else { b1.classList.add('bad'); b1.textContent='复制失败'; show('请手动选中文字复制');
        setTimeout(function(){ b1.classList.remove('bad'); b1.textContent='📋 复制全部内容'; }, 1500); }
    });
  });
  document.getElementById('m1').addEventListener('click', function(){
    copyText(text).then(function(ok){ show(ok ? '已复制到剪贴板' : '请手动选中文字复制'); });
  });
})();
</script>`,

  'util-02': `
<style>
.w{height:100%;background:#f7f5f0;padding:18px 26px;font-family:"Microsoft YaHei",system-ui,sans-serif;position:relative;overflow:hidden}
h3{margin:0 0 10px;font-size:14px;color:#1d1a15}
.sbox{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;background:#fff;border:1.5px solid #e3ddf0;border-radius:11px;margin-bottom:12px;font-size:13px}
.sbox input{flex:1;border:0;outline:0;font-size:12.5px;background:transparent;color:#1d1a15}
.panels{display:flex;gap:12px}
.p{flex:1;background:#fff;border-radius:12px;padding:10px 13px;border:1.5px solid #ece7f6;min-width:0}
.p b{display:block;font-size:11px;color:#5b554a;font-weight:600;margin-bottom:2px}
.p .n{font-size:26px;font-weight:800;color:#6d3bf5;line-height:1.25;font-family:Consolas,monospace}
.p.blue .n{color:#2563eb}
.p .u{font-size:10px;color:#8b8476;margin-left:4px}
.p .r{font-size:10px;color:#8b8476;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.axis{position:relative;height:26px;margin-top:12px;background:#fff;border-radius:8px;border:1px solid #ece7f6;overflow:hidden}
.axis .dot{position:absolute;top:10px;width:6px;height:6px;border-radius:50%;background:#6d3bf5}
.axis .dot.b{background:#2563eb;top:12px;width:5px;height:5px}
.note{display:flex;gap:10px;margin-top:12px}
.note div{flex:1;font-size:10px;color:#5b554a;line-height:1.6;background:#fff;border-radius:10px;padding:8px 10px;border:1px solid #ece7f6}
.note b{color:#1d1a15}
</style>
<div class="w">
 <h3>搜索框 · 防抖 vs 节流（都是 300ms）</h3>
 <div class="sbox"><span>🔍</span><input id="q" placeholder="快速输入：苹果" autocomplete="off"></div>
 <div class="panels">
  <div class="p"><b>⏱ 防抖 300ms</b><span class="n" id="nd">0</span><span class="u">次请求</span><div class="r" id="rd">停止输入后才发请求…</div></div>
  <div class="p blue"><b>⏳ 节流 300ms</b><span class="n" id="nt">0</span><span class="u">次请求</span><div class="r" id="rt">每 300ms 最多发一次…</div></div>
 </div>
 <div class="axis" id="axis"></div>
 <div class="note"><div><b>防抖</b>：停止输入 300ms 后才执行，连续打字只发 1 次 → 搜索框、表单校验</div><div><b>节流</b>：固定间隔最多执行 1 次 → 滚动、resize、拖拽</div></div>
</div>
<script>
(function(){
  var data=['苹果 iPhone 新品发布','苹果派的做法大全','苹果官网首页设计','安卓与苹果对比','苹果 AirPods 降噪','苹果笔记本 17 英寸','苹果 Vision Pro','苹果开发者大会','苹果 Watch 表带','苹果电池保养'];
  function debounce(fn,d){var t;function w(){var a=arguments,s=this;clearTimeout(t);t=setTimeout(function(){fn.apply(s,a);},d);}w.cancel=function(){clearTimeout(t);};return w;}
  function throttle(fn,d){var last=0;return function(){var now=Date.now();if(now-last>=d){last=now;fn.apply(this,arguments);}};}
  var nd=document.getElementById('nd'),nt=document.getElementById('nt'),rd=document.getElementById('rd'),rt=document.getElementById('rt'),ax=document.getElementById('axis');
  var cd=0,ct=0;
  function dots(cls){
    var e=document.createElement('span');e.className='dot'+(cls?' b':'');ax.appendChild(e);
    if(ax.children.length>25)ax.removeChild(ax.firstChild);
    var i=0;Array.prototype.forEach.call(ax.children,function(c){c.style.left=(4+i*22)+'px';i++;});
  }
  function run(which,kw){
    var hit=data.filter(function(s){return kw&&s.indexOf(kw)>-1;}).slice(0,2);
    var txt=kw?(hit.length?'最近：'+hit.join(' / '):'『'+kw+'』无结果'):'等待输入…';
    if(which==='d'){cd++;nd.textContent=cd;rd.textContent=txt;dots(false);}
    else{ct++;nt.textContent=ct;rt.textContent=txt;dots(true);}
  }
  var q=document.getElementById('q');
  var dd=debounce(function(){run('d',q.value.trim());},300);
  var tt=throttle(function(){run('t',q.value.trim());},300);
  q.addEventListener('input',function(){dd();tt();});
})();
</script>`,

  'util-03': `
<style>
.w{height:100%;background:#f7f5f0;padding:18px 22px;font-family:"Microsoft YaHei",system-ui,sans-serif;display:flex;gap:14px;overflow:hidden}
.col{width:206px;display:flex;flex-direction:column;gap:10px}
.box{background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 14px 30px -20px rgba(30,20,80,.35);border:1px solid #ece7f6}
.lot{flex:1;display:flex;flex-direction:column;justify-content:center}
.lot h4{margin:0 0 3px;font-size:15px;color:#1d1a15}
.lot p{margin:0 0 10px;font-size:10px;color:#8b8476;line-height:1.5}
.gift{height:40px;border-radius:11px;border:0;width:100%;background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 12px 22px -12px rgba(109,59,245,.7);transition:filter .16s}
.gift:hover{filter:brightness(1.08)}
.gift:disabled{background:#dcd8e8;color:#8b8476;box-shadow:none;cursor:default}
.row{display:flex;gap:6px}
.row input{flex:1;min-width:0;height:32px;border-radius:9px;border:1.5px solid #e3ddf0;padding:0 9px;font-size:11px;outline:0}
.row button{height:32px;padding:0 11px;border-radius:9px;border:0;background:#1d1a15;color:#fff;font-size:11px;cursor:pointer;font-weight:600}
.tbl{flex:1;min-width:0;display:flex;flex-direction:column}
.tbl .hd{font-size:11.5px;font-weight:700;color:#1d1a15;margin-bottom:6px;display:flex;justify-content:space-between}
.tbl .hd em{font-style:normal;font-size:9.5px;color:#8b8476;font-weight:400;font-family:Consolas,monospace}
.tbl table{width:100%;border-collapse:collapse;table-layout:fixed}
.tbl th{text-align:left;color:#8b8476;font-weight:600;padding:4px 4px;border-bottom:1px solid #ece7f6;font-size:9.5px}
.tbl td{padding:5px 4px;border-bottom:1px dashed #efeaf7;color:#3a3644;font-size:10.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tbl td.mono{font-family:Consolas,monospace;color:#6d3bf5}
.tbl .del{color:#c22e79;cursor:pointer;border:0;background:none;font-size:10px;padding:0}
</style>
<div class="w">
 <div class="col">
  <div class="box lot">
   <h4>🎁 每日福利</h4>
   <p>点一下写入 10 秒过期的记录，过期自动失效</p>
   <button class="gift" id="claim" type="button">领取今日福利</button>
  </div>
  <div class="box">
   <div class="row"><input id="k" placeholder="自定义 key" value="theme"><button id="save" type="button">保存</button></div>
   <div style="font-size:9px;color:#8b8476;margin-top:6px">自动加 app: 前缀 · 不过期 · JSON 序列化</div>
  </div>
 </div>
 <div class="box tbl">
  <div class="hd"><span>localStorage</span><em>只列出 app: 开头的键</em></div>
  <table><colgroup><col style="width:64px"><col style="width:112px"><col style="width:44px"><col style="width:34px"></colgroup>
  <thead><tr><th>Key</th><th>值</th><th>剩余</th><th></th></tr></thead><tbody id="tb"></tbody></table>
 </div>
</div>
<script>
(function(){
  var P='app:';
  var storage={
    set:function(k,v,ttl){try{localStorage.setItem(P+k,JSON.stringify({v:v,e:ttl?Date.now()+ttl*1000:null}));}catch(e){}},
    get:function(k,d){try{var r=localStorage.getItem(P+k);if(!r)return d;var o=JSON.parse(r);if(o.e&&o.e<=Date.now()){localStorage.removeItem(P+k);return d;}return o.v;}catch(e){return d;}},
    remove:function(k){try{localStorage.removeItem(P+k);}catch(e){}},
    list:function(){var out=[];try{for(var i=0;i<localStorage.length;i++){var key=localStorage.key(i);if(key&&key.indexOf(P)===0){var o=JSON.parse(localStorage.getItem(key));out.push({k:key.slice(P.length),v:o.v,e:o.e});}}}catch(e){}return out;}
  };
  var claim=document.getElementById('claim'),tb=document.getElementById('tb'),k=document.getElementById('k');
  function render(){
    var rows=storage.list();
    if(!rows.length){tb.innerHTML='<tr><td colspan="4" style="color:#8b8476">还没有数据，点左边按钮写一条</td></tr>';return;}
    tb.innerHTML=rows.map(function(r){var left=r.e?Math.max(0,Math.ceil((r.e-Date.now())/1000))+'s':'-';var v=typeof r.v==='string'?r.v:JSON.stringify(r.v);return '<tr><td class="mono">'+r.k+'</td><td>'+v.slice(0,16)+'</td><td>'+left+'</td><td><button class="del" data-k="'+r.k+'">删</button></td></tr>';}).join('');
  }
  function refreshBtn(){
    var e=storage.get('daily',0);
    if(e){ var sec=Math.max(0,Math.ceil((e-Date.now())/1000)); if(sec<=0){storage.remove('daily'); claim.disabled=false; claim.textContent='领取今日福利'; return;} claim.disabled=true; claim.textContent=sec+'s 后可再领'; }
    else { claim.disabled=false; claim.textContent='领取今日福利'; }
  }
  claim.addEventListener('click',function(){storage.set('daily',{amount:'5 元券',at:new Date().toLocaleTimeString()},10);render();refreshBtn();});
  document.getElementById('save').addEventListener('click',function(){var key=k.value.trim();if(!key)return;storage.set(key,{saved:new Date().toLocaleTimeString(),note:'自定义保存'},0);render();});
  tb.addEventListener('click',function(e){var d=e.target.closest?e.target.closest('.del'):null;if(d){storage.remove(d.getAttribute('data-k'));render();}});
  storage.set('theme',{mode:'light',accent:'#6d3bf5'},0);
  render();refreshBtn();
  setInterval(function(){refreshBtn();render();},500);
})();
</script>`,

  'util-04': `
<style>
.w{height:100%;background:radial-gradient(420px 300px at 20% 0,rgba(94,234,212,.16),transparent 60%),linear-gradient(150deg,#0d1020,#171b33);display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden;color:#e6e9f5}
.card{width:430px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.13);border-radius:18px;padding:16px 20px 18px;box-shadow:0 24px 50px -20px rgba(0,0,0,.7)}
.lbl{font-size:9.5px;letter-spacing:.14em;color:#8b93b8;margin-bottom:6px}
.pw{display:flex;gap:8px;align-items:center;margin-bottom:12px}
.pw code{flex:1;min-width:0;font-family:Consolas,"Courier New",monospace;font-size:21px;letter-spacing:2px;color:#5eead4;background:rgba(0,0,0,.32);border-radius:11px;padding:10px 13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cp{height:44px;padding:0 12px;border-radius:11px;border:0;background:#5eead4;color:#052e2b;font-weight:800;font-size:12px;cursor:pointer;white-space:nowrap}
.row{display:flex;align-items:center;gap:10px;font-size:11.5px;color:#b9c0de;margin-bottom:10px}
.row input[type=range]{flex:1;accent-color:#5eead4}
.len{width:26px;text-align:right;font-family:Consolas,monospace;color:#5eead4;font-weight:700}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:12px}
.opt{display:flex;align-items:center;justify-content:space-between;font-size:11px;padding:6px 10px;border-radius:9px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);cursor:pointer;user-select:none}
.opt .sw{width:26px;height:15px;border-radius:99px;background:#3a4168;position:relative;transition:background .15s}
.opt .sw:after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:transform .15s}
.opt.on .sw{background:#5eead4}
.opt.on .sw:after{transform:translateX(11px)}
.bar{display:flex;gap:4px;margin-bottom:6px}
.bar i{flex:1;height:5px;border-radius:99px;background:rgba(255,255,255,.1)}
.bar i.s1{background:#ef4444}.bar i.s2{background:#f59e0b}.bar i.s3{background:#22c55e}.bar i.s4{background:#5eead4}
.st{display:flex;justify-content:space-between;font-size:10.5px;color:#8b93b8;margin-bottom:11px}
.st b{color:#e6e9f5}
.re{width:100%;height:36px;border-radius:11px;border:1px solid rgba(94,234,212,.4);background:rgba(94,234,212,.12);color:#5eead4;font-size:12.5px;font-weight:700;cursor:pointer}
</style>
<div class="w">
 <div class="card">
  <div class="lbl">YOUR NEW PASSWORD</div>
  <div class="pw"><code id="pw">k8#Pz2!vQm4@xR7&amp;</code><button class="cp" id="cp" type="button">📋 复制</button></div>
  <div class="row"><span>长度</span><input type="range" id="len" min="8" max="32" value="16"><span class="len" id="lenv">16</span></div>
  <div class="opts">
   <div class="opt on" data-set="upper"><span>A-Z 大写</span><span class="sw"></span></div>
   <div class="opt on" data-set="lower"><span>a-z 小写</span><span class="sw"></span></div>
   <div class="opt on" data-set="digit"><span>0-9 数字</span><span class="sw"></span></div>
   <div class="opt on" data-set="symbol"><span>!@# 符号</span><span class="sw"></span></div>
  </div>
  <div class="bar" id="bar"><i id="s1"></i><i id="s2"></i><i id="s3"></i><i id="s4"></i></div>
  <div class="st"><span>强度：<b id="grade">极强</b></span><span id="crack">约需 12.6 亿年才能暴力破解</span></div>
  <button class="re" id="re" type="button">✨ 重新生成</button>
 </div>
</div>
<script>
(function(){
  var sets={upper:'ABCDEFGHJKLMNPQRSTUVWXYZ',lower:'abcdefghijkmnopqrstuvwxyz',digit:'23456789',symbol:'!@#$%^&*-_=+?'};
  var on={upper:true,lower:true,digit:true,symbol:true};
  var pw=document.getElementById('pw'),len=document.getElementById('len'),lenv=document.getElementById('lenv'),grade=document.getElementById('grade'),crack=document.getElementById('crack');
  function rnd(n){var a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]%n;}
  function pick(str){return str.charAt(rnd(str.length));}
  function gen(){
    var L=+len.value, pool='', out=[];
    Object.keys(sets).forEach(function(k){ if(on[k]){pool+=sets[k]; out.push(pick(sets[k]));} });
    while(out.length<L) out.push(pick(pool));
    for(var i=out.length-1;i>0;i--){var j=rnd(i+1),t=out[i];out[i]=out[j];out[j]=t;}
    var s=out.join('');
    pw.textContent=s;
    var bits=L*Math.log(pool.length)/Math.LN2;
    var lvl=bits<45?1:bits<70?2:bits<100?3:4;
    var names=['','弱','中','强','极强'], cols=['','#ef4444','#f59e0b','#22c55e','#5eead4'];
    grade.textContent=names[lvl]; grade.style.color=cols[lvl];
    for(var k=1;k<=4;k++){document.getElementById('s'+k).className=k<=lvl?'s'+lvl:'';}
    var years=Math.pow(2,bits)/1e10/3.15e7;
    var txt=years>1e4?(years/1e8).toFixed(1)+' 亿年':years>1?Math.round(years)+' 年':years>1/365?Math.round(years*365)+' 天':'不到 1 天';
    crack.textContent='约需 '+txt+'才能暴力破解';
  }
  len.addEventListener('input',function(){lenv.textContent=len.value;gen();});
  document.querySelectorAll('.opt').forEach(function(o){
    o.addEventListener('click',function(){
      var k=o.getAttribute('data-set');
      var cnt=Object.keys(on).filter(function(x){return on[x];}).length;
      if(on[k]&&cnt<=1)return;
      on[k]=!on[k]; o.classList.toggle('on',on[k]); gen();
    });
  });
  document.getElementById('re').addEventListener('click',gen);
  document.getElementById('cp').addEventListener('click',function(){
    var b=this;
    function fb(){try{var ta=document.createElement('textarea');ta.value=pw.textContent;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true;}catch(e){return false;}}
    (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(pw.textContent).then(function(){return true;},fb):Promise.resolve(fb())).then(function(){b.textContent='已复制 ✓';setTimeout(function(){b.textContent='📋 复制';},1400);});
  });
  gen();
})();
</script>`,

  'util-05': `
<style>
.w{height:100%;background:#f7f5f0;padding:20px 26px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
h3{margin:0 0 10px;font-size:14px;color:#1d1a15}
.inp{display:flex;align-items:center;gap:8px;height:46px;padding:0 14px;background:#fff;border:1.5px solid #e3ddf0;border-radius:12px;margin-bottom:12px}
.inp span{font-size:17px;color:#b45309;font-weight:700}
.inp input{flex:1;border:0;outline:0;font-size:20px;font-weight:700;font-family:Consolas,monospace;color:#1d1a15;background:transparent;min-width:0}
.inp.err{border-color:#e5484d;background:#fff7f7}
.cards{display:flex;gap:10px}
.c{flex:1;background:#fff;border-radius:13px;border:1px solid #ece7f6;padding:11px 12px;min-width:0;position:relative;box-shadow:0 14px 28px -22px rgba(30,20,80,.35)}
.c small{display:block;font-size:9.5px;color:#8b8476;letter-spacing:.08em;margin-bottom:4px}
.c b{display:block;font-size:15px;color:#1d1a15;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:Consolas,monospace}
.c.rmb b{font-family:"Microsoft YaHei",sans-serif;font-size:13.5px;color:#b45309;white-space:normal;line-height:1.5;font-weight:700;min-height:40px}
.c .cp{position:absolute;right:8px;top:8px;font-size:9.5px;border:1px solid #e3ddf0;background:#fff;border-radius:7px;padding:2px 6px;cursor:pointer;color:#5b554a}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
.chip{font-size:11px;padding:5px 10px;border-radius:99px;background:#fff;border:1px solid #e3ddf0;color:#5b554a;cursor:pointer;font-family:Consolas,monospace}
.chip:hover{border-color:#f59e0b;color:#b45309}
.err{font-size:10.5px;color:#e5484d;margin-top:6px;display:none}
</style>
<div class="w">
 <h3>金额格式化 · 输入实时换算</h3>
 <div class="inp" id="box"><span>¥</span><input id="amt" value="16800.5" inputmode="decimal" autocomplete="off"></div>
 <div class="cards">
   <div class="c"><small>千分位</small><b id="r1">¥16,800.50</b></div>
   <div class="c rmb"><button class="cp" id="cp" type="button">复制</button><small>人民币大写</small><b id="r2">壹万陆仟捌佰元伍角整</b></div>
   <div class="c"><small>占比（/ 200000）</small><b id="r3">8.40%</b></div>
 </div>
 <div class="err" id="err">请输入有效数字</div>
 <div class="chips">
  <span class="chip">0.01</span><span class="chip">10</span><span class="chip">100</span><span class="chip">1000.1</span><span class="chip">16800.5</span><span class="chip">100800.05</span><span class="chip">1234567890.12</span>
 </div>
</div>
<script>
(function(){
  var DS='零壹贰叁肆伍陆柒捌玖', US=['','拾','佰','仟'], BIG=['','万','亿','万亿'];
  function toRMB(num){
    var cents=Math.round(Number(num)*100);
    if(!isFinite(cents))return '';
    if(cents===0)return '零元整';
    var neg=cents<0; cents=Math.abs(cents);
    var intPart=Math.floor(cents/100), dec=cents%100;
    var secs=[], t=intPart;
    while(t>0){secs.push(t%10000);t=Math.floor(t/10000);}
    var res='';
    for(var i=secs.length-1;i>=0;i--){
      var sec=secs[i]; if(sec===0)continue;
      var part='', zero=false;
      for(var p=3;p>=0;p--){
        var d=Math.floor(sec/Math.pow(10,p))%10;
        if(d===0){if(part)zero=true;}
        else{if(zero){part+='零';zero=false;}part+=DS[d]+US[p];}
      }
      if(res!==''&&sec<1000)part='零'+part;
      res+=part+BIG[i];
    }
    if(intPart===0)res='零';
    var out=res+'元';
    var jiao=Math.floor(dec/10), fen=dec%10;
    if(jiao===0&&fen===0)out+='整';
    else{
      if(jiao>0)out+=DS[jiao]+'角';
      if(fen>0){if(jiao===0)out+='零';out+=DS[fen]+'分';}
      else out+='整';
    }
    return (neg?'负':'')+out;
  }
  function formatMoney(v){
    var n=Number(v); if(!isFinite(n))return '';
    var s=Math.abs(n).toFixed(2), parts=s.split('.');
    parts[0]=parts[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g,',');
    return (n<0?'-':'')+parts.join('.');
  }
  function toPercent(p,t,d){var n=Number(p)/Number(t)*100;return isFinite(n)?n.toFixed(d)+'%':'';}
  var amt=document.getElementById('amt'),box=document.getElementById('box'),err=document.getElementById('err'),r1=document.getElementById('r1'),r2=document.getElementById('r2'),r3=document.getElementById('r3');
  function update(){
    var raw=amt.value.trim();
    var bad=raw===''||!/^-?\\d+(\\.\\d+)?$/.test(raw);
    box.classList.toggle('err',bad); err.style.display=bad?'block':'none';
    if(bad)return;
    r1.textContent='¥'+formatMoney(raw);
    r2.textContent=toRMB(raw);
    r3.textContent=toPercent(raw,200000,2);
  }
  amt.addEventListener('input',update);
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){amt.value=c.textContent;update();});});
  document.getElementById('cp').addEventListener('click',function(){var b=this;function fb(){try{var ta=document.createElement('textarea');ta.value=r2.textContent;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true;}catch(e){return false;}}(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(r2.textContent).then(function(){return true;},fb):Promise.resolve(fb())).then(function(){b.textContent='已复制 ✓';setTimeout(function(){b.textContent='复制';},1400);});});
  update();
})();
</script>`,

  'util-06': `
<style>
.w{height:100%;background:#f7f5f0;padding:16px 70px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
.head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.head h3{margin:0;font-size:13.5px;color:#1d1a15}
.head button{font-size:10.5px;padding:5px 10px;border-radius:8px;border:1px solid #e3ddf0;background:#fff;cursor:pointer;color:#5b554a}
.list{display:flex;flex-direction:column;gap:7px}
.item{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #ece7f6;border-radius:12px;padding:9px 12px;box-shadow:0 10px 22px -18px rgba(30,20,80,.4);cursor:grab;user-select:none;transition:box-shadow .12s}
.item:hover{box-shadow:0 12px 24px -14px rgba(109,59,245,.35)}
.item.drag{opacity:.4}
.item.over{border-color:#6d3bf5;box-shadow:0 0 0 2px rgba(109,59,245,.2)}
.hnd{color:#b6aecb;font-size:15px;letter-spacing:-2px;flex:none}
.num{width:22px;height:22px;border-radius:7px;background:#f0ecfb;color:#6d3bf5;font-weight:800;font-size:11px;display:grid;place-items:center;flex:none}
.txt{font-size:12px;color:#1d1a15;font-weight:600}
.tip{margin-top:9px;text-align:center;font-size:9.5px;color:#8b8476}
</style>
<div class="w">
 <div class="head"><h3>待办清单 · 拖动卡片排序（自动保存到 localStorage）</h3><button id="reset" type="button">重置顺序</button></div>
 <div class="list" id="list">
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">1</span><span class="txt">买咖啡豆</span></div>
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">2</span><span class="txt">写周报</span></div>
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">3</span><span class="txt">回复邮件</span></div>
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">4</span><span class="txt">订机票</span></div>
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">5</span><span class="txt">备份照片</span></div>
  <div class="item" draggable="true"><span class="hnd">⠿</span><span class="num">6</span><span class="txt">交水电费</span></div>
 </div>
 <div class="tip">按住卡片拖到别的位置松手 · 序号自动重排 · 刷新后顺序还在</div>
</div>
<script>
(function(){
  var list=document.getElementById('list');
  var dragging=null;
  function renumber(){Array.prototype.forEach.call(list.children,function(c,i){c.querySelector('.num').textContent=i+1;});}
  function save(){try{localStorage.setItem('app:todo-order',JSON.stringify(Array.prototype.map.call(list.children,function(c){return c.querySelector('.txt').textContent;})));}catch(e){}}
  list.addEventListener('dragstart',function(e){dragging=e.target.closest('.item');if(!dragging)return;dragging.classList.add('drag');try{e.dataTransfer.setData('text/plain','x');e.dataTransfer.effectAllowed='move';}catch(err){}});
  list.addEventListener('dragend',function(){if(dragging){dragging.classList.remove('drag');}Array.prototype.forEach.call(list.children,function(c){c.classList.remove('over');});dragging=null;renumber();save();});
  list.addEventListener('dragover',function(e){
    if(!dragging)return; e.preventDefault();
    var target=e.target.closest('.item');
    if(!target||target===dragging)return;
    var r=target.getBoundingClientRect();
    var after=e.clientY>r.top+r.height/2;
    if(after)list.insertBefore(dragging,target.nextSibling); else list.insertBefore(dragging,target);
  });
  list.addEventListener('drop',function(e){e.preventDefault();});
  document.getElementById('reset').addEventListener('click',function(){
    var names=['买咖啡豆','写周报','回复邮件','订机票','备份照片','交水电费'];
    Array.prototype.forEach.call(list.children,function(c,i){c.querySelector('.txt').textContent=names[i];});
    renumber();save();
  });
  try{var saved=JSON.parse(localStorage.getItem('app:todo-order')||'null');if(saved&&saved.length===6){Array.prototype.forEach.call(list.children,function(c,i){c.querySelector('.txt').textContent=saved[i];});}}catch(e){}
  renumber();
})();
</script>`,

  'util-07': `
<style>
.w{height:100%;background:#f7f5f0;padding:14px 18px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:8px;margin-bottom:10px}
.top b{font-size:13px;color:#1d1a15;margin-right:auto}
.tb{font-size:11px;padding:5px 11px;border-radius:8px;border:1px solid #e3ddf0;background:#fff;color:#3a3644;cursor:pointer}
.tb.pri{background:#6d3bf5;border-color:#6d3bf5;color:#fff}
.tb:hover{filter:brightness(1.05)}
select{font-size:11px;padding:5px 6px;border-radius:8px;border:1px solid #e3ddf0;background:#fff;color:#3a3644}
.cols{flex:1;display:flex;gap:10px;min-height:0}
.ta{flex:1;border-radius:12px;border:1.5px solid #e3ddf0;padding:10px 12px;font-family:Consolas,"Courier New",monospace;font-size:10.5px;line-height:1.7;resize:none;outline:0;background:#fff;color:#1d1a15}
.ta:focus{border-color:#6d3bf5}
pre{flex:1;margin:0;border-radius:12px;background:#0f1220;padding:10px 12px;overflow:auto;font-family:Consolas,"Courier New",monospace;font-size:10.5px;line-height:1.7;color:#cfd6f5;white-space:pre}
.k{color:#c4a6ff}.s{color:#a5f3b0}.d{color:#8ab4ff}.b{color:#ffb86b}
.stat{font-size:10px;color:#0f9d76;margin-top:8px;font-family:Consolas,monospace}
.errbar{display:none;margin-top:8px;font-size:10.5px;color:#c22e79;background:#fff0f6;border:1px solid #ffd0e2;border-radius:8px;padding:6px 10px}
</style>
<div class="w">
 <div class="top"><b>JSON 格式化</b>
  <select id="ind"><option value="2">2 空格</option><option value="4">4 空格</option><option value="tab">Tab</option></select>
  <button class="tb pri" id="fmt" type="button">格式化</button>
  <button class="tb" id="min" type="button">压缩</button>
  <button class="tb" id="cp" type="button">复制</button>
  <button class="tb" id="clr" type="button">清空</button>
 </div>
 <div class="cols">
  <textarea class="ta" id="ta" spellcheck="false">{"name":"织页","version":"1.3.0","open":true,"stars":120,"tags":["网页","提示词","免费"],"author":{"nick":"ZhiYe","contact":null},"items":[{"id":"util-07","ok":true},{"id":"util-08","ok":false}]}</textarea>
  <pre id="out"></pre>
 </div>
 <div class="stat" id="stat">✓ 合法 JSON · 字符 0 · 行 0 · 键 0</div>
 <div class="errbar" id="err"></div>
</div>
<script>
(function(){
  var ta=document.getElementById('ta'),out=document.getElementById('out'),err=document.getElementById('err'),stat=document.getElementById('stat'),ind=document.getElementById('ind');
  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  function paint(v,level,pad){
    var t=typeof v;
    if(v===null)return '<span class="b">null</span>';
    if(t==='string')return '<span class="s">"'+esc(v)+'"</span>';
    if(t==='number')return '<span class="d">'+v+'</span>';
    if(t==='boolean')return '<span class="b">'+v+'</span>';
    var p=new Array(level+1).join(pad), NL=String.fromCharCode(10);
    if(Array.isArray(v)){
      if(!v.length)return '[]';
      return '['+NL+v.map(function(x){return p+pad+paint(x,level+1,pad);}).join(','+NL)+NL+p+']';
    }
    var ks=Object.keys(v);
    if(!ks.length)return '{}';
    return '{'+NL+ks.map(function(k){return p+pad+'<span class="k">"'+esc(k)+'"</span>: '+paint(v[k],level+1,pad);}).join(','+NL)+NL+p+'}';
  }
  function countKeys(o){var n=0;if(o&&typeof o==='object'){Object.keys(o).forEach(function(k){n++;n+=countKeys(o[k]);});}return n;}
  function fmt(minify){
    err.style.display='none';
    try{
      var v=JSON.parse(ta.value);
      if(minify){out.textContent=JSON.stringify(v);}
      else{
        var pad=ind.value==='tab'?'  ':new Array(Number(ind.value)+1).join(' ');
        out.innerHTML=paint(v,0,pad);
      }
      stat.style.color='#0f9d76';
      stat.textContent='✓ 合法 JSON · 字符 '+ta.value.length+' · 键 '+countKeys(v);
    }catch(e){
      stat.style.color='#c22e79'; stat.textContent='✗ 不是合法 JSON';
      err.style.display='block';
      var m=/position (\\d+)/.exec(e.message||''), msg=e.message||'解析失败';
      if(m){var pos=+m[1], pre=ta.value.slice(0,pos).split(String.fromCharCode(10)); err.textContent='第 '+(pre.length)+' 行第 '+(pre[pre.length-1].length+1)+' 列：'+msg;}
      else err.textContent=msg;
      out.innerHTML='<span style="color:#ff8f88">'+esc(msg)+'</span>';
    }
  }
  document.getElementById('fmt').addEventListener('click',function(){fmt(false);});
  document.getElementById('min').addEventListener('click',function(){fmt(true);});
  document.getElementById('clr').addEventListener('click',function(){ta.value='';out.innerHTML='';err.style.display='none';stat.textContent='';});
  document.getElementById('cp').addEventListener('click',function(){var b=this,txt=out.textContent;function fb(){try{var t=document.createElement('textarea');t.value=txt;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove();return true;}catch(e){return false;}}(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(txt).then(function(){return true;},fb):Promise.resolve(fb())).then(function(ok){if(ok){b.textContent='已复制 ✓';setTimeout(function(){b.textContent='复制';},1200);}});});
  fmt(false);
})();
</script>`,

  'util-08': `
<style>
.w{height:100%;background:#f7f5f0;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
.cal{width:390px;background:#fff;border-radius:18px;padding:14px 16px 12px;box-shadow:0 22px 46px -24px rgba(30,20,80,.4);border:1px solid #ece7f6}
.bar{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.bar b{flex:1;text-align:center;font-size:15px;color:#1d1a15;letter-spacing:.02em}
.bar button{width:28px;height:28px;border-radius:8px;border:1px solid #e3ddf0;background:#fff;color:#5b554a;cursor:pointer;font-size:13px;line-height:1}
.bar .today{width:auto;padding:0 9px;font-size:10.5px;height:26px}
.wd{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;font-size:10px;color:#8b8476;margin-bottom:4px}
.wd span{padding:3px 0}
.wd span.we{color:#6d3bf5}
.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.day{height:34px;border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:12px;color:#1d1a15;cursor:pointer;position:relative}
.day:hover{background:#f3effd}
.day.other{color:#cfc9de}
.day.today{background:#6d3bf5;color:#fff;font-weight:700}
.day.sel{box-shadow:inset 0 0 0 2px #6d3bf5;color:#6d3bf5;font-weight:700}
.day.today.sel{box-shadow:inset 0 0 0 2px #6d3bf5,0 0 0 2px #d9cffb;color:#fff}
.day .dot{position:absolute;top:3px;right:5px;width:5px;height:5px;border-radius:50%;background:#ef4444}
.foot{margin-top:8px;text-align:center;font-size:10.5px;color:#8b8476}
.foot b{color:#6d3bf5}
</style>
<div class="w">
 <div class="cal">
  <div class="bar"><button id="prev" type="button">‹</button><b id="m">2026 年 12 月</b><button id="next" type="button">›</button><button class="today" id="today" type="button">今天</button></div>
  <div class="wd"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span class="we">六</span><span class="we">日</span></div>
  <div class="grid" id="grid"></div>
  <div class="foot" id="foot">已选：<b>2026-12-30 星期三</b></div>
 </div>
</div>
<script>
(function(){
  var grid=document.getElementById('grid'),m=document.getElementById('m'),foot=document.getElementById('foot');
  var today=new Date(2026,11,30);
  var view=new Date(2026,11,1), sel=new Date(2026,11,30);
  var fest={'2026-12-31':'跨年','2027-01-01':'元旦'};
  var wk=['日','一','二','三','四','五','六'];
  function key(d){return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
  function draw(){
    m.textContent=view.getFullYear()+' 年 '+(view.getMonth()+1)+' 月';
    var first=new Date(view.getFullYear(),view.getMonth(),1);
    var offset=(first.getDay()+6)%7;
    var start=new Date(first); start.setDate(1-offset);
    var html='';
    for(var i=0;i<42;i++){
      var d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);
      var cls='day';
      if(d.getMonth()!==view.getMonth())cls+=' other';
      if(key(d)===key(today))cls+=' today';
      if(key(d)===key(sel))cls+=' sel';
      html+='<div class="'+cls+'" data-k="'+key(d)+'">'+(fest[key(d)]?'<i class="dot"></i>':'')+d.getDate()+'</div>';
    }
    grid.innerHTML=html;
  }
  grid.addEventListener('click',function(e){
    var c=e.target.closest?e.target.closest('.day'):null;if(!c)return;
    var p=c.getAttribute('data-k').split('-');
    sel=new Date(+p[0],+p[1]-1,+p[2]);
    view=new Date(sel.getFullYear(),sel.getMonth(),1);
    draw();
    foot.innerHTML='已选：<b>'+key(sel)+' '+wk[sel.getDay()]+'</b>'+(fest[key(sel)]?' · '+fest[key(sel)]:'');
  });
  document.getElementById('prev').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()-1,1);draw();});
  document.getElementById('next').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()+1,1);draw();});
  document.getElementById('today').addEventListener('click',function(){view=new Date(today.getFullYear(),today.getMonth(),1);sel=new Date(today);draw();foot.innerHTML='已选：<b>'+key(sel)+' '+wk[sel.getDay()]+'</b>';});
  draw();
})();
</script>`,

  'util-09': `
<style>
.w{height:100%;background:#f7f5f0;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden;position:relative}
.scroll{height:100%;overflow-y:auto;padding:14px 0 22px}
.bar{display:flex;justify-content:space-between;width:440px;margin:0 auto 10px;font-size:10.5px;color:#8b8476}
.bar b{color:#6d3bf5;font-family:Consolas,monospace}
.list{width:440px;margin:0 auto;display:flex;flex-direction:column;gap:9px}
.card{display:flex;gap:12px;background:#fff;border-radius:14px;padding:9px;box-shadow:0 12px 26px -20px rgba(30,20,80,.4);border:1px solid #ece7f6}
.cov{width:72px;height:72px;border-radius:10px;flex:none;display:grid;place-items:center;color:#fff;font-weight:800;font-size:20px}
.card h4{margin:2px 0 4px;font-size:12.5px;color:#1d1a15}
.card p{margin:0;font-size:10.5px;color:#8b8476;line-height:1.55}
.card small{display:block;margin-top:4px;font-size:9.5px;color:#b6aecb}
.sk{display:flex;gap:12px;background:#fff;border-radius:14px;padding:9px;border:1px solid #ece7f6}
.sk i{display:block;border-radius:8px;background:linear-gradient(90deg,#eee9f7 25%,#f8f5fd 37%,#eee9f7 63%);background-size:400% 100%;animation:sh 1.2s infinite}
@keyframes sh{to{background-position:-400% 0}}
.end{text-align:center;font-size:10.5px;color:#b6aecb;padding:8px 0}
.top{position:absolute;right:16px;bottom:16px;width:36px;height:36px;border-radius:50%;background:#1d1a15;color:#fff;display:grid;place-items:center;font-size:15px;cursor:pointer;box-shadow:0 10px 20px -8px rgba(0,0,0,.4);border:0}
</style>
<div class="w">
 <div class="scroll" id="scroll">
  <div class="bar"><span>发现 · 灵感流</span><span>已加载 <b id="cnt">6</b> / 60 条</span></div>
  <div class="list" id="list"></div>
  <div class="end" id="end">↓ 继续往下滑，自动加载更多</div>
 </div>
 <button class="top" id="top" type="button" title="回到顶部">↑</button>
</div>
<script>
(function(){
  var scroll=document.getElementById('scroll'),list=document.getElementById('list'),end=document.getElementById('end'),cnt=document.getElementById('cnt');
  var grads=['linear-gradient(135deg,#6d3bf5,#c084fc)','linear-gradient(135deg,#f97316,#fbbf24)','linear-gradient(135deg,#0ea5e9,#22d3ee)','linear-gradient(135deg,#10b981,#34d399)','linear-gradient(135deg,#ec4899,#f472b6)','linear-gradient(135deg,#334155,#64748b)'];
  var icons=['✦','✎','☁','♫','♥','☺'];
  var total=60,loaded=0,loading=false,io=null;
  function card(i){
    return '<div class="card"><div class="cov" style="background:'+grads[i%6]+'">'+icons[i%6]+'</div><div><h4>灵感碎片 #'+(i+1)+'</h4><p>把今天看到的一句话、一个画面、一个想法收进来，慢慢就拼成了自己的东西。</p><small>2026-12-'+(1+(i%28))+' · 收藏 '+(37+i*13%90)+'</small></div></div>';
  }
  function skeleton(){
    return '<div class="sk"><i style="width:72px;height:72px"></i><div style="flex:1"><i style="width:60%;height:12px;margin:4px 0 8px"></i><i style="width:90%;height:10px;margin-bottom:6px"></i><i style="width:40%;height:10px"></i></div></div>';
  }
  function loadMore(){
    if(loading||loaded>=total)return;
    loading=true;
    var tmp=document.createElement('div'); tmp.innerHTML=skeleton()+skeleton();
    var frag=document.createDocumentFragment();
    while(tmp.firstChild)frag.appendChild(tmp.firstChild);
    list.appendChild(frag);
    setTimeout(function(){
      for(var i=loaded;i<loaded+6&&i<total;i++)list.appendChild(create(card(i)));
      loaded=Math.min(total,loaded+6);
      // 移除骨架
      list.querySelectorAll('.sk').forEach(function(s){s.remove();});
      cnt.textContent=loaded;
      loading=false;
      if(loaded>=total){end.textContent='— 已经到底啦 —'; if(io)io.disconnect();}
    },600);
  }
  function create(html){var d=document.createElement('div');d.innerHTML=html;return d.firstChild;}
  for(var i=0;i<6;i++)list.appendChild(create(card(i)));
  loaded=6;cnt.textContent=6;
  var sentinel=document.createElement('div');sentinel.style.height='1px';list.appendChild(sentinel);
  io=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)loadMore();});},{root:scroll,rootMargin:'200px'});
  io.observe(sentinel);
  document.getElementById('top').addEventListener('click',function(){scroll.scrollTo({top:0,behavior:'smooth'});});
})();
</script>`,

  'util-10': `
<style>
.w{height:100%;background:#f7f5f0;padding:14px 20px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
.drop{height:38px;border:1.5px dashed #c9bfe8;border-radius:11px;display:flex;align-items:center;justify-content:center;font-size:11px;color:#6d3bf5;cursor:pointer;background:#fbf9ff;margin-bottom:10px}
.drop.over{background:#f0eaff}
.ctrls{display:flex;align-items:center;gap:8px;font-size:10.5px;color:#5b554a;margin-bottom:10px;flex-wrap:wrap}
.ctrls input[type=range]{width:110px;accent-color:#6d3bf5}
.ctrls b{color:#6d3bf5;font-family:Consolas,monospace}
.seg{display:inline-flex;border:1px solid #e3ddf0;border-radius:8px;overflow:hidden}
.seg span{padding:3px 9px;background:#fff;cursor:pointer;font-size:10.5px}
.seg span.on{background:#6d3bf5;color:#fff}
.cmp{display:flex;gap:12px}
.pic{flex:1;background:#fff;border-radius:13px;border:1px solid #ece7f6;padding:9px 10px;min-width:0;box-shadow:0 14px 28px -22px rgba(30,20,80,.35)}
.pic small{display:block;font-size:9.5px;color:#8b8476;margin-bottom:5px;letter-spacing:.06em}
.ph{height:118px;border-radius:9px;background:#f1eef8;display:grid;place-items:center;overflow:hidden;margin-bottom:6px}
.ph canvas,.ph img{max-width:100%;max-height:100%;display:block}
.meta{font-size:10px;color:#5b554a;display:flex;justify-content:space-between;font-family:Consolas,monospace}
.save{color:#0f9d76;font-weight:800;font-size:11px}
.dl{margin-top:8px;height:32px;border-radius:9px;border:0;background:#1d1a15;color:#fff;font-size:11px;cursor:pointer;width:100%}
</style>
<div class="w">
 <div class="drop" id="drop">⬆ 点击或拖入图片（PNG / JPG / WebP），或者 <u id="demo">用示例图试试</u><input type="file" id="file" accept="image/*" hidden></div>
 <div class="ctrls"><span>质量</span><input type="range" id="q" min="10" max="95" value="70"><b id="qv">0.70</b><span>最大边 1920px</span><span class="seg"><span class="on">JPEG</span><span>WebP</span></span></div>
 <div class="cmp">
  <div class="pic"><small>原图</small><div class="ph" id="ph1"></div><div class="meta"><span id="n1">sample.png</span><span id="s1">—</span></div><div class="meta"><span id="d1">—</span><span></span></div></div>
  <div class="pic"><small>压缩后</small><div class="ph" id="ph2"></div><div class="meta"><span id="n2">sample.jpg</span><span id="s2">—</span></div><div class="meta"><span id="d2">—</span><span class="save" id="sv"></span></div><button class="dl" id="dl" type="button">⬇ 下载压缩后的图片</button></div>
 </div>
</div>
<script>
(function(){
  var q=document.getElementById('q'),qv=document.getElementById('qv');
  function kb(n){return n>1024*1024?(n/1048576).toFixed(2)+' MB':Math.round(n/1024)+' KB';}
  function demoFile(){
    var c=document.createElement('canvas');c.width=1600;c.height=1000;var x=c.getContext('2d');
    var g=x.createLinearGradient(0,0,1600,1000);g.addColorStop(0,'#6d3bf5');g.addColorStop(.5,'#e0428f');g.addColorStop(1,'#f59e0b');x.fillStyle=g;x.fillRect(0,0,1600,1000);
    for(var i=0;i<26;i++){x.fillStyle='rgba(255,255,255,'+(0.05+i%5*0.03)+')';x.beginPath();x.arc(200+((i*397)%1200),150+((i*263)%700),60+(i*31)%140,0,6.29);x.fill();}
    x.fillStyle='#fff';x.font='bold 84px sans-serif';x.fillText('SAMPLE 1600 × 1000',120,560);
    return new Promise(function(res){c.toBlob(function(b){res(new File([b],'sample.png',{type:'image/png'}));},'image/png');});
  }
  function readFile(f,ttl){
    return new Promise(function(res,rej){var fr=new FileReader();fr.onload=function(){var img=new Image();img.onload=function(){res({img:img,url:fr.result});};img.onerror=rej;img.src=fr.result;};fr.readAsDataURL(f);});
  }
  function compress(img,quality){
    var MAX=1920,w=img.naturalWidth,h=img.naturalHeight,sc=Math.min(1,MAX/Math.max(w,h));
    var c=document.createElement('canvas');c.width=Math.round(w*sc);c.height=Math.round(h*sc);
    var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0,c.width,c.height);
    return new Promise(function(res){c.toBlob(function(b){res({blob:b,w:c.width,h:c.height});},'image/jpeg',quality);});
  }
  var cur=null;
  function run(f){
    var qv=Number(q.value)/100;
    readFile(f).then(function(o){
      var ow=o.img.naturalWidth,oh=o.img.naturalHeight;
      document.getElementById('ph1').innerHTML='';var i1=o.img;i1.style.maxWidth='100%';i1.style.maxHeight='100%';document.getElementById('ph1').appendChild(i1);
      document.getElementById('n1').textContent=f.name;document.getElementById('s1').textContent=kb(f.size);
      document.getElementById('d1').textContent=ow+' × '+oh;
      return compress(o.img,qv).then(function(r){
        cur=r;
        document.getElementById('ph2').innerHTML='';var i2=new Image();i2.src=URL.createObjectURL(r.blob);i2.style.maxWidth='100%';i2.style.maxHeight='100%';document.getElementById('ph2').appendChild(i2);
        document.getElementById('n2').textContent=f.name.replace(/\\.\\w+$/,'')+'.jpg';document.getElementById('s2').textContent=kb(r.blob.size);
        document.getElementById('d2').textContent=r.w+' × '+r.h;
        document.getElementById('sv').textContent='节省 '+Math.max(0,Math.round((1-r.blob.size/f.size)*100))+'%';
      });
    });
  }
  var curFile=null;
  q.addEventListener('input',function(){qv.textContent=(Number(q.value)/100).toFixed(2);if(curFile)run(curFile);});
  var fileInput=document.getElementById('file');
  function handle(f){curFile=f;run(f);}
  document.getElementById('drop').addEventListener('click',function(e){ if(e.target.id!=='demo') fileInput.click(); });
  fileInput.addEventListener('change',function(){if(fileInput.files[0])handle(fileInput.files[0]);});
  document.getElementById('demo').addEventListener('click',function(){demoFile().then(handle);});
  document.getElementById('dl').addEventListener('click',function(){
    if(!cur||!cur.blob)return;var a=document.createElement('a');a.href=URL.createObjectURL(cur.blob);a.download='compressed.jpg';a.click();
  });
  demoFile().then(handle);
})();
</script>`,

  'util-11': `
<style>
.w{height:100%;background:#f7f5f0;padding:12px 20px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden;display:flex;flex-direction:column;align-items:center}
.head{display:flex;align-items:center;justify-content:space-between;width:100%;font-size:11px;color:#5b554a;margin-bottom:2px}
.head b{color:#c2410c}
.sw{display:flex;align-items:center;gap:6px;cursor:pointer;user-select:none}
.sw i{display:block;width:26px;height:15px;border-radius:99px;background:#d9d5e6;position:relative;transition:background .15s}
.sw i:after{content:"";position:absolute;left:2px;top:2px;width:11px;height:11px;border-radius:50%;background:#fff;transition:transform .15s}
.sw.on i{background:#f97316}.sw.on i:after{transform:translateX(11px)}
.stage{position:relative;width:300px;height:300px;margin-top:2px}
canvas{width:300px;height:300px;display:block;filter:drop-shadow(0 12px 22px rgba(180,83,9,.28))}
.pin{position:absolute;left:50%;top:-4px;margin-left:-8px;width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:16px solid #b91c1c;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3));z-index:3}
.go{position:absolute;left:50%;top:50%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe8d6);border:0;color:#b91c1c;font-size:19px;font-weight:900;box-shadow:0 6px 14px rgba(120,30,0,.35);cursor:pointer;z-index:4}
.go:disabled{color:#b6aecb;background:#f1eef8}
.res{position:absolute;inset:0;background:rgba(20,10,0,.45);display:none;align-items:center;justify-content:center;z-index:5;border-radius:10px}
.res.on{display:flex}
.rbox{background:#fff;border-radius:14px;padding:14px 22px;text-align:center;box-shadow:0 20px 40px -12px rgba(0,0,0,.4)}
.rbox b{display:block;font-size:20px;color:#b91c1c;margin-bottom:4px}
.rbox span{display:block;font-size:10.5px;color:#8b8476;margin-bottom:9px}
.rbox button{border:0;background:#f97316;color:#fff;font-weight:700;font-size:12px;border-radius:9px;padding:7px 14px;cursor:pointer}
</style>
<div class="w">
 <div class="head"><span>剩余机会：<b id="left">5</b> 次</span><span class="sw" id="norep"><i></i>不重复中奖</span></div>
 <div class="stage">
  <canvas id="cv" width="300" height="300"></canvas>
  <div class="pin"></div>
  <button class="go" id="go" type="button">抽奖</button>
  <div class="res" id="res"><div class="rbox"><b id="rt">一等奖</b><span id="rs">恭喜你！</span><button id="again" type="button">再抽一次</button></div></div>
 </div>
</div>
<script>
(function(){
  var cv=document.getElementById('cv'),x=cv.getContext('2d');
  var prizes=['一等奖','谢谢参与','二等奖','再来一次','三等奖','优惠券','谢谢参与','神秘周边'];
  var colors=['#e5484d','#f59e0b','#f59e0b','#10b981','#0ea5e9','#3b82f6','#8b5cf6','#ec4899'];
  var icons=['🏆','🍃','🥈','🔄','🥉','🎟️','🍃','🎁'];
  var rot=0, spinning=false, left=5, norep=false, won=[];
  function draw(){
    var n=prizes.length, R=150, seg=Math.PI*2/n;
    x.clearRect(0,0,300,300);
    for(var i=0;i<n;i++){
      var a0=rot+i*seg, a1=a0+seg;
      x.beginPath();x.moveTo(R,R);x.arc(R,R,R-4,a0,a1);x.closePath();
      var grey=norep&&won[i]&&[0,2,4].indexOf(i)>-1;
      x.fillStyle=grey?'#dcd8e8':colors[i];x.fill();
      x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
      x.save();x.translate(R,R);x.rotate(a0+seg/2);
      x.fillStyle=grey?'#a9a3bb':'#fff';x.font='bold 11px "Microsoft YaHei",sans-serif';x.textAlign='center';x.textBaseline='middle';
      x.fillText((grey?'已抽中':prizes[i]),R-58,0);
      x.restore();
    }
  }
  function pickIndex(){
    var cand=[];for(var i=0;i<prizes.length;i++){if(norep&&won[i]&&[0,2,4].indexOf(i)>-1)continue;cand.push(i);}
    return cand[Math.floor(Math.random()*cand.length)];
  }
  var go=document.getElementById('go'),res=document.getElementById('res'),rt=document.getElementById('rt'),rs=document.getElementById('rs'),again=document.getElementById('again'),leftEl=document.getElementById('left');
  function setLeft(){leftEl.textContent=left;go.disabled=left<=0;}
  go.addEventListener('click',function(){
    if(spinning||left<=0)return;
    left--;setLeft();spinning=true;go.disabled=true;
    var idx=pickIndex();
    var seg=360/prizes.length;
    var target=90-22.5-idx*seg; // 让该扇区中心对准顶部指针
    target=(target+3600)%360;
    var cur=rot*180/Math.PI%360; var delta=(target-cur+360)%360+360*(5+Math.floor(Math.random()*3));
    var start=rot, end=rot+delta*Math.PI/180, t0=performance.now(), dur=4000;
    function step(now){
      var p=Math.min(1,(now-t0)/dur), e=1-Math.pow(1-p,3);
      rot=start+(end-start)*e; draw();
      if(p<1)requestAnimationFrame(step);
      else{
        spinning=false;go.disabled=left<=0;
        if(norep&&[0,2,4].indexOf(idx)>-1)won[idx]=true;
        rt.textContent=icons[idx]+' '+prizes[idx];
        rs.textContent=prizes[idx].indexOf('谢谢')>-1?'差一点点，再来一次吧':'恭喜你！';
        res.classList.add('on');
      }
    }
    requestAnimationFrame(step);
  });
  again.addEventListener('click',function(){res.classList.remove('on');});
  document.getElementById('norep').addEventListener('click',function(){norep=!norep;this.classList.toggle('on',norep);draw();});
  draw();setLeft();
})();
</script>`,

  'util-12': `
<style>
.w{height:100%;background:#f7f5f0;padding:16px 24px;font-family:"Microsoft YaHei",system-ui,sans-serif;overflow:hidden}
.top{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.swatch{width:120px;height:64px;border-radius:14px;background:#6d3bf5;box-shadow:0 14px 28px -14px rgba(109,59,245,.7);flex:none;border:1px solid rgba(0,0,0,.06)}
.tcol{flex:1;min-width:0}
.tcol small{display:block;font-size:9.5px;color:#8b8476;letter-spacing:.08em;margin-bottom:4px}
.tin{display:flex;align-items:center;gap:8px}
.tin input[type=text]{width:110px;height:34px;border-radius:9px;border:1.5px solid #e3ddf0;font-family:Consolas,monospace;font-size:15px;font-weight:700;padding:0 9px;outline:0;color:#1d1a15}
.tin input[type=text].err{border-color:#e5484d;background:#fff7f7}
.tin input[type=color]{width:34px;height:34px;border:0;background:transparent;cursor:pointer}
.cards{display:flex;gap:10px;margin-bottom:10px}
.c{flex:1;background:#fff;border-radius:12px;border:1px solid #ece7f6;padding:8px 11px;min-width:0;position:relative}
.c small{display:block;font-size:9.5px;color:#8b8476;margin-bottom:2px}
.c b{font-family:Consolas,monospace;font-size:12.5px;color:#1d1a15;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c .cp{position:absolute;right:7px;top:7px;font-size:9px;border:1px solid #e3ddf0;border-radius:6px;padding:1px 5px;cursor:pointer;background:#fff;color:#5b554a}
.c .bad{display:inline-block;font-size:9.5px;padding:1px 6px;border-radius:99px;margin-right:4px;font-family:Consolas,monospace}
.bad.ok{background:#e7f8f1;color:#0f9d76}
.bad.no{background:#fff0f1;color:#c22e79}
.pal{display:flex;gap:8px}
.pal .sw2{flex:1;text-align:center;cursor:pointer}
.pal .sw2 i{display:block;height:34px;border-radius:9px;border:1px solid rgba(0,0,0,.06);margin-bottom:3px;transition:transform .12s}
.pal .sw2:hover i{transform:translateY(-2px)}
.pal .sw2 span{font-size:9px;font-family:Consolas,monospace;color:#5b554a}
</style>
<div class="w">
 <div class="top">
  <div class="swatch" id="sw"></div>
  <div class="tcol"><small>当前颜色 · 输入 HEX 或点右侧取色器</small>
   <div class="tin"><input type="text" id="hex" value="#6D3BF5" maxlength="7" spellcheck="false"><input type="color" id="pick" value="#6d3bf5"></div>
  </div>
 </div>
 <div class="cards">
  <div class="c"><small>RGB</small><b id="rgb">rgb(109, 59, 245)</b><button class="cp" type="button">复制</button></div>
  <div class="c"><small>HSL</small><b id="hsl">hsl(256, 90%, 60%)</b><button class="cp" type="button">复制</button></div>
  <div class="c"><small>对比度（WCAG AA）</small><div id="cc"></div></div>
 </div>
 <div class="c" style="flex:none"><small>自动配色板（5 档明度 + 1 个互补色，点击复制）</small><div class="pal" id="pal"></div></div>
</div>
<script>
(function(){
  function clamp(v){return Math.max(0,Math.min(255,v));}
  function hexToRgb(h){h=h.replace('#','');if(h.length===3)h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);var n=parseInt(h,16);return {r:(n>>16)&255,g:(n>>8)&255,b:n&255};}
  function rgbToHex(r,g,b){return '#'+[r,g,b].map(function(v){var s=clamp(Math.round(v)).toString(16);return s.length<2?'0'+s:s;}).join('').toUpperCase();}
  function rgbToHsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),h=0,s=0,l=(mx+mn)/2;
    if(mx!==mn){var d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h/=6;}
    return {h:Math.round(h*360),s:Math.round(s*100),l:Math.round(l*100)};}
  function hslToHex(h,s,l){s/=100;l/=100;var c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,r=0,g=0,b=0;
    if(h<60){r=c;g=x;}else if(h<120){r=x;g=c;}else if(h<180){g=c;b=x;}else if(h<240){g=x;b=c;}else if(h<300){r=x;b=c;}else{r=c;b=x;}
    return rgbToHex((r+m)*255,(g+m)*255,(b+m)*255);}
  function lum(hex){var c=hexToRgb(hex);function f(v){v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);}return 0.2126*f(c.r)+0.7152*f(c.g)+0.0722*f(c.b);}
  function contrast(a,b){var x=lum(a),y=lum(b);return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);}
  var sw=document.getElementById('sw'),hex=document.getElementById('hex'),pick=document.getElementById('pick'),rgbEl=document.getElementById('rgb'),hslEl=document.getElementById('hsl'),cc=document.getElementById('cc'),pal=document.getElementById('pal');
  var cur='#6D3BF5';
  function apply(h){
    cur=h;sw.style.background=h;pick.value=h.toLowerCase();hex.value=h;
    var c=hexToRgb(h),hsl=rgbToHsl(c.r,c.g,c.b);
    rgbEl.textContent='rgb('+c.r+', '+c.g+', '+c.b+')';
    hslEl.textContent='hsl('+hsl.h+', '+hsl.s+'%, '+hsl.l+'%)';
    var cw=contrast(h,'#ffffff'),cb=contrast(h,'#000000');
    cc.innerHTML='<span class="bad '+(cw>=4.5?'ok':'no')+'">白 '+(cw>=4.5?'✓':'✗')+'</span><span class="bad '+(cb>=4.5?'ok':'no')+'">黑 '+(cb>=4.5?'✓':'✗')+'</span><span style="font-size:10px;color:#8b8476;font-family:Consolas,monospace">'+cw.toFixed(1)+' / '+cb.toFixed(1)+'</span>';
    var lv=[86,72,58,44,30], cols=lv.map(function(l){return hslToHex(hsl.h,hsl.s,l);});
    cols.push(hslToHex((hsl.h+180)%360,hsl.s,hsl.l));
    pal.innerHTML=cols.map(function(x){return '<div class="sw2" data-h="'+x+'"><i style="background:'+x+'"></i><span>'+x+'</span></div>';}).join('');
  }
  hex.addEventListener('input',function(){
    var v=hex.value.trim();if(!/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v)){hex.classList.add('err');return;}
    hex.classList.remove('err');apply(v.toUpperCase());
  });
  pick.addEventListener('input',function(){hex.classList.remove('err');apply(pick.value.toUpperCase());});
  pal.addEventListener('click',function(e){var t=e.target.closest?e.target.closest('.sw2'):null;if(!t)return;var h=t.getAttribute('data-h');
    function fb(){try{var ta=document.createElement('textarea');ta.value=h;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true;}catch(err){return false;}}
    (navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h).then(function(){return true;},fb):Promise.resolve(fb())).then(function(){t.querySelector('span').textContent=h+' ✓';setTimeout(function(){apply(cur);},900);});
  });
  document.querySelectorAll('.c .cp').forEach(function(b){b.addEventListener('click',function(){var p=b.parentNode.querySelector('b').textContent;function fb(){try{var ta=document.createElement('textarea');ta.value=p;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true;}catch(er){return false;}}(navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(p).then(function(){return true;},fb):Promise.resolve(fb())).then(function(){b.textContent='已复制 ✓';setTimeout(function(){b.textContent='复制';},1100);});});});
  apply(cur);
})();
</script>`,

  /* ============ 老网站兼容封装 util-13 ============ */
  'util-13': `
<style>
button{background:#e11d48;color:#fff;border:0;border-radius:0;padding:9px 18px;font-family:Georgia,serif;font-size:13px;cursor:pointer}
.w{height:100%;background:#f7f5f0;position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif;color:#1d1a15;padding:18px 22px}
.head{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:10px}
.head b{font-size:15px}
.head small{display:block;font-size:10px;color:#8b8476;margin-top:3px}
.head code{font-family:Consolas,monospace;font-size:9.5px;color:#6d3bf5;background:#efeaff;border-radius:5px;padding:3px 7px}
.pan{display:flex;gap:12px;height:268px}
.old{flex:0 0 205px;background:#fff;border:1px dashed #d8d2c4;border-radius:12px;padding:12px}
.old .k{font-family:Consolas,monospace;font-size:9px;letter-spacing:.08em;color:#b91c1c;margin-bottom:8px}
.old .t{font-family:Georgia,serif;font-weight:900;font-size:23px;line-height:1.2;margin:0 0 10px;color:#111}
.old p{font-size:10px;color:#5b554a;line-height:1.7;margin:0 0 10px}
.old .lk{display:inline-block;color:#2563eb;text-decoration:underline;font-size:10.5px}
.zy-card{flex:1;background:#fff;border-radius:14px;padding:14px 16px;box-shadow:0 16px 36px -22px rgba(40,20,90,.4);border:1px solid #ece7f6;--zy-main:#6d3bf5;--zy-radius:10px;display:flex;flex-direction:column;gap:11px}
.zy-top{display:flex;justify-content:space-between;align-items:center}
.zy-top .k{font-family:Consolas,monospace;font-size:9px;letter-spacing:.08em;color:#6d3bf5}
.zy-badge{font-size:9px;background:#efeaff;color:#5a2ce0;border-radius:99px;padding:2px 8px}
.zy-btn{background:linear-gradient(120deg,#6d3bf5,#e0428f);color:#fff;border:0;border-radius:var(--zy-radius);padding:10px 18px;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer;box-shadow:0 8px 18px -8px rgba(109,59,245,.7);transition:transform .14s ease,box-shadow .14s ease,filter .14s ease;width:max-content}
.zy-btn:hover{transform:translateY(-2px);filter:brightness(1.08);box-shadow:0 12px 22px -8px rgba(109,59,245,.75)}
.zy-btn:active{transform:translateY(1px) scale(.97)}
.zy-btn:focus-visible{outline:3px solid rgba(109,59,245,.45);outline-offset:2px}
.zy-btn:disabled{background:#cfc9dd;color:#fff;cursor:not-allowed;box-shadow:none;transform:none;filter:none}
.zy-row{display:flex;gap:8px;align-items:center}
.zy-ghost{background:#fff;color:#5a2ce0;border:1px solid #d9cffb;border-radius:var(--zy-radius);padding:8px 12px;font-size:11px;font-family:inherit;cursor:pointer;transition:background .14s ease,transform .14s ease}
.zy-ghost:hover{background:#f4efff}
.zy-ghost:active{transform:scale(.96)}
.zy-ghost:focus-visible{outline:3px solid rgba(109,59,245,.45);outline-offset:2px}
.zy-in{width:100%;border:1px solid #ddd6ea;border-radius:var(--zy-radius);padding:9px 11px;font-family:inherit;font-size:11px;outline:none;transition:border-color .14s ease,box-shadow .14s ease}
.zy-in:focus{border-color:#6d3bf5;box-shadow:0 0 0 3px rgba(109,59,245,.2)}
.zy-res{font-size:10px;color:#5b554a;line-height:1.6}
.zy-res b{color:#6d3bf5}
.ft{position:absolute;left:22px;right:22px;bottom:12px;font-size:9px;color:#8b8476;letter-spacing:.06em;display:flex;justify-content:space-between}
</style>
<div class="w">
 <div class="head">
   <div><b>老网站兼容封装</b><small>同一段组件，贴进任何已有网站都不走样</small></div>
   <code>.zy-xxx { --zy-main: #6d3bf5 }</code>
 </div>
 <div class="pan">
   <div class="old">
     <div class="k">① 客户原来的老网站</div>
     <div class="t">老站标题</div>
     <p>原站有一条全局 button 规则（红底直角），组件里的 class 选择器照样赢。</p>
     <button type="button">原站按钮</button><br><br>
     <a class="lk" href="javascript:void(0)">原站链接样式</a>
   </div>
   <div class="zy-card">
     <div class="zy-top"><span class="k">② 贴进来的 zy- 组件</span><span class="zy-badge">class 全带 zy- 前缀</span></div>
     <div class="zy-row"><button class="zy-btn" id="go" type="button">点我 +1（已点 0 次）</button><button class="zy-ghost" id="dis" type="button">禁用 / 启用</button></div>
     <input class="zy-in" id="inp" type="text" placeholder="Tab 键聚焦我，看看 focus 描边…" />
     <div class="zy-res" id="res">变量：<b>--zy-main</b> 控制主题色 · 悬停上浮 · 按下去回弹 · 不改原站任何规则</div>
   </div>
 </div>
 <div class="ft"><span>悬停 / 按下 / Tab 聚焦 · 都有反馈</span><span>样式只写 .zy-* · JS 包在 IIFE 里</span></div>
</div>
<script>
(function(){
 var go=document.getElementById('go'),dis=document.getElementById('dis'),n=0;
 go.addEventListener('click',function(){n++;go.textContent='点我 +1（已点 '+n+' 次）';});
 dis.addEventListener('click',function(){go.disabled=!go.disabled;dis.textContent=go.disabled?'启用它':'禁用 / 启用';});
})();
</script>`

};