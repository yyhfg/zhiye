// 预览页源码 F：跨年特效（festival-01、festival-03、festival-04）
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ 节日特效 festival ============ */
  'festival-01': `
<style>
.w{height:100%;background:radial-gradient(340px 240px at 50% 46%,rgba(40,60,160,.36),transparent 70%),#03040c;position:relative;overflow:hidden;font-family:"Segoe UI","Microsoft YaHei",sans-serif}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.msg{position:absolute;left:0;right:0;bottom:13px;text-align:center;color:#fff;text-shadow:0 0 14px rgba(255,215,120,.9),0 0 30px rgba(255,170,60,.55);pointer-events:none}
.msg b{display:block;font-size:22px;font-weight:700;letter-spacing:.28em;padding-left:.28em}
.msg small{display:block;margin-top:2px;font-size:8.5px;letter-spacing:.4em;color:#ffe9b8;padding-left:.4em}
.tag{position:absolute;left:14px;top:12px;font-family:Consolas,monospace;font-size:9px;color:#6d84c8;letter-spacing:.12em}
</style>
<div class="w">
<canvas id="c"></canvas>
<div class="msg"><b>Merry Christmas</b><small>2026 · 圣诞快乐</small></div>
<span class="tag">CANVAS 2D · 1400 粒子 · 3D 透视旋转</span>
</div>
<script>
(function(){
 var cv=document.getElementById('c'),ctx=cv.getContext('2d');
 var W=window.innerWidth,H=window.innerHeight;
 cv.width=W;cv.height=H;
 var seed=20261225;
 function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
 var stars=[];for(var i=0;i<130;i++)stars.push({x:rnd()*W,y:rnd()*H*0.8,r:rnd()*1.1+0.3,a:rnd()*0.7+0.2,p:rnd()*6.28});
 var snow=[];for(i=0;i<150;i++)snow.push({x:rnd()*W,y:rnd()*H,r:rnd()*1.5+0.4,a:rnd()*0.5+0.25});
 var cx=W/2, top=54, bottom=330, Ht=bottom-top, CY=200;
 var N=1400, parts=[];
 for(i=0;i<N;i++){
  var t=i/N;
  var ang=t*Math.PI*2*7+(rnd()-.5)*0.55;
  var rad=(1-t)*116*(0.9+rnd()*0.2);
  var y=bottom-t*Ht+(rnd()-.5)*6;
  parts.push({a:ang,r:rad,y:y,h:150-t*105,l:56+rnd()*12,sz:rnd()*1.0+1.0});
 }
 var orn=[];for(i=0;i<32;i++){var t2=rnd()*0.92;orn.push({a:rnd()*6.283,r:(1-t2)*122,y:bottom-t2*Ht,h:[0,46,205,320][i%4],sz:2.6+rnd()*1.5,ph:rnd()*6.28})}
 var f=470;
 function proj(x,y,z,yaw){
  var c=Math.cos(yaw),s=Math.sin(yaw);
  var X=x*c-z*s, Z=x*s+z*c;
  var sc=f/(f+Z+150);
  return {x:cx+X*sc, y:CY+(y-CY)*sc, sc:sc, z:Z};
 }
 function draw(time){
  ctx.clearRect(0,0,W,H);
  for(i=0;i<stars.length;i++){var st=stars[i];var tw=0.55+0.45*Math.sin(time*0.002+st.p);ctx.globalAlpha=st.a*tw;ctx.fillStyle='#cfe3ff';ctx.beginPath();ctx.arc(st.x,st.y,st.r,0,6.29);ctx.fill();}
  for(i=0;i<snow.length;i++){var sn=snow[i];ctx.globalAlpha=sn.a;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sn.x,sn.y,sn.r,0,6.29);ctx.fill();}
  ctx.globalAlpha=1;
  var yaw=0.7+time*0.00022;
  var items=[];
  for(i=0;i<parts.length;i++){var p=parts[i];var pr=proj(Math.cos(p.a)*p.r,p.y,Math.sin(p.a)*p.r,yaw);items.push({x:pr.x,y:pr.y,sc:pr.sc,z:pr.z,h:p.h,l:p.l,sz:p.sz,type:0});}
  for(i=0;i<orn.length;i++){var o=orn[i];var pr2=proj(Math.cos(o.a)*o.r,o.y,Math.sin(o.a)*o.r,yaw);items.push({x:pr2.x,y:pr2.y,sc:pr2.sc,z:pr2.z,h:o.h,l:62,sz:o.sz,type:1,ph:o.ph});}
  items.sort(function(a,b){return b.z-a.z});
  for(i=0;i<items.length;i++){var it=items[i];var fade=Math.max(.4,Math.min(1,(it.sc-0.58)*2.2));var r=it.sz*it.sc*1.15;
    if(it.type===0){ctx.globalAlpha=0.88*fade;ctx.fillStyle='hsl('+it.h+',92%,'+(it.l*fade+8)+'%)';ctx.shadowBlur=4;}
    else{var bl=0.6+0.4*Math.sin(time*0.004+it.ph);ctx.globalAlpha=(0.6+0.4*bl)*fade;ctx.fillStyle='hsl('+it.h+',95%,62%)';ctx.shadowBlur=14;ctx.shadowColor=ctx.fillStyle;}
    ctx.beginPath();ctx.arc(it.x,it.y,r,0,6.29);ctx.fill();ctx.shadowBlur=0;
  }
  var sp=proj(0,top-26,0,yaw);
  ctx.save();ctx.translate(sp.x,sp.y);ctx.rotate(Math.sin(time*0.001)*0.15);
  ctx.shadowBlur=26;ctx.shadowColor='#ffd24a';ctx.fillStyle='#ffe27a';
  ctx.beginPath();for(var k=0;k<10;k++){var rr=k%2?4.5:12.5;var aa=k/10*6.283-1.57;ctx.lineTo(Math.cos(aa)*rr,Math.sin(aa)*rr);}ctx.closePath();ctx.fill();
  ctx.restore();ctx.shadowBlur=0;
 }
 var t0=performance.now();
 function loop(now){draw(now-t0);requestAnimationFrame(loop);}
 draw(0);
 requestAnimationFrame(loop);
})();
</script>`,

  'festival-03': `
<style>
.w{height:100%;background:linear-gradient(#0b1a3a,#122a5c 60%,#1d3f7a);position:relative;overflow:hidden;font-family:"Microsoft YaHei",sans-serif}
.snowbank{position:absolute;left:-10%;right:-10%;bottom:-46px;height:118px;background:#eef5ff;border-radius:50% 50% 0 0}
.tree{position:absolute;bottom:26px;width:72px;height:112px;background:#08152e;clip-path:polygon(50% 0,100% 100%,0 100%)}
.tree.t2{width:52px;height:82px;bottom:24px;right:78px}
.tree.t3{width:40px;height:62px;bottom:22px;right:146px}
.env{position:absolute;left:50%;top:58%;transform:translate(-50%,-50%);width:250px;height:120px}
.letter{position:absolute;left:16px;right:16px;bottom:38px;height:152px;background:#fffdf6;border-radius:6px;box-shadow:0 12px 26px rgba(0,0,0,.28);padding:12px 16px;text-align:center;font-size:10px}
.letter b{display:block;font-size:12.5px;color:#c0392b;letter-spacing:.06em;margin-bottom:5px}
.letter p{margin:0;font-size:9.5px;line-height:1.85;color:#4a4237}
.letter .sig{display:block;margin-top:4px;font-size:9px;color:#8a7f6c;text-align:right}
.letter .flake{position:absolute;right:12px;top:9px;color:#bcd4ff;font-size:13px}
.body{position:absolute;left:0;right:0;bottom:0;height:120px;background:linear-gradient(160deg,#d8402f,#a81f1a);border-radius:10px;box-shadow:0 16px 30px -10px rgba(0,0,0,.55);z-index:2}
.flap{position:absolute;left:0;top:0;width:0;height:0;border-left:125px solid transparent;border-right:125px solid transparent;border-top:64px solid #c03225;z-index:3;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.seal{position:absolute;left:50%;top:44px;transform:translateX(-50%);width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffd76a,#c9972b);box-shadow:0 3px 8px rgba(0,0,0,.35),inset 0 0 0 3px rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;font-weight:800;color:#7a4a00;font-size:15px;z-index:4}
.note{position:absolute;left:0;right:0;bottom:12px;text-align:center;font-size:10px;color:#cfe0ff;letter-spacing:.14em;z-index:5}
.s{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.8}
</style>
<div class="w">
 <span class="s" style="left:60px;top:40px"></span><span class="s" style="left:140px;top:90px"></span><span class="s" style="left:520px;top:60px"></span><span class="s" style="left:470px;top:140px"></span><span class="s" style="left:580px;top:210px"></span><span class="s" style="left:40px;top:190px"></span><span class="s" style="left:300px;top:30px"></span><span class="s" style="left:580px;top:120px"></span>
 <div class="snowbank"></div>
 <div class="tree" style="left:42px"></div>
 <div class="tree t2"></div>
 <div class="tree t3"></div>
 <div class="env">
  <div class="letter"><span class="flake">❄</span><b>亲爱的朋友：</b><p>圣诞快乐！<br>愿你所愿皆所得，<br>所行化坦途。</p><span class="sig">—— 来自 2026 的祝福</span></div>
  <div class="body"><div class="flap"></div><div class="seal">✦</div></div>
 </div>
 <div class="note">点击信封 · 打开祝福</div>
</div>`,

  'festival-04': `
<style>
.w{height:100%;background:radial-gradient(360px 260px at 50% 62%,#101a3c,#04060f 75%);position:relative;overflow:hidden;font-family:Consolas,"Microsoft YaHei",monospace;color:#fff}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.cd{position:absolute;left:0;right:0;top:92px;display:flex;justify-content:center;align-items:center;gap:8px;pointer-events:none}
.unit{text-align:center;perspective:220px}
.unit b{display:block;width:66px;height:70px;line-height:70px;font-size:42px;font-weight:700;background:linear-gradient(#222a45,#12172b);border-radius:12px;box-shadow:0 10px 20px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12);color:#ffd76a;text-shadow:0 0 18px rgba(255,190,70,.5)}
.unit b.tick{animation:tk .42s ease}
@keyframes tk{0%{transform:rotateX(0);filter:brightness(1)}35%{transform:rotateX(-82deg);filter:brightness(1.7)}100%{transform:rotateX(0);filter:brightness(1)}}
.unit span{display:block;margin-top:5px;font-size:9px;color:#8892b8;letter-spacing:.24em}
.colon{font-size:30px;color:#ffd76a;margin-top:-22px}
h1{position:absolute;left:0;right:0;bottom:44px;text-align:center;font-family:"Segoe UI","Microsoft YaHei",sans-serif;font-size:22px;letter-spacing:.14em;color:#fff;text-shadow:0 0 18px rgba(120,160,255,.7);pointer-events:none}
.tip{position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:9px;color:#8892b8;letter-spacing:.12em;pointer-events:none}
.big{position:absolute;left:0;right:0;top:100px;text-align:center;font-size:64px;font-weight:800;letter-spacing:.16em;color:#ffd76a;text-shadow:0 0 26px rgba(255,180,60,.8);display:none;pointer-events:none}
</style>
<canvas id="fw"></canvas>
<div class="cd" id="cd">
 <div class="unit" id="ddw"><b id="dd">00</b><span>天</span></div><span class="colon" id="dc">:</span>
 <div class="unit"><b id="hh">02</b><span>时</span></div><span class="colon">:</span>
 <div class="unit"><b id="mm">14</b><span>分</span></div><span class="colon">:</span>
 <div class="unit"><b id="ss">36</b><span>秒</span></div>
</div>
<div class="big" id="big">2027</div>
<h1>Happy New Year 2027</h1>
<div class="tip">点击任意位置 · 放一朵烟花</div>
<script>
(function(){
 var c=document.getElementById('fw'),x=c.getContext('2d');
 var W=window.innerWidth,H=window.innerHeight;c.width=W;c.height=H;
 var hh=document.getElementById('hh'),mm=document.getElementById('mm'),ss=document.getElementById('ss'),dd=document.getElementById('dd'),ddw=document.getElementById('ddw'),dc=document.getElementById('dc'),cd=document.getElementById('cd'),big=document.getElementById('big');
 var poster=/poster=1/.test(location.search);
 var target=new Date(2027,0,1,0,0,0).getTime(); /* 本地时间 2027-01-01 00:00:00，最后一秒正好是 2026-12-31 23:59:59 */
 var done=false;
 function pad(n){return n<10?'0'+n:''+n;}
 function tick(){
  var left=target-Date.now();
  if(left<=0){ if(!done){done=true;cd.style.display='none';big.style.display='block';} return; }
  var s=Math.floor(left/1000), d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60), sec=s%60;
  if(d>0){ddw.style.display='';dc.style.display='';}else{ddw.style.display='none';dc.style.display='none';}
  var vals=[pad(d),pad(h),pad(m),pad(sec)], els=[dd,hh,mm,ss];
  for(var i=0;i<4;i++){
   if(els[i].textContent!==vals[i]){
    els[i].textContent=vals[i]; els[i].classList.remove('tick'); void els[i].offsetWidth; els[i].classList.add('tick');
   }
  }
 }
 tick(); if(!poster) setInterval(tick,250);
 var cols=['#ff5a7a','#5ec8ff','#ffd166','#b18cff','#7dffb3','#ff9f5a','#ffffff'];
 var parts=[], rockets=[];
 function burst(bx,by,col,n,sp){
  for(var i=0;i<n;i++){
   var a=Math.random()*6.283, v=sp*(0.25+Math.random()*0.85);
   parts.push({x:bx,y:by,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,dec:0.008+Math.random()*0.012,col:col,r:1.1+Math.random()*1.4});
  }
 }
 function launch(tx,ty){
  var sx=tx!==undefined?tx:W*(0.15+Math.random()*0.7);
  var txx=tx!==undefined?tx:W*(0.12+Math.random()*0.76);
  var tyy=ty!==undefined?ty:H*(0.14+Math.random()*0.3);
  rockets.push({x:sx,y:H+8,tx:txx,ty:tyy,col:cols[Math.floor(Math.random()*cols.length)],t:0});
 }
 c.addEventListener('click',function(e){
  var r=c.getBoundingClientRect();
  launch((e.clientX-r.left)*(W/r.width),(e.clientY-r.top)*(H/r.height));
 });
 var last=0;
 function frame(now){
  requestAnimationFrame(frame);
  if(now-last>900){ last=now; if(rockets.length<4) launch(); }
  x.globalCompositeOperation='source-over'; x.fillStyle='rgba(4,6,15,.26)'; x.fillRect(0,0,W,H);
  x.globalCompositeOperation='lighter';
  for(var i=rockets.length-1;i>=0;i--){
   var r=rockets[i]; r.t+=0.022;
   var px=r.x+(r.tx-r.x)*r.t, py=r.y+(r.ty-r.y)*r.t;
   x.globalAlpha=0.95; x.fillStyle=r.col; x.shadowBlur=10; x.shadowColor=r.col; x.beginPath(); x.arc(px,py,1.8,0,6.283); x.fill(); x.shadowBlur=0;
   if(r.t>=1){ burst(r.tx,r.ty,r.col,46+Math.floor(Math.random()*22),3.6+Math.random()*1.6); rockets.splice(i,1); }
  }
  for(var j=parts.length-1;j>=0;j--){
   var p=parts[j]; p.x+=p.vx; p.y+=p.vy; p.vy+=0.035; p.vx*=0.985; p.vy*=0.985; p.life-=p.dec;
   if(p.life<=0){parts.splice(j,1);continue;}
   x.globalAlpha=Math.max(0,p.life); x.fillStyle=p.col; x.shadowBlur=8; x.shadowColor=p.col; x.beginPath(); x.arc(p.x,p.y,p.r,0,6.283); x.fill(); x.shadowBlur=0;
  }
 }
 if(poster){
  /* 仅供缩略图截图：画一帧饱满的烟花，不启动动画循环 */
  x.fillStyle='#04060f'; x.fillRect(0,0,W,H);
  x.globalCompositeOperation='lighter';
  burst(118,128,'#ff5a7a',64,4.6); burst(522,110,'#5ec8ff',58,4.2); burst(332,86,'#ffd166',48,3.8); burst(452,182,'#b18cff',34,3.0);
  for(var z=0;z<24;z++){ for(var pz=0;pz<parts.length;pz++){var p3=parts[pz]; p3.x+=p3.vx; p3.y+=p3.vy; p3.vy+=0.035; p3.vx*=0.985; p3.vy*=0.985; p3.life-=p3.dec;} }
  for(var q=0;q<parts.length;q++){var p4=parts[q]; if(p4.life<=0) continue; x.globalAlpha=Math.max(0,p4.life); x.fillStyle=p4.col; x.shadowBlur=8; x.shadowColor=p4.col; x.beginPath(); x.arc(p4.x,p4.y,p4.r,0,6.283); x.fill(); x.shadowBlur=0; }
 } else {
  burst(108,108,'#ff5a7a',36,3.2); burst(530,96,'#5ec8ff',32,3.0); burst(330,62,'#ffd166',24,2.4);
  launch(W*0.3,H*0.26); launch(W*0.72,H*0.22);
  requestAnimationFrame(frame);
 }
})();
</script>
`
};
