// 预览页源码 G：PPT 系列（ppt-01 ~ ppt-06）
// 每个片段都是 640×400 视口下的一张“画面”，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ============ PPT 系列 ppt ============ */
  'ppt-01': `
<style>
.w{height:100%;background:#1b2030;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei","PingFang SC",sans-serif;position:relative}
.slide{width:612px;height:344px;background:#fff;border-radius:8px;box-shadow:0 18px 40px rgba(0,0,0,.45);position:relative;overflow:hidden;padding:20px 26px;display:flex;flex-direction:column;color:#1b2030}
.kicker{font-size:9px;letter-spacing:.14em;color:#2563eb;font-weight:700;font-family:Consolas,monospace}
h1{margin:4px 0 2px;font-size:25px;letter-spacing:-.01em}
.sub{font-size:10px;color:#6b7280}
.kpis{display:flex;gap:10px;margin-top:12px}
.kpi{flex:1;border-radius:10px;padding:8px 12px;background:#f3f6ff;border:1px solid #e3e9ff}
.kpi b{display:block;font-size:23px;color:#2563eb;line-height:1.15}
.kpi span{font-size:9.5px;color:#4b5563}
.kpi.g{background:#effaf3;border-color:#d4f0df}.kpi.g b{color:#16a34a}
.kpi.o{background:#fff6ec;border-color:#ffe2c2}.kpi.o b{color:#d97706}
.body{display:flex;gap:18px;flex:1;margin-top:10px;min-height:0}
.col{flex:1.05}
.col b{font-size:10px;color:#111827;display:block;margin-bottom:4px}
.li{display:flex;gap:6px;font-size:9px;color:#374151;line-height:1.5;margin-bottom:3px}
.li i{font-style:normal;color:#2563eb;font-weight:700}
.chartbox{flex:1;display:flex;flex-direction:column}
.chartbox b{font-size:10px;color:#111827;margin-bottom:4px}
.chart{display:flex;align-items:flex-end;gap:6px;height:66px;border-bottom:1px solid #e5e7eb}
.bar{flex:1;border-radius:4px 4px 0 0;background:linear-gradient(#93c5fd,#2563eb);position:relative}
.bar:nth-child(3){background:linear-gradient(#86efac,#16a34a)}
.bar:nth-child(5){background:linear-gradient(#fdba74,#ea580c)}
.bar span{position:absolute;bottom:-13px;left:50%;transform:translateX(-50%);font-size:7px;color:#9ca3af;white-space:nowrap}
.num{position:absolute;right:24px;bottom:12px;font-size:9px;color:#9ca3af;font-family:Consolas,monospace}
.tag{position:absolute;left:14px;top:10px;font-family:Consolas,monospace;font-size:9px;color:#8b93ad}
</style>
<div class="w">
 <span class="tag">PPT · 16:9 · 第 2 页 / 共 8 页</span>
 <div class="slide">
  <span class="kicker">WEEKLY REPORT · 2026-12-30</span>
  <h1>本周进展与下周计划</h1>
  <p class="sub">林晓雯 · 产品部 · 第 52 周个人周会汇报</p>
  <div class="kpis">
   <div class="kpi"><b>3</b><span>本周完成</span></div>
   <div class="kpi g"><b>83%</b><span>计划完成率</span></div>
   <div class="kpi"><b>2</b><span>进行中</span></div>
   <div class="kpi o"><b>1</b><span>需协调</span></div>
  </div>
  <div class="body">
   <div class="col">
    <b>本周完成</b>
    <div class="li"><i>01</i>会员改版需求评审通过，排期提前 3 天</div>
    <div class="li"><i>02</i>上线数据看板，周活报表从 2 小时缩到 5 分钟</div>
    <div class="li"><i>03</i>访谈 6 位商户，输出 1 份需求优先级表</div>
    <b style="margin-top:6px">下周计划</b>
    <div class="li"><i>P0</i>会员改版进入开发，周二前确认交互稿</div>
    <div class="li"><i>P1</i>对齐 Q1 路线图，输出评审材料</div>
   </div>
   <div class="chartbox"><b>每日完成任务数</b>
    <div class="chart">
     <div class="bar" style="height:42%"><span>一</span></div>
     <div class="bar" style="height:58%"><span>二</span></div>
     <div class="bar" style="height:74%"><span>三</span></div>
     <div class="bar" style="height:52%"><span>四</span></div>
     <div class="bar" style="height:92%"><span>五</span></div>
     <div class="bar" style="height:64%"><span>六</span></div>
    </div>
   </div>
  </div>
  <span class="num">02 / 08</span>
 </div>
</div>`,

  'ppt-02': `
<style>
.w{height:100%;background:#0f1a17;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei","PingFang SC",sans-serif;position:relative}
.slide{width:612px;height:344px;background:#fbfaf6;border-radius:8px;overflow:hidden;display:flex;box-shadow:0 18px 40px rgba(0,0,0,.5);position:relative}
.band{width:92px;background:linear-gradient(170deg,#0f766e,#134e4a);color:#e6fffa;display:flex;flex-direction:column;justify-content:space-between;align-items:center;padding:16px 0;flex:none}
.band small{font-size:8.5px;letter-spacing:.2em;opacity:.8}
.band b{font-size:24px;writing-mode:vertical-rl;letter-spacing:.14em;font-weight:700}
.band i{font-style:normal;font-size:8px;font-family:Consolas,monospace;opacity:.75}
.main{flex:1;padding:20px 26px 16px;display:flex;flex-direction:column}
.kick{font-size:9px;letter-spacing:.14em;color:#0f766e;font-weight:700;font-family:Consolas,monospace}
h1{margin:4px 0 12px;font-size:24px;color:#0f1a17}
.item{display:flex;gap:10px;margin-bottom:9px;align-items:flex-start}
.item b{width:22px;height:22px;border-radius:50%;background:#0f766e;color:#fff;font-size:10px;display:flex;align-items:center;justify-content:center;flex:none;font-family:Consolas,monospace}
.item div strong{display:block;font-size:11.5px;color:#0f1a17;margin-bottom:1px}
.item div span{font-size:9px;color:#5b6b66;line-height:1.5}
.ex{margin-top:auto;background:#ecfdf5;border:1px dashed #6ee7b7;border-radius:8px;padding:8px 10px;font-size:9px;color:#065f46;display:flex;justify-content:space-between;align-items:center}
.ex b{font-size:9px;background:#0f766e;color:#fff;border-radius:99px;padding:3px 9px}
.num{position:absolute;right:16px;bottom:10px;font-size:9px;color:#9fb3ae;font-family:Consolas,monospace}
</style>
<div class="w">
 <div class="slide">
  <div class="band"><small>讲义</small><b>第三讲</b><i>HANDOUT</i></div>
  <div class="main">
   <span class="kick">TRAINING · 用户增长 · 60 MIN</span>
   <h1>用户增长的 3 个杠杆</h1>
   <div class="item"><b>1</b><div><strong>获客：把渠道做窄，而不是做多</strong><span>只留 ROI 最高的 2 个渠道，集中预算打透。</span></div></div>
   <div class="item"><b>2</b><div><strong>激活：找到用户的『啊哈时刻』</strong><span>案例：新用户 7 天内完成 3 次核心动作，留存翻倍。</span></div></div>
   <div class="item"><b>3</b><div><strong>留存：用触达节奏代替活动轰炸</strong><span>把推送分成 3 个场景，打开率从 4% 提到 11%。</span></div></div>
   <div class="ex"><span>✏ 课堂练习：为你自己的产品画一张增长漏斗，标出流失最大的一层。</span><b>5 分钟</b></div>
   <span class="num">05 / 10</span>
  </div>
 </div>
</div>`,

  'ppt-03': `
<style>
.w{height:100%;background:#0d1220;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei","PingFang SC",sans-serif;position:relative}
.slide{width:612px;height:344px;background:#fff;border-radius:8px;overflow:hidden;display:flex;box-shadow:0 18px 40px rgba(0,0,0,.55);position:relative}
.left{width:208px;background:linear-gradient(165deg,#1e3a8a,#0f1d46);color:#fff;padding:20px 18px;display:flex;flex-direction:column;flex:none;position:relative;overflow:hidden}
.left:after{content:"";position:absolute;right:-46px;top:-46px;width:130px;height:130px;border-radius:50%;background:rgba(96,165,250,.25)}
.ava{width:50px;height:50px;border-radius:50%;background:linear-gradient(140deg,#60a5fa,#a78bfa);display:flex;align-items:center;justify-content:center;font-size:19px;font-weight:800;margin-bottom:10px;position:relative;z-index:1}
.left h1{margin:0;font-size:21px;letter-spacing:.02em;position:relative;z-index:1}
.left p{margin:3px 0 12px;font-size:9.5px;color:#bfdbfe;position:relative;z-index:1}
.left span{font-size:8.5px;color:#cbd5e1;line-height:1.9;display:block;position:relative;z-index:1}
.chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:auto;position:relative;z-index:1}
.chips i{font-style:normal;font-size:8px;border:1px solid rgba(255,255,255,.28);border-radius:99px;padding:2px 7px;color:#e2e8f0}
.right{flex:1;padding:20px 24px;display:flex;flex-direction:column}
.k{font-size:9px;letter-spacing:.14em;color:#2563eb;font-weight:700;font-family:Consolas,monospace}
h2{margin:4px 0 10px;font-size:19px;color:#0f172a}
.tl{border-left:2px solid #bfdbfe;padding-left:14px;position:relative;margin-bottom:8px}
.tl:before{content:"";position:absolute;left:-5px;top:4px;width:8px;height:8px;border-radius:50%;background:#2563eb}
.tl b{font-size:11px;color:#0f172a}
.tl small{font-size:8.5px;color:#2563eb;margin-left:6px;font-family:Consolas,monospace}
.tl p{margin:2px 0 0;font-size:8.5px;color:#64748b;line-height:1.5}
.exp{margin-top:auto;display:flex;gap:8px}
.exp div{flex:1;background:#f1f5ff;border-radius:8px;padding:7px 9px}
.exp b{display:block;font-size:15px;color:#2563eb;font-family:Consolas,monospace}
.exp span{font-size:8px;color:#64748b}
.num{position:absolute;right:22px;bottom:10px;font-family:Consolas,monospace;font-size:9px;color:#94a3b8}
</style>
<div class="w">
 <div class="slide">
  <div class="left">
   <div class="ava">林</div>
   <h1>林晓雯</h1>
   <p>求职意向 · 高级产品经理</p>
   <span>✉ lin@example.com<br>📱 138-0000-0000<br>📍 深圳 · 南山</span>
   <div class="chips"><i>B 端 SaaS</i><i>0→1</i><i>数据驱动</i><i>5 年经验</i></div>
  </div>
  <div class="right">
   <span class="k">EXPERIENCE · 职业经历</span>
   <h2>把产品从 0 做到 200+ 商户在用</h2>
   <div class="tl"><b>星河科技 · 高级产品经理</b><small>2023.03 – 至今</small><p>负责 SaaS 后台 0→1，月活提升 42%，续费率提升 18%。</p></div>
   <div class="tl"><b>云帆网络 · 产品经理</b><small>2021.07 – 2023.02</small><p>主导订单中台改版，履约耗时下降 35%。</p></div>
   <div class="exp">
    <div><b>+42%</b><span>月活提升</span></div>
    <div><b>200+</b><span>服务商户</span></div>
    <div><b>3 款</b><span>0→1 产品</span></div>
   </div>
   <span class="num">03 / 07</span>
  </div>
 </div>
</div>`,

  'ppt-04': `
<style>
.w{height:100%;background:#20304a;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei","PingFang SC",sans-serif;position:relative}
.slide{width:612px;height:344px;background:#fffdf6;border-radius:8px;overflow:hidden;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.45);padding:22px 26px;display:flex;flex-direction:column}
.ribbon{position:absolute;left:0;top:0;width:100%;height:8px;background:linear-gradient(90deg,#f97316,#facc15,#22c55e,#3b82f6)}
.k{font-size:9px;letter-spacing:.14em;color:#ea580c;font-family:Consolas,monospace;font-weight:700}
h1{margin:3px 0 0;font-size:25px;color:#3b2f1d}
.sub{font-size:10px;color:#9a7b4f}
.cols{display:flex;gap:18px;margin-top:10px;flex:1;min-height:0}
.steps{flex:1.12}
.step{display:flex;gap:8px;margin-bottom:8px;font-size:9.5px;color:#4b3a22;line-height:1.45}
.step b{flex:none;width:17px;height:17px;border-radius:5px;background:#facc15;color:#78350f;font-size:9px;display:flex;align-items:center;justify-content:center;font-family:Consolas,monospace}
.vis{flex:1;background:#fff;border:1px solid #f1e3c4;border-radius:10px;padding:10px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
.tri{width:128px;height:82px;background:linear-gradient(#fde68a,#fbbf24);clip-path:polygon(50% 0,100% 100%,0 100%);position:relative}
.base{width:128px;border-top:2px dashed #b45309;position:relative;margin-top:-4px}
.base span{position:absolute;left:50%;transform:translateX(-50%);top:2px;font-size:8px;color:#b45309;font-family:Consolas,monospace}
.formula{font-size:17px;font-weight:700;color:#b45309;font-family:Consolas,monospace;margin-top:12px}
.formula small{font-size:8px;color:#9a7b4f;font-weight:400;display:block;text-align:center;font-family:"Microsoft YaHei"}
.foot{margin-top:auto;display:flex;justify-content:space-between;align-items:center;font-size:8.5px;color:#a58a61}
.foot b{background:#16a34a;color:#fff;border-radius:99px;padding:3px 10px;font-weight:600;font-size:8.5px}
.num{font-family:Consolas,monospace}
</style>
<div class="w">
 <div class="slide">
  <div class="ribbon"></div>
  <span class="k">数学 · 五年级上册 · 第 6 单元</span>
  <h1>三角形的面积</h1>
  <p class="sub">把三角形变成我们学过的图形，就能算出它的面积</p>
  <div class="cols">
   <div class="steps">
    <div class="step"><b>1</b><span>拿出两个<b style="background:none;color:#b45309;width:auto;height:auto;display:inline">完全一样</b>的三角形</span></div>
    <div class="step"><b>2</b><span>拼一拼：能拼成一个平行四边形吗？</span></div>
    <div class="step"><b>3</b><span>平行四边形的底 = 三角形的底，高 = 三角形的高</span></div>
    <div class="step"><b>4</b><span>一个三角形是拼成图形的一半 → 要 ÷ 2</span></div>
    <div class="step"><b>5</b><span>底 6cm、高 4cm：6 × 4 ÷ 2 = 12（cm²）</span></div>
   </div>
   <div class="vis"><div class="tri"></div><div class="base"><span>底 a</span></div>
    <div class="formula">S = a × h ÷ 2<small>三角形面积 = 底 × 高 ÷ 2</small></div></div>
  </div>
  <div class="foot"><b>✋ 随堂练习：底 8cm 高 5cm，面积是多少？</b><span class="num">06 / 09</span></div>
 </div>
</div>`,

  'ppt-05': `
<style>
.w{height:100%;background:#10131c;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei",sans-serif;position:relative}
.slide{width:612px;height:344px;background:#141826;border-radius:8px;overflow:hidden;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.55);padding:20px 26px;color:#e5e7eb;display:flex;flex-direction:column}
.k{font-family:Consolas,monospace;font-size:9px;color:#f59e0b;letter-spacing:.16em}
h1{margin:3px 0 2px;font-size:24px;color:#fff}
.meta{font-size:9px;color:#9ca3af}
.agenda{margin-top:10px;display:flex;flex-direction:column;gap:6px;flex:1}
.ag{display:flex;align-items:center;gap:10px;background:#1c2236;border-left:3px solid #f59e0b;border-radius:6px;padding:6px 10px}
.ag .t{font-family:Consolas,monospace;font-size:11px;color:#fbbf24;width:42px;flex:none}
.ag b{font-size:10.5px;color:#fff}
.ag small{font-size:8.5px;color:#9ca3af;margin-left:auto}
.ag:nth-child(2){border-left-color:#38bdf8}.ag:nth-child(2) .t{color:#38bdf8}
.ag:nth-child(3){border-left-color:#a78bfa}.ag:nth-child(3) .t{color:#a78bfa}
.ag:nth-child(4){border-left-color:#34d399}.ag:nth-child(4) .t{color:#34d399}
.goal{display:flex;gap:10px;margin-top:6px}
.goal div{flex:1;background:#1b2033;border:1px dashed #374151;border-radius:8px;padding:6px 10px;font-size:8.5px;color:#cbd5e1}
.goal b{display:block;font-size:9px;color:#f59e0b;margin-bottom:2px}
.num{position:absolute;right:22px;bottom:10px;font-family:Consolas,monospace;font-size:9px;color:#6b7280}
</style>
<div class="w">
 <div class="slide">
  <span class="k">MEETING · 45 MIN · 2026-12-30 10:00</span>
  <h1>Q1 产品评审会</h1>
  <p class="meta">参会人：产品 / 设计 / 研发 / 运营 · 主持：林晓雯 · 线上：会议链接占位</p>
  <div class="agenda">
   <div class="ag"><span class="t">10:00</span><b>目标对齐：这次会要拍板什么</b><small>5 min</small></div>
   <div class="ag"><span class="t">10:05</span><b>方案评审：会员体系改版 v2</b><small>20 min</small></div>
   <div class="ag"><span class="t">10:25</span><b>风险讨论：排期与资源缺口</b><small>10 min</small></div>
   <div class="ag"><span class="t">10:35</span><b>决议与待办：谁在什么时候前做什么</b><small>10 min</small></div>
  </div>
  <div class="goal">
   <div><b>会议目标</b>确定 Q1 会员改版范围，并给出上线时间</div>
   <div><b>预期产出</b>3 个决议 · 5 条待办 · 1 份排期表</div>
  </div>
  <span class="num">03 / 06</span>
 </div>
</div>`,

  'ppt-06': `
<style>
.w{height:100%;background:#0b1020;display:flex;align-items:center;justify-content:center;font-family:"Microsoft YaHei",sans-serif;position:relative}
.slide{width:612px;height:344px;background:linear-gradient(150deg,#0f172a,#111c3a 60%,#1e1b4b);border-radius:8px;overflow:hidden;position:relative;box-shadow:0 18px 40px rgba(0,0,0,.55);padding:20px 26px;color:#e2e8f0;display:flex;flex-direction:column}
.k{font-family:Consolas,monospace;font-size:9px;color:#818cf8;letter-spacing:.16em}
h1{margin:3px 0 0;font-size:23px;color:#fff}
.sub{font-size:9.5px;color:#94a3b8}
.nums{display:flex;gap:12px;margin-top:12px}
.n{flex:1;background:rgba(99,102,241,.12);border:1px solid rgba(129,140,248,.3);border-radius:10px;padding:8px 12px}
.n b{display:block;font-family:Consolas,monospace;font-size:24px;color:#a5b4fc;line-height:1.15}
.n span{font-size:8.5px;color:#94a3b8}
.split{display:flex;gap:14px;margin-top:10px;flex:1}
.box{flex:1;background:rgba(15,23,42,.6);border:1px solid #27324e;border-radius:10px;padding:8px 10px}
.box b{display:block;font-size:9.5px;margin-bottom:5px;color:#34d399}
.box.warn b{color:#fbbf24}
.box p{margin:0 0 3px;font-size:8.5px;color:#cbd5e1;line-height:1.5}
.num{position:absolute;right:22px;bottom:10px;font-family:Consolas,monospace;font-size:9px;color:#64748b}
</style>
<div class="w">
 <div class="slide">
  <span class="k">PROJECT REVIEW · 2026 Q4 · 增长中台</span>
  <h1>项目按时上线，核心指标超目标 12%</h1>
  <p class="sub">汇报人：林晓雯 · 2026-12-30 · 结论：🟢 达成（超预期）</p>
  <div class="nums">
   <div class="n"><b>12</b><span>上线功能数</span></div>
   <div class="n"><b>+38%</b><span>月活用户增长</span></div>
   <div class="n"><b>0</b><span>重大线上故障</span></div>
   <div class="n"><b>96%</b><span>目标达成率</span></div>
  </div>
  <div class="split">
   <div class="box"><b>✓ 做得好的</b><p>需求冻结提前 2 周，返工减少 40%</p><p>灰度发布 3 个批次，问题当天发现当天修</p></div>
   <div class="box warn"><b>! 待改进</b><p>设计评审只开 1 次，导致中期改了 5 处交互</p><p>数据埋点上线后才补，损失 4 天数据</p></div>
  </div>
  <span class="num">06 / 10</span>
 </div>
</div>`
};