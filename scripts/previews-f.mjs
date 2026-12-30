// 预览页源码 F：节日特效（festival-01 ~ festival-04）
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

  'festival-02': `
<style>
.w{height:100%;background:radial-gradient(320px 220px at 50% 35%,#16306b,#050a1a 72%);position:relative;overflow:hidden;font-family:"Segoe UI","Microsoft YaHei",sans-serif}
.s{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:.75}
.tree{position:absolute;left:50%;top:26px;margin-left:-110px;width:220px;height:280px}
.lay{position:absolute;left:50%;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(90deg,#0d4a26,#1f8f4d 40%,#35c470 52%,#15753e 75%,#0a3a1e)}
.l1{width:210px;height:100px;margin-left:-105px;top:120px}
.l2{width:170px;height:90px;margin-left:-85px;top:78px}
.l3{width:130px;height:80px;margin-left:-65px;top:40px}
.l4{width:92px;height:70px;margin-left:-46px;top:8px}
.star{position:absolute;left:50%;top:-20px;transform:translateX(-50%);font-size:30px;color:#ffd54a;text-shadow:0 0 14px #ffb300,0 0 30px #ff8a00;z-index:3}
.light{position:absolute;width:8px;height:8px;border-radius:50%;z-index:4;box-shadow:0 0 9px currentColor,0 0 18px currentColor;background:currentColor}
.trunk{position:absolute;left:50%;transform:translateX(-50%);top:252px;width:18px;height:28px;background:linear-gradient(90deg,#5a3418,#9a5b2c,#5a3418);border-radius:2px}
.ground{position:absolute;left:50%;bottom:-6px;margin-left:-130px;width:260px;height:46px;border-radius:50%;background:radial-gradient(closest-side,rgba(120,190,255,.25),transparent)}
.tag{position:absolute;right:18px;top:16px;font-family:Consolas,monospace;font-size:9px;color:#8fb3ff;letter-spacing:.12em}
.msg{position:absolute;left:0;right:0;bottom:12px;text-align:center;color:#ffd76a;font-weight:700;letter-spacing:.26em;text-indent:.26em;font-size:19px;text-shadow:0 0 16px rgba(255,180,40,.8)}
</style>
<div class="w">
 <span class="s" style="left:52px;top:44px"></span><span class="s" style="left:118px;top:88px"></span><span class="s" style="left:560px;top:60px"></span><span class="s" style="left:486px;top:120px"></span><span class="s" style="left:600px;top:186px"></span><span class="s" style="left:36px;top:180px"></span><span class="s" style="left:80px;top:270px"></span><span class="s" style="left:568px;top:286px"></span>
 <span class="tag">PURE CSS · rotateY 8s · 彩灯闪烁</span>
 <div class="tree">
  <div class="ground"></div>
  <div class="lay l1"></div>
  <div class="lay l2"></div>
  <div class="lay l3"></div>
  <div class="lay l4"></div>
  <div class="trunk"></div>
  <span class="star">★</span>
  <i class="light" style="left:52px;top:196px;color:#ff4b4b"></i>
  <i class="light" style="left:148px;top:190px;color:#ffd54a"></i>
  <i class="light" style="left:104px;top:170px;color:#4aa8ff"></i>
  <i class="light" style="left:68px;top:150px;color:#ff7ac8"></i>
  <i class="light" style="left:152px;top:132px;color:#5ef2c2"></i>
  <i class="light" style="left:98px;top:116px;color:#ff4b4b"></i>
  <i class="light" style="left:122px;top:96px;color:#ffd54a"></i>
  <i class="light" style="left:86px;top:72px;color:#4aa8ff"></i>
  <i class="light" style="left:126px;top:56px;color:#ff7ac8"></i>
  <i class="light" style="left:104px;top:32px;color:#ffd54a"></i>
 </div>
 <div class="msg">Merry Christmas</div>
</div>`,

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
canvas{position:absolute;inset:0;width:100%;height:100%}
.cd{position:absolute;left:0;right:0;top:104px;display:flex;justify-content:center;align-items:center;gap:8px}
.unit{text-align:center}
.unit b{display:block;width:66px;height:70px;line-height:70px;font-size:42px;font-weight:700;background:linear-gradient(#222a45,#12172b);border-radius:12px;box-shadow:0 10px 20px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.12);color:#ffd76a;text-shadow:0 0 18px rgba(255,190,70,.5)}
.unit span{display:block;margin-top:5px;font-size:9px;color:#8892b8;letter-spacing:.24em}
.colon{font-size:30px;color:#ffd76a;margin-top:-22px}
h1{position:absolute;left:0;right:0;bottom:44px;text-align:center;font-family:"Segoe UI","Microsoft YaHei",sans-serif;font-size:22px;letter-spacing:.14em;color:#fff;text-shadow:0 0 18px rgba(120,160,255,.7)}
.tip{position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:9px;color:#8892b8;letter-spacing:.12em}
</style>
<canvas id="fw"></canvas>
<div class="cd">
 <div class="unit"><b>02</b><span>时</span></div><span class="colon">:</span>
 <div class="unit"><b>14</b><span>分</span></div><span class="colon">:</span>
 <div class="unit"><b>36</b><span>秒</span></div>
</div>
<h1>Happy New Year 2027</h1>
<div class="tip">点击任意位置 · 放一朵烟花</div>
<script>
(function(){
 var c=document.getElementById('fw'),x=c.getContext('2d');
 var W=window.innerWidth,H=window.innerHeight;c.width=W;c.height=H;
 var bursts=[[108,108,'#ff5a7a',36,52],[530,96,'#5ec8ff',32,50],[330,62,'#ffd166',24,36],[566,196,'#b18cff',24,38],[70,206,'#7dffb3',20,32]];
 bursts.forEach(function(b){
  var bx=b[0],by=b[1],col=b[2],n=b[3],R=b[4];
  for(var i=0;i<n;i++){
   var a=i/n*6.283+0.3, rr=R*(0.55+0.45*((i*37)%10)/10);
   var px=bx+Math.cos(a)*rr, py=by+Math.sin(a)*rr*0.92+(rr*rr)/240;
   x.globalAlpha=0.85; x.fillStyle=col; x.shadowBlur=10; x.shadowColor=col;
   x.beginPath(); x.arc(px,py,1.2+(i%5)*0.5,0,6.283); x.fill();
  }
  x.globalAlpha=0.3; x.fillStyle=col; x.shadowBlur=26; x.beginPath(); x.arc(bx,by,3,0,6.283); x.fill();
 });
})();
</script>`
};