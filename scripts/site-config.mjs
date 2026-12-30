// 站点全局配置 —— 换独立域名时只改这里
// 1) 把 SITE_URL 改成你的域名（结尾带 /），比如 'https://zhiye.example.com/'
// 2) 在仓库根目录加一个 CNAME 文件，内容只写域名（不带 https://）
// 3) 重新执行：node scripts/build-previews.mjs && node scripts/build-pages.mjs，然后提交推送
// 4) index.html / og.html 里的 canonical、og:url、og:image 也搜一下 yyhfg.github.io 一并替换
export const SITE_URL = 'https://yyhfg.github.io/zhiye/';
export const SITE_NAME = '织页 · 网页提示词库';
export const SITE_BRAND = '织页';
export const GITHUB_REPO = 'https://github.com/yyhfg/zhiye';
export const SUBMIT_URL = 'https://github.com/yyhfg/zhiye/issues/new?template=submit-prompt.yml';