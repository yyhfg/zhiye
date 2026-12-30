// 预览页源码 J：部署上线（deploy-01 ~ 04）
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

};