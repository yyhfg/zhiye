// 预览页源码 J：部署上线（deploy-01 ~ 04）+ 桌宠代码（pet-01 ~ 05）
// 640×400 视口，由 scripts/build-previews.mjs 写成 previews/<id>.html

export default {

  /* ================= 部署上线 ================= */
  'deploy-01': `
<style>
.w{height:100%;background:radial-gradient(360px 240px at 88% 8%,rgba(77,141,255,.3),transparent 70%),#0b0f1e;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:18px 22px;color:#e6e9f5;display:flex;flex-direction:column;gap:11px;overflow:hidden}
.top{display:flex;align-items:center;gap:8px}
.top h3{margin:0;font-size:17px;letter-spacing:-.01em}
.lock{margin-left:auto;font-size:10px;font-weight:700;padding:3px 10px;border-radius:99px;background:linear-gradient(120deg,#f59e0b,#e0428f);color:#fff}
.steps{display:flex;gap:7px;flex-wrap:wrap}
.st{font-size:10px;padding:4px 9px;border-radius:8px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);color:#cfd6f5}
.st b{color:#8ab4ff;margin-right:4px;font-family:Consolas,monospace}
.grid{display:flex;gap:12px;flex:1;min-height:0}
.tbl{flex:1.1;background:#141a30;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px 12px;overflow:hidden}
.tbl h4{margin:0 0 6px;font-size:10px;color:#8b93b8;letter-spacing:.06em}
.tr{display:grid;grid-template-columns:34px 1fr 1.4fr;font-family:Consolas,monospace;font-size:9.5px;color:#cfd6f5;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.05)}
.th{color:#5c668a;font-size:9px}
.cmd{flex:1;background:#0e1326;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:10px 12px;font-family:Consolas,monospace;font-size:9.5px;line-height:1.85;color:#c3e88d;white-space:pre;overflow:hidden}
.cmd i{color:#5c668a;font-style:normal}
.cmd b{color:#8ab4ff;font-weight:400}
</style>
<div class="w">
 <div class="top"><h3>部署到自己的域名</h3><span class="lock">💎 ¥5 一次性解锁</span></div>
 <div class="steps">
  <span class="st"><b>01</b>建仓库 push</span><span class="st"><b>02</b>CNAME 文件</span><span class="st"><b>03</b>4 A + 1 CNAME</span>
  <span class="st"><b>04</b>Enforce HTTPS</span><span class="st"><b>05</b>nslookup / curl -I</span><span class="st"><b>06</b>提交收录</span>
 </div>
 <div class="grid">
  <div class="tbl">
   <h4>DNS 解析记录（阿里云 / 腾讯云 / Cloudflare 通用）</h4>
   <div class="tr th"><span>类型</span><span>主机记录</span><span>记录值</span></div>
   <div class="tr"><span>A</span><span>@</span><span>185.199.108.153</span></div>
   <div class="tr"><span>A</span><span>@</span><span>185.199.109.153</span></div>
   <div class="tr"><span>A</span><span>@</span><span>185.199.110.153</span></div>
   <div class="tr"><span>A</span><span>@</span><span>185.199.111.153</span></div>
   <div class="tr"><span>CNAME</span><span>www</span><span>你的用户名.github.io</span></div>
  </div>
  <div class="cmd"><i># 1. 建仓库并推送</i>
<b>git</b> init && git add -A
<b>git</b> commit -m "first"
<b>git</b> branch -M main
<b>git</b> remote add origin git@github.com:你/web.git
<b>git</b> push -u origin main

<i># 2. 根目录 CNAME 文件（一行）</i>
echo "example.com" > CNAME

<i># 3. 验证解析 + HTTPS</i>
nslookup example.com
curl -I https://example.com</div>
 </div>
</div>`,

  'deploy-02': `
<style>
.w{height:100%;background:#eef2fb;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:18px 22px;display:flex;gap:16px;overflow:hidden;color:#1a1c2b}
.browser{flex:1.15;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 20px 40px -24px rgba(30,40,90,.45);display:flex;flex-direction:column}
.url{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#f1f3fa;border-bottom:1px solid #e3e6f2;font-family:Consolas,monospace;font-size:9.5px;color:#6b7089}
.url i{width:8px;height:8px;border-radius:50%;background:#ff5f57;display:block}
.url i:nth-child(2){background:#febc2e}.url i:nth-child(3){background:#28c840}
.url span{flex:1;background:#fff;border-radius:6px;padding:3px 9px;margin-left:4px}
.page{padding:12px 16px;display:flex;flex-direction:column;gap:7px}
.tag{font-size:8.5px;font-weight:700;letter-spacing:.06em;color:#4c6ef5}
.page h1{margin:0;font-size:20px;line-height:1.25;letter-spacing:-.01em}
.page p{margin:0;font-size:10.5px;color:#5b607a;line-height:1.65}
.cta{display:inline-flex;align-self:flex-start;font-size:10.5px;font-weight:600;padding:6px 13px;border-radius:8px;background:#1a1c2b;color:#fff;margin-top:2px}
.feat{display:flex;gap:8px;margin-top:4px}
.fcard{flex:1;background:#f6f7fc;border-radius:9px;padding:8px 9px;font-size:9.5px;color:#5b607a}
.fcard b{display:block;font-size:10px;color:#1a1c2b;margin-bottom:2px}
.side{flex:.85;display:flex;flex-direction:column;gap:10px;min-width:0}
.box{background:#0f1326;border-radius:12px;padding:11px 13px;font-family:Consolas,monospace;font-size:9.2px;line-height:1.75;color:#cfd6f5;white-space:pre;overflow:hidden}
.box .k{color:#c792ea}.box .s{color:#c3e88d}.box .c{color:#5c668a}
.checks{background:#fff;border-radius:12px;padding:10px 13px;font-size:10px;color:#5b607a;line-height:1.9}
.checks b{color:#12805c;margin-right:5px}
</style>
<div class="w">
 <div class="browser">
  <div class="url"><i></i><i></i><i></i><span>https://example.com/ · 已被 Google 收录</span></div>
  <div class="page">
   <span class="tag">一次性落地页 · SEO 单页</span>
   <h1>企业官网代做 · 3 天上线</h1>
   <p>语义化 HTML + 完整 title / description / canonical + JSON-LD 结构化数据，上线就能被爬虫读懂。</p>
   <span class="cta">免费获取报价</span>
   <div class="feat">
    <div class="fcard"><b>h1 唯一</b>主关键词 + 语义化 section</div>
    <div class="fcard"><b>FAQ 4 条</b>details 折叠 + FAQPage</div>
    <div class="fcard"><b>零第三方 JS</b>内联关键 CSS</div>
   </div>
  </div>
 </div>
 <div class="side">
  <div class="box"><i class="c">{"@context":"https://schema.org",</i>
 <span class="k">"@type"</span>: <span class="s">"FAQPage"</span>,
 <span class="k">"mainEntity"</span>: [ { … 4 条问答 } ]}</div>
  <div class="box"><span class="c">// robots.txt</span>
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml</div>
  <div class="checks"><b>✓</b>title ≤ 60 字符<br><b>✓</b>description ≤ 150 字符<br><b>✓</b>canonical + OG + sitemap<br><b>✓</b>Google / 百度 / Bing 提交收录</div>
 </div>
</div>`,

  'deploy-03': `
<style>
.w{height:100%;background:#0b1020;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:18px 22px;display:flex;gap:16px;overflow:hidden;color:#e6e9f5}
.term{flex:1.1;background:#0e1326;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:12px 14px;overflow:hidden;display:flex;flex-direction:column}
.term h4{margin:0 0 6px;font-family:Consolas,monospace;font-size:10px;color:#8b93b8}
.term pre{margin:0;font-family:Consolas,monospace;font-size:9.4px;line-height:1.82;color:#cfd6f5;white-space:pre;flex:1;overflow:hidden}
.term .c{color:#5c668a}.term .g{color:#7ee787}.term .b{color:#8ab4ff}.term .o{color:#ffd27a}
.side{flex:.9;display:flex;flex-direction:column;gap:10px;min-width:0}
.card{background:#161a2e;border:1px solid rgba(255,255,255,.08);border-radius:12px;padding:11px 13px}
.card h4{margin:0 0 6px;font-size:10.5px;color:#8b93b8;letter-spacing:.05em}
.card p{margin:0;font-size:10px;color:#9aa2cc;line-height:1.7;font-family:Consolas,monospace}
.card p b{color:#7ee787;font-weight:500}
</style>
<div class="w">
 <div class="term">
  <h4>Ubuntu 22.04 · 一次性跑完</h4>
  <pre><span class="g">$</span> sudo apt update && sudo apt install -y nginx certbot python3-certbot-nginx
<span class="g">$</span> sudo ufw allow 'Nginx Full' && sudo ufw allow OpenSSH && sudo ufw enable
<span class="g">$</span> sudo tee /etc/nginx/sites-available/example.com &gt; /dev/null &lt;&lt;'EOF'
server {
  listen 80;
  server_name example.com www.example.com;
  root /var/www/web; index index.html;
  location / { try_files $uri $uri/ /index.html; }
  location /api/ { proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr; }
  gzip on;
}
EOF
<span class="g">$</span> sudo ln -s /etc/nginx/sites-available/example.com /etc/nginx/sites-enabled/
<span class="g">$</span> sudo nginx -t && sudo systemctl reload nginx
<span class="g">$</span> sudo certbot --nginx -d example.com -d www.example.com --agree-tos --redirect
<span class="o">✓</span> <span class="b">证书签发成功 · HTTP → HTTPS 已自动重定向</span>
<span class="g">$</span> sudo certbot renew --dry-run</pre>
 </div>
 <div class="side">
  <div class="card"><h4>五步上线</h4><p>1 DNS A 记录 → 服务器 IP<br>2 装 Nginx + Node 20 / pm2<br>3 配置反代 + SPA 回退<br>4 certbot 上 HTTPS<br>5 ufw 放行 80 / 443 / 22</p></div>
  <div class="card"><h4>排查</h4><p><b>502</b> 应用没跑 / 端口不对<br><b>403</b> 目录权限或 index.html 缺失<br><b>证书失败</b> dig 看 A 记录是否生效</p></div>
 </div>
</div>`,

  'deploy-04': `
<style>
.w{height:100%;background:#f4f6fb;font-family:"Microsoft YaHei",system-ui,sans-serif;padding:16px 20px;display:flex;flex-direction:column;gap:10px;overflow:hidden;color:#1a1c2b}
.top{display:flex;align-items:center;gap:12px}
.top h3{margin:0;font-size:15px}
.prog{flex:1;height:8px;border-radius:99px;background:#e1e5f1;overflow:hidden}
.prog i{display:block;height:100%;width:67%;border-radius:99px;background:linear-gradient(90deg,#4c6ef5,#22d3ee)}
.pct{font-size:12px;font-weight:700;color:#4c6ef5}
.cols{display:flex;gap:10px;flex:1;min-height:0}
.col{flex:1;background:#fff;border-radius:11px;padding:9px 11px;border-left:4px solid #4c6ef5;box-shadow:0 8px 18px -16px rgba(30,40,90,.4);overflow:hidden}
.col.perf{border-left-color:#0ea5e9}.col.ux{border-left-color:#10b981}
.col h5{margin:0 0 5px;font-size:10.5px;letter-spacing:.04em;color:#6b7089}
.it{display:flex;gap:6px;align-items:flex-start;font-size:9.6px;line-height:1.45;padding:3px 0;color:#3a3e55}
.bx{width:12px;height:12px;border-radius:4px;border:1.4px solid #c9cee0;flex:none;margin-top:1px;display:grid;place-items:center;font-size:8px;color:#fff}
.bx.on{background:#10b981;border-color:#10b981}
.it.done{color:#8a8fa6;text-decoration:line-through}
</style>
<div class="w">
 <div class="top"><h3>上线前检查清单</h3><div class="prog"><i></i></div><span class="pct">8 / 12 · 67%</span></div>
 <div class="cols">
  <div class="col">
   <h5>SEO</h5>
   <div class="it done"><span class="bx on">✓</span><span>title ≤ 60 字符</span></div>
   <div class="it done"><span class="bx on">✓</span><span>meta description ≤ 150 字符</span></div>
   <div class="it done"><span class="bx on">✓</span><span>只有一个 h1</span></div>
   <div class="it"><span class="bx"></span><span>sitemap 与 robots 存在</span></div>
  </div>
  <div class="col perf">
   <h5>性能</h5>
   <div class="it done"><span class="bx on">✓</span><span>图片有 width / height</span></div>
   <div class="it done"><span class="bx on">✓</span><span>首屏关键 CSS 内联</span></div>
   <div class="it"><span class="bx"></span><span>没有未压缩的大图</span></div>
   <div class="it done"><span class="bx on">✓</span><span>无阻塞第三方脚本</span></div>
  </div>
  <div class="col ux">
   <h5>可用性</h5>
   <div class="it done"><span class="bx on">✓</span><span>https 正常</span></div>
   <div class="it"><span class="bx"></span><span>404 页面存在</span></div>
   <div class="it done"><span class="bx on">✓</span><span>375px 无横向滚动</span></div>
   <div class="it"><span class="bx"></span><span>favicon 与 og:image 可访问</span></div>
  </div>
 </div>
</div>`,

  /* ================= 桌宠代码 ================= */
  'pet-01': `
<style>
.w{height:100%;background:radial-gradient(300px 220px at 70% 30%,rgba(77,107,254,.35),transparent 72%),#070b18;position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif}
.grid{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px,transparent 1px);background-size:32px 32px;-webkit-mask-image:radial-gradient(ellipse 70% 70% at 50% 40%,#000,transparent 85%);mask-image:radial-gradient(ellipse 70% 70% at 50% 40%,#000,transparent 85%)}
.tag{position:absolute;left:18px;top:14px;font-family:Consolas,monospace;font-size:9px;color:#6f86d8;letter-spacing:.12em}
.bubble{position:absolute;left:40px;top:56px;background:#fff;color:#1b2340;font-size:11.5px;font-weight:600;padding:8px 13px;border-radius:14px;border-bottom-left-radius:4px;box-shadow:0 10px 22px -12px rgba(0,0,0,.8);animation:fl 2.8s ease-in-out infinite}
@keyframes fl{50%{transform:translateY(-5px)}}
.bub{position:absolute;border-radius:50%;border:1.6px solid rgba(150,185,255,.65);animation:up 2.6s ease-in infinite}
@keyframes up{0%{transform:translateY(0) scale(.7);opacity:0}20%{opacity:1}100%{transform:translateY(-120px) scale(1.15);opacity:0}}
.fish{position:absolute;right:64px;bottom:52px;width:210px;height:170px;animation:float 3s ease-in-out infinite;cursor:grab;filter:drop-shadow(0 22px 26px rgba(20,60,200,.45))}
@keyframes float{50%{transform:translateY(-8px) rotate(-2deg)}}
.cap{position:absolute;left:18px;bottom:14px;font-size:10px;color:#8fa2d8}
.cap b{color:#c3d0ff;font-weight:600}
</style>
<div class="w">
 <div class="grid"></div>
 <span class="tag">DEEPSEEK 大肥鱼 · 桌宠挂件</span>
 <div class="bubble">在写代码呢，别戳我～</div>
 <span class="bub" style="left:432px;top:238px;width:12px;height:12px"></span>
 <span class="bub" style="left:446px;top:212px;width:18px;height:18px;animation-delay:.6s"></span>
 <span class="bub" style="left:462px;top:182px;width:10px;height:10px;animation-delay:1.2s"></span>
 <svg class="fish" viewBox="0 0 210 170">
  <defs>
   <linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f8bff"/><stop offset="1" stop-color="#3550e0"/></linearGradient>
   <radialGradient id="belly" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#dfe8ff"/><stop offset="1" stop-color="#9fb4ff"/></radialGradient>
  </defs>
  <path d="M168 86 C 196 52, 206 46, 200 86 C 210 124, 196 120, 168 92 Z" fill="#3f5cf0"/>
  <ellipse cx="102" cy="86" rx="82" ry="62" fill="url(#fg)"/>
  <ellipse cx="98" cy="104" rx="54" ry="36" fill="url(#belly)" opacity=".92"/>
  <path d="M62 34 C 70 18, 86 14, 96 28 C 84 28, 74 34, 68 44 Z" fill="#4a66f5"/>
  <circle cx="70" cy="74" r="16" fill="#fff"/><circle cx="73" cy="76" r="8.5" fill="#18224a"/><circle cx="76" cy="72" r="2.6" fill="#fff"/>
  <circle cx="112" cy="74" r="16" fill="#fff"/><circle cx="115" cy="76" r="8.5" fill="#18224a"/><circle cx="118" cy="72" r="2.6" fill="#fff"/>
  <path d="M84 96 Q 92 104 100 96" stroke="#22306b" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="52" cy="86" rx="6" ry="3.4" fill="#ff9bb5" opacity=".65"/><ellipse cx="128" cy="86" rx="6" ry="3.4" fill="#ff9bb5" opacity=".65"/>
  <path d="M62 122 C 74 140, 96 142, 110 128 C 96 132, 78 130, 62 122 Z" fill="#3a55e6"/>
 </svg>
 <div class="cap"><b>点击</b> 吐泡泡 + 说话　<b>按住</b> 拖拽　<b>鼠标靠近</b> 眼睛跟随</div>
</div>`,

  'pet-02': `
<style>
.w{height:100%;background:linear-gradient(150deg,#eef2ff,#fdf2f8);position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif;display:flex;align-items:center;justify-content:center}
.tag{position:absolute;left:18px;top:14px;font-family:Consolas,monospace;font-size:9px;color:#8a8fd0;letter-spacing:.12em}
.blob{position:relative;width:150px;height:140px;margin-top:36px;animation:breathe 2.4s ease-in-out infinite alternate}
@keyframes breathe{to{transform:scale(1.045)}}
.body{position:absolute;inset:0;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 36% 30%,#fff,#eef1ff 62%,#dfe5ff);box-shadow:0 26px 40px -22px rgba(80,100,200,.5),inset 0 -10px 18px rgba(190,200,255,.5)}
.ear{position:absolute;top:-12px;width:26px;height:30px;background:#fff;border-radius:50% 50% 40% 40%;box-shadow:0 4px 8px -6px rgba(80,100,200,.5)}
.ear.l{left:22px;transform:rotate(-14deg)}.ear.r{right:22px;transform:rotate(14deg)}
.eye{position:absolute;top:58px;width:15px;height:19px;border-radius:50%;background:#1c2140}
.eye.l{left:44px}.eye.r{right:44px}
.eye:after{content:"";position:absolute;left:3px;top:3px;width:5px;height:5px;border-radius:50%;background:#fff}
.blush{position:absolute;top:80px;width:20px;height:11px;border-radius:50%;background:#ffb3c8;opacity:.75}
.blush.l{left:26px}.blush.r{right:26px}
.mouth{position:absolute;left:66px;top:84px;width:18px;height:9px;border-bottom:2.4px solid #2a3160;border-radius:0 0 50% 50%}
.hair{position:absolute;left:70px;top:-24px;width:10px;height:26px;border-radius:50% 50% 0 0;border-left:3px solid #6d7bff;border-top:3px solid #6d7bff;transform:rotate(12deg)}
.bubble{position:absolute;left:352px;top:74px;width:230px;background:#fff;border-radius:16px;padding:12px 16px;box-shadow:0 18px 36px -20px rgba(60,70,150,.45);font-size:13px;color:#2a3160;line-height:1.6}
.bubble:before{content:"";position:absolute;left:-8px;top:26px;width:16px;height:16px;background:#fff;transform:rotate(45deg);border-radius:3px}
.bubble small{display:block;margin-top:6px;font-size:10px;color:#9aa0c8}
.hearts{position:absolute;left:150px;top:92px;font-size:16px;animation:pop 2.2s ease-in-out infinite}
@keyframes pop{50%{transform:translate(-14px,-16px) scale(1.15);opacity:.7}}
.cap{position:absolute;left:18px;bottom:14px;font-size:10px;color:#8a90c0}
.cap b{color:#4c6ef5;font-weight:600}
</style>
<div class="w">
 <span class="tag">豆包桌宠 · 白色小团子</span>
 <div class="blob">
  <div class="ear l"></div><div class="ear r"></div>
  <div class="body"></div>
  <div class="hair"></div>
  <div class="eye l"></div><div class="eye r"></div>
  <div class="blush l"></div><div class="blush r"></div>
  <div class="mouth"></div>
 </div>
 <span class="hearts">💗</span>
 <div class="bubble">今天也要早点睡呀～<small>点击随机换一句 · 双击转圈冒爱心</small></div>
 <div class="cap"><b>待机</b> 呼吸 + 随机眨眼　<b>悬停</b> 抬头看你　<b>点击</b> 气泡对话</div>
</div>`,

  'pet-03': `
<style>
.w{height:100%;background:#0b0d14;position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif}
.chat{position:absolute;inset:0;padding:20px 24px;display:flex;flex-direction:column;gap:10px}
.chat .row{display:flex;gap:8px;align-items:center}
.chat .row.r{justify-content:flex-end}
.msg{font-size:11px;padding:8px 12px;border-radius:12px;background:#20232f;color:#cfd3e6;max-width:250px;line-height:1.55}
.msg.me{background:#e8eaf2;color:#1a1c26}
.tag{font-family:Consolas,monospace;font-size:9px;color:#6c7690;letter-spacing:.12em;margin-bottom:2px}
.pet{position:absolute;left:300px;bottom:66px;width:64px;height:90px}
.blk{position:absolute;left:0;top:0;width:60px;height:60px;border-radius:16px;background:#0d0d0d;border:1.5px solid #2a2e3d;box-shadow:0 12px 24px -10px rgba(0,0,0,.9);display:grid;place-items:center;animation:spin 12s linear infinite}
@keyframes spin{50%{transform:rotate(-6deg)}}
.leg{position:absolute;bottom:0;width:8px;height:16px;border-radius:4px;background:#2a2e3d;animation:walk .5s ease-in-out infinite alternate}
.leg.l{left:14px}.leg.r{right:14px;animation-delay:.25s}
@keyframes walk{to{transform:translateY(-3px)}}
.bubble{position:absolute;left:376px;bottom:120px;background:#fff;color:#1a1c26;font-size:11.5px;font-weight:600;padding:7px 12px;border-radius:12px;box-shadow:0 10px 20px -10px rgba(0,0,0,.8)}
.bubble:after{content:"";position:absolute;left:-6px;bottom:8px;width:12px;height:12px;background:#fff;transform:rotate(45deg);border-radius:2px}
.toast{position:absolute;left:50%;top:52px;transform:translateX(-50%);background:#0f1118;border:1px solid #2a2e3d;color:#cfd3e6;font-size:10px;padding:6px 12px;border-radius:10px;letter-spacing:.02em}
.toast i{font-style:normal;color:#10a37f}
.cap{position:absolute;left:22px;bottom:14px;font-size:10px;color:#7b8399}
.cap b{color:#cfd3e6;font-weight:600}
</style>
<div class="w">
 <div class="chat">
  <span class="tag">CHATGPT 桌宠 · 散步 + 光标跟随</span>
  <div class="row"><div class="msg">有什么可以帮你的？</div></div>
  <div class="row r"><div class="msg me">帮我写个提示词库首页</div></div>
  <div class="row"><div class="msg">已收到，正在为你处理…</div></div>
 </div>
 <div class="toast"><i>●</i> 正在思考… → 已收到，正在为你处理</div>
 <div class="bubble">有什么可以帮你的？</div>
 <div class="pet">
  <div class="blk">
   <svg width="34" height="34" viewBox="0 0 40 40"><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M20 6 A14 14 0 0 1 32 20"/><path d="M20 34 A14 14 0 0 1 8 20"/><path d="M12.8 9.6 A14 14 0 0 1 27.2 9.6"/><path d="M27.2 30.4 A14 14 0 0 1 12.8 30.4"/><path d="M8 14 A14 14 0 0 0 8 26"/><path d="M32 26 A14 14 0 0 0 32 14"/></g></svg>
  </div>
  <div class="leg l"></div><div class="leg r"></div>
 </div>
 <div class="cap"><b>底部来回散步</b> <b>悬停</b> 停下看你　<b>点击</b> 打字消息条　<b>按住</b> 拎起来</div>
</div>`,

  'pet-04': `
<style>
.w{height:100%;background:linear-gradient(#bfe6a8,#9ad481);position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif;image-rendering:pixelated}
.grass{position:absolute;left:0;right:0;bottom:0;height:86px;background:#7cc466;box-shadow:inset 0 4px 0 #92d478}
.tree{position:absolute;bottom:86px;width:44px;height:64px;background:#2f7a3a;box-shadow:inset 0 -8px 0 #235c2c}
.tree:after{content:"";position:absolute;left:16px;bottom:-22px;width:12px;height:22px;background:#7a4a25}
.tag{position:absolute;left:18px;top:14px;font-family:Consolas,monospace;font-size:9px;color:#2e5c22;letter-spacing:.12em}
.cat{position:absolute;left:420px;bottom:96px;width:96px;height:96px}
.bubble{position:absolute;left:352px;bottom:200px;background:#fff;border:2px solid #2b2b2b;font-family:Consolas,monospace;font-size:11px;padding:5px 9px;border-radius:4px;box-shadow:3px 3px 0 #2b2b2b}
.cap{position:absolute;left:18px;bottom:12px;font-size:10px;color:#1f4a1c;font-family:Consolas,monospace}
.cap b{background:#1f4a1c;color:#d9f5c9;padding:1px 5px;font-weight:600}
</style>
<div class="w">
 <div class="grass"></div>
 <div class="tree" style="left:60px"></div>
 <div class="tree" style="left:530px;transform:scale(1.15)"></div>
 <span class="tag">PIXEL CAT · 像素猫猫桌宠</span>
 <div class="bubble">喵～</div>
 <svg class="cat" id="cat" viewBox="0 0 14 12" shape-rendering="crispEdges"></svg>
 <div class="cap"><b>双击</b> 喵一声（Web Audio 合成）　<b>拖动</b> 换位置并记住　<b>贴边</b> 会趴边</div>
</div>
<script>
(function(){
  var map = [
    "..OO......OO..",
    ".OOOO....OOOO.",
    ".OOOOOOOOOOOO.",
    "OOOOOOOOOOOOOO",
    "OOWWOOOOOOWWOO",
    "OOWKOOOOOOKWOO",
    "OOWKOOOOOOKWOO",
    "OOWWOOOOOOWWOO",
    "OOOOWWKKWWOOOO",
    ".OOWWWWWWWWOO.",
    ".OOWWWWWWWWOO.",
    "..OO.WWWW.OO.."
  ];
  var col = { O: '#e8a33d', W: '#fff7ea', K: '#2b2520' };
  var svg = document.getElementById('cat');
  var ns = 'http://www.w3.org/2000/svg';
  map.forEach(function(row, y){
    row.split('').forEach(function(ch, x){
      if (!col[ch]) return;
      var r = document.createElementNS(ns, 'rect');
      r.setAttribute('x', x); r.setAttribute('y', y);
      r.setAttribute('width', 1.02); r.setAttribute('height', 1.02);
      r.setAttribute('fill', col[ch]);
      svg.appendChild(r);
    });
  });
})();
</script>`,

  'pet-05': `
<style>
.w{height:100%;background:#fff7ea;position:relative;overflow:hidden;font-family:"Microsoft YaHei",system-ui,sans-serif;display:flex;align-items:center;justify-content:center}
.card{background:#fff;border-radius:20px;padding:22px 26px;box-shadow:0 24px 44px -26px rgba(120,80,20,.45);display:flex;align-items:center;gap:22px}
.card h3{margin:0 0 6px;font-size:18px;color:#3a2a10}
.card p{margin:0;font-size:11.5px;color:#9a7c4a;line-height:1.7}
.tag{position:absolute;left:18px;top:14px;font-family:Consolas,monospace;font-size:9px;color:#b08a4a;letter-spacing:.12em}
.pet{width:150px;height:150px;animation:bounce 0.45s ease-out infinite alternate}
@keyframes bounce{50%{transform:translateY(-7px)}}
.tail{transform-origin:118px 96px;animation:wag .8s ease-in-out infinite alternate}
@keyframes wag{from{transform:rotate(-12deg)}to{transform:rotate(14deg)}}
.conf{position:absolute;width:7px;height:10px;border-radius:2px;opacity:.9}
.cap{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:10.5px;color:#b08a4a}
</style>
<div class="w">
 <span class="tag">SHIBA INU · 柴犬桌宠</span>
 <span class="conf" style="left:300px;top:96px;background:#ff6b6b;transform:rotate(20deg)"></span>
 <span class="conf" style="left:340px;top:60px;background:#ffd93d;transform:rotate(-30deg)"></span>
 <span class="conf" style="left:280px;top:150px;background:#6bcB77;transform:rotate(45deg)"></span>
 <span class="conf" style="left:368px;top:130px;background:#4d96ff;transform:rotate(-12deg)"></span>
 <span class="conf" style="left:326px;top:176px;background:#ff9f45;transform:rotate(60deg)"></span>
 <div class="card">
  <svg class="pet" viewBox="0 0 160 160">
   <ellipse cx="80" cy="132" rx="46" ry="12" fill="#f0e2c8"/>
   <path class="tail" d="M112 104 C 140 98, 150 70, 132 58 C 126 54, 118 60, 123 68 C 130 78, 120 92, 106 96 Z" fill="#e8a33d"/>
   <ellipse cx="80" cy="112" rx="42" ry="34" fill="#e8a33d"/>
   <ellipse cx="80" cy="120" rx="24" ry="22" fill="#fff7ea"/>
   <path d="M40 58 L 46 26 L 66 46 Z" fill="#e8a33d"/><path d="M44 50 L 48 34 L 58 46 Z" fill="#f7d9b0"/>
   <path d="M120 58 L 114 26 L 94 46 Z" fill="#e8a33d"/><path d="M116 50 L 112 34 L 102 46 Z" fill="#f7d9b0"/>
   <circle cx="80" cy="72" r="38" fill="#e8a33d"/>
   <ellipse cx="62" cy="82" rx="16" ry="13" fill="#fff7ea"/><ellipse cx="98" cy="82" rx="16" ry="13" fill="#fff7ea"/>
   <circle cx="64" cy="70" r="4.6" fill="#2b2520"/><circle cx="96" cy="70" r="4.6" fill="#2b2520"/>
   <circle cx="65.5" cy="68.4" r="1.5" fill="#fff"/><circle cx="97.5" cy="68.4" r="1.5" fill="#fff"/>
   <ellipse cx="80" cy="82" rx="6" ry="4.4" fill="#2b2520"/>
   <path d="M80 86 Q 74 93 68 89 M80 86 Q 86 93 92 89" stroke="#2b2520" stroke-width="2.4" fill="none" stroke-linecap="round"/>
   <ellipse cx="54" cy="86" rx="6" ry="3.4" fill="#ffb08a" opacity=".7"/><ellipse cx="106" cy="86" rx="6" ry="3.4" fill="#ffb08a" opacity=".7"/>
  </svg>
  <div>
   <h3>柴犬桌宠</h3>
   <p>卷尾巴摇摆 · 悬停歪头<br>单击跳一下 + 12 片纸屑撒花<br>拖动换位置 · 双击隐身</p>
  </div>
 </div>
 <div class="cap">单击撒花 · 拖动换位置 · 双击隐身（右键切换显示）</div>
</div>`

};