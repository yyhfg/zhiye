/* ============================================================
   织页 · 网页提示词库
   纯原生 JS：搜索 / 筛选 / 收藏 / 复制 / 详情弹窗 / 深浅色
   ============================================================ */
(() => {
  'use strict';

  const DATA = window.PROMPT_LIBRARY;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  if (!DATA || !Array.isArray(DATA.prompts)) {
    document.body.innerHTML = '<div style="padding:80px 24px;text-align:center;font-family:sans-serif;line-height:1.8">数据文件 <code>data/prompts.js</code> 没有加载成功，请确认文件完整后刷新。</div>';
    return;
  }

  const PROMPTS = DATA.prompts;
  const CATS = DATA.categories;
  const TYPES = DATA.types || [{ id: 'all', name: '全部', icon: '🗂' }];
  const CAT_MAP = new Map(CATS.map((c) => [c.id, c]));
  const TYPE_MAP = new Map(TYPES.map((t) => [t.id, t]));
  const PAGE = 24;
  const FAV_KEY = 'zhiye:favs';
  const THEME_KEY = 'zhiye:theme';
  const PAID_KEY = 'zhiye:paid';

  /* DOM 引用 */
  const grid = $('#grid');
  const modal = $('#modal');
  const searchInput = $('#searchInput');
  const searchWrap = $('#searchWrap');
  const emptyState = $('#emptyState');
  const loadMoreBtn = $('#loadMore');

  const state = {
    q: '',
    type: 'all',
    cat: 'all',
    favOnly: false,
    limit: PAGE,
    favs: new Set(loadFavs()),
    paid: new Set(loadPaid())
  };

  let modalPrompt = null;
  let payPrompt = null;
  let toastTimer = 0;
  let searchTimer = 0;

  /* ---------- 小工具 ---------- */
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function loadFavs() {
    try {
      const arr = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...state.favs])); } catch (e) { /* 忽略隐私模式报错 */ }
  }

  /* 付费提示词：一次性买断（¥5），解锁状态记在 localStorage */
  function loadPaid() {
    try {
      const arr = JSON.parse(localStorage.getItem(PAID_KEY) || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  function savePaid() {
    try { localStorage.setItem(PAID_KEY, JSON.stringify([...state.paid])); } catch (e) { /* 忽略 */ }
  }
  const isPaid = (p) => Number(p.price) > 0;
  const isLocked = (p) => isPaid(p) && !state.paid.has(p.id);
  function lockedText(p) {
    return '🔒 已锁定 · 付费提示词（¥' + p.price + ' 一次性解锁，永久有效）\n\n'
      + (p.teaser || p.note || '解锁后可查看完整提示词。')
      + '\n\n—— 解锁后这里会显示完整的、可直接复制给 AI 的提示词。';
  }

  /* 复制用文本：每条提示词本身就是完整一段话 */
  function fullPrompt(p) {
    return String(p.prompt || '').trim();
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* 落到降级方案 */ }
    return legacyCopy(text);
  }
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { /* noop */ }
    ta.remove();
    return ok;
  }

  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
  }

  function flash(btn, text) {
    if (!btn) return;
    if (!btn.dataset.orig) btn.dataset.orig = btn.innerHTML;
    btn.classList.add('copied');
    btn.innerHTML = esc(text);
    clearTimeout(btn._t);
    btn._t = setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = btn.dataset.orig;
    }, 1500);
  }

  async function doCopy(text, btn, okMsg) {
    const ok = await copyText(text);
    if (ok) {
      toast(okMsg || '已复制到剪贴板');
      if (btn) flash(btn, '已复制 ✓');
    } else {
      toast('复制失败，请手动选择文字复制');
    }
  }

  /* ---------- 筛选 ---------- */
  function matches(p) {
    if (state.type !== 'all' && p.type !== state.type) return false;
    if (state.cat !== 'all' && p.cat !== state.cat) return false;
    if (state.favOnly && !state.favs.has(p.id)) return false;
    if (state.q) {
      const cat = CAT_MAP.get(p.cat);
      const type = TYPE_MAP.get(p.type);
      const hay = [
        p.title, p.prompt, p.note || '',
        (p.tags || []).join(' '), (p.tools || []).join(' '),
        cat ? cat.name : '', type ? type.name : ''
      ].join(' ').toLowerCase();
      const terms = state.q.split(/\s+/).filter(Boolean);
      for (const t of terms) if (!hay.includes(t)) return false;
    }
    return true;
  }

  /* ---------- 渲染 ---------- */
  function buildTypeTabs() {
    $('#typeTabs').innerHTML = TYPES.map((t) => {
      const n = t.id === 'all' ? PROMPTS.length : PROMPTS.filter((p) => p.type === t.id).length;
      const on = t.id === 'all';
      return `<button class="type-tab${on ? ' active' : ''}" type="button" role="tab" data-type="${esc(t.id)}" aria-selected="${on ? 'true' : 'false'}">${t.icon} ${esc(t.name)} <em>${n}</em></button>`;
    }).join('');
  }

  function buildChips() {
    const counts = {};
    PROMPTS.forEach((p) => { counts[p.cat] = (counts[p.cat] || 0) + 1; });
    $('#catRow').innerHTML =
      `<button class="cat-chip active" type="button" role="tab" data-cat="all" aria-selected="true">🗂 全部 <em>${PROMPTS.length}</em></button>` +
      CATS.map((c) =>
        `<button class="cat-chip" type="button" role="tab" data-cat="${esc(c.id)}" aria-selected="false">${c.icon} ${esc(c.name)} <em>${counts[c.id] || 0}</em></button>`
      ).join('');
  }

  function typeBadge(p) {
    const t = TYPE_MAP.get(p.type);
    if (!t) return '';
    return `<span class="badge type-${esc(p.type)}">${t.icon} ${esc(t.name)}</span>`;
  }

  function previewSrc(id) {
    return 'assets/previews/' + encodeURIComponent(id) + '.png';
  }

  /* 互动演示：previews/<id>.html 是一个 640×400 的迷你演示页，放进 iframe 里按比例缩放 */
  function demoSrc(id) {
    return 'previews/' + encodeURIComponent(id) + '.html';
  }
  let modalView = 'live';

  function setPreviewView(id, view) {
    modalView = view === 'img' ? 'img' : 'live';
    $$('.pv-tab').forEach((b) => {
      const on = b.dataset.view === modalView;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const img = $('#mPreview'), demo = $('#mDemo'), reload = $('#mDemoReload'), hint = $('#pvHint'), open = $('#mDemoOpen');
    if (!img || !demo) return;
    if (modalView === 'live') {
      /* 先显示 iframe 再设 src：隐藏状态下加载会拿到 0×0 视口，canvas 演示就画不出来 */
      demo.hidden = false;
      img.hidden = true;
      if (reload) reload.hidden = false;
      if (open) { open.href = demoSrc(id); open.hidden = false; }
      if (demo.dataset.id !== id) {
        demo.src = demoSrc(id);
        demo.dataset.id = id;
      }
      if (hint) hint.textContent = '在演示里悬停、点击，试试真实交互';
      requestAnimationFrame(fitDemo);
    } else {
      demo.hidden = true;
      img.hidden = false;
      if (reload) reload.hidden = true;
      if (open) open.hidden = true;
      demo.removeAttribute('src');
      demo.dataset.id = '';
      if (hint) hint.textContent = '静态效果图 · 点「互动演示」可上手试玩';
    }
  }

  function fitDemo() {
    const box = $('#mPreviewBox'), demo = $('#mDemo');
    if (!box || !demo || demo.hidden) return;
    const w = box.clientWidth;
    if (!w) return;
    demo.style.transform = 'scale(' + (w / 640) + ')';
  }

  function cardHTML(p) {
    const c = CAT_MAP.get(p.cat) || { name: p.cat, icon: '✦' };
    const faved = state.favs.has(p.id);
    const tags = (p.tags || []).slice(0, 4)
      .map((t) => `<span class="tag" data-tag="${esc(t)}" title="按这个标签搜索">#${esc(t)}</span>`).join('');
    const tools = p.tools || [];
    const toolsShort = tools.length ? '推荐：' + tools.slice(0, 3).join(' · ') + (tools.length > 3 ? ' 等' : '') : '';
    const locked = isLocked(p);
    const priceBadge = isPaid(p)
      ? `<span class="badge price${locked ? '' : ' ok'}">${locked ? '💎 ¥' + esc(p.price) + ' 付费' : '✓ 已解锁'}</span>`
      : '';
    return `
<article class="card" data-id="${esc(p.id)}" data-type="${esc(p.type)}" tabindex="0">
  <div class="card-thumb"><img src="${previewSrc(p.id)}" alt="${esc(p.title)} · 效果预览" decoding="async" width="640" height="400" /><button class="thumb-play" type="button" data-act="demo" title="打开互动演示" aria-label="打开互动演示">▶ 试玩</button></div>
  <div class="card-body">
    <div class="card-top">
      <span class="badge">${c.icon} ${esc(c.name)}</span>
      ${typeBadge(p)}
      ${priceBadge}
    </div>
    <h3 class="card-title">${esc(p.title)}</h3>
    ${locked
      ? `<div class="prompt-clip locked"><p class="card-prompt">🔒 付费提示词 · ¥${esc(p.price)} 一次性解锁：${esc(p.teaser || '解锁后可查看完整提示词')}</p></div>`
      : `<div class="prompt-clip"><p class="card-prompt">${esc(p.prompt)}</p></div>`}
    <div class="card-tags">${tags}</div>
    <div class="card-foot">
      <span class="models" title="${esc(tools.join(' / '))}">${esc(toolsShort)}</span>
      <div class="actions">
        <button class="icon-btn fav-btn${faved ? ' on' : ''}" type="button" data-act="fav" aria-label="${faved ? '取消收藏' : '收藏'}" aria-pressed="${faved ? 'true' : 'false'}" title="${faved ? '取消收藏' : '收藏'}">${faved ? '♥' : '♡'}</button>
        <button class="copy-btn${locked ? ' pay-btn' : ''}" type="button" data-act="copy" title="${locked ? '付费解锁后复制' : '复制完整提示词'}">${locked ? '¥' + esc(p.price) + ' 解锁' : '复制'}</button>
      </div>
    </div>
  </div>
</article>`;
  }

  function syncUI() {
    $$('.type-tab').forEach((b) => {
      const on = b.dataset.type === state.type;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    $$('.cat-chip').forEach((b) => {
      const on = b.dataset.cat === state.cat;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    const favBtn = $('#favFilterBtn');
    favBtn.classList.toggle('active', state.favOnly);
    favBtn.setAttribute('aria-pressed', state.favOnly ? 'true' : 'false');
    $('#favCount').textContent = state.favs.size;
  }

  function render(animate) {
    const list = PROMPTS.filter(matches);
    const shown = list.slice(0, state.limit);

    grid.innerHTML = shown.map(cardHTML).join('');
    if (animate) {
      grid.classList.remove('switching');
      void grid.offsetWidth;
      grid.classList.add('switching');
    }

    /* 数量与筛选提示 */
    $('#resultCount').textContent = list.length;
    const parts = [];
    if (state.type !== 'all') { const t = TYPE_MAP.get(state.type); if (t) parts.push(t.name + '类'); }
    if (state.cat !== 'all') { const c = CAT_MAP.get(state.cat); if (c) parts.push(c.name); }
    if (state.favOnly) parts.push('我的收藏');
    if (state.q) parts.push('搜索 “' + state.q + '”');
    $('#filterHint').textContent = parts.length ? ' · ' + parts.join(' · ') : '';

    /* 空状态 */
    if (list.length === 0) {
      emptyState.hidden = false;
      if (state.favOnly && state.favs.size === 0) {
        $('#emptyIco').textContent = '♡';
        $('#emptyTitle').textContent = '还没有收藏任何提示词';
        $('#emptySub').textContent = '浏览时点卡片右下角的爱心，就能把喜欢的提示词收进这里。';
      } else if (state.favOnly) {
        $('#emptyIco').textContent = '🗂';
        $('#emptyTitle').textContent = '当前筛选条件下没有收藏的提示词';
        $('#emptySub').textContent = '关掉收藏筛选，或者换个关键词试试。';
      } else {
        $('#emptyIco').textContent = '🍃';
        $('#emptyTitle').textContent = '没有找到匹配的提示词';
        $('#emptySub').textContent = '换个关键词试试，或者清空筛选看看全部。';
      }
    } else {
      emptyState.hidden = true;
    }

    /* 加载更多 */
    if (shown.length < list.length) {
      loadMoreBtn.hidden = false;
      loadMoreBtn.textContent = `加载更多（还有 ${list.length - shown.length} 条）`;
    } else {
      loadMoreBtn.hidden = true;
    }

    syncUI();
  }

  /* ---------- 收藏 ---------- */
  function toggleFav(id) {
    const had = state.favs.has(id);
    if (had) state.favs.delete(id); else state.favs.add(id);
    saveFavs();
    toast(had ? '已取消收藏' : '已收藏 ♥');
    render(false);
    if (modalPrompt && modalPrompt.id === id) updateModalFav();
  }

  /* ---------- 详情弹窗 ---------- */
  function setHash(id) {
    try { history.replaceState(null, '', '#p=' + encodeURIComponent(id)); } catch (e) { /* file:// 下忽略 */ }
  }
  function clearHash() {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* 忽略 */ }
  }

  function updateModalFav() {
    if (!modalPrompt) return;
    const on = state.favs.has(modalPrompt.id);
    const b = $('#mFav');
    b.classList.toggle('on', on);
    b.textContent = on ? '♥ 已收藏' : '♡ 收藏';
  }

  function openModal(id, pushHash = true, view = 'live') {
    const p = PROMPTS.find((x) => x.id === id);
    if (!p) return;
    modalPrompt = p;

    const c = CAT_MAP.get(p.cat) || { name: p.cat, icon: '✦' };
    const t = TYPE_MAP.get(p.type) || { name: p.type, icon: '' };
    const locked = isLocked(p);
    $('#mBadges').innerHTML =
      `<span class="badge">${c.icon} ${esc(c.name)}</span>` +
      `<span class="badge type-${esc(p.type)}">${t.icon} ${esc(t.name)}${t.id && t.id !== 'all' ? '类' : ''}</span>` +
      (isPaid(p) ? `<span class="badge price${locked ? '' : ' ok'}">${locked ? '💎 ¥' + esc(p.price) + ' 付费 · 一次性解锁' : '✓ 已解锁'}</span>` : '');
    $('#mTitle').textContent = p.title;
    $('#mTags').innerHTML = (p.tags || []).map((x) => `<span class="tag">#${esc(x)}</span>`).join('');
    $('#mPrompt').textContent = locked ? lockedText(p) : p.prompt;
    $('#mPrompt').classList.toggle('locked', locked);
    $('#mPayWall').hidden = !locked;
    if (locked) $('#mPayPrice').textContent = p.price;
    const pv = $('#mPreview');
    pv.src = previewSrc(p.id);
    pv.alt = p.title + ' · 效果预览';

    $('#mNoteSec').hidden = !p.note;
    $('#mNote').textContent = p.note || '';

    $('#mTools').innerHTML = (p.tools || []).map((m) => `<span class="model-pill">${esc(m)}</span>`).join('');

    const copyAll = $('#mCopyAll');
    copyAll.classList.remove('copied');
    copyAll.textContent = locked ? '¥' + p.price + ' 解锁并复制' : '复制提示词';

    updateModalFav();
    if (!modal.open) modal.showModal();
    document.body.classList.add('modal-open');
    const box = modal.querySelector('.modal-box');
    if (box) box.scrollTop = 0;
    setPreviewView(p.id, view);
    requestAnimationFrame(fitDemo);
    if (pushHash) setHash(p.id);
  }

  function openFromHash() {
    const m = location.hash.match(/^#p=(.+)$/);
    if (!m) return;
    let id;
    try { id = decodeURIComponent(m[1]); } catch (e) { return; }
    if (PROMPTS.some((p) => p.id === id)) openModal(id, false);
  }

  /* ---------- 事件绑定 ---------- */
  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.card');
    if (!card) return;

    const tagEl = e.target.closest('.tag');
    if (tagEl && tagEl.dataset.tag && !e.target.closest('[data-act]')) {
      setQuery(tagEl.dataset.tag);
      return;
    }

    const actEl = e.target.closest('[data-act]');
    if (actEl) {
      const p = PROMPTS.find((x) => x.id === card.dataset.id);
      if (!p) return;
      if (actEl.dataset.act === 'demo') openModal(p.id, true, 'live');
      else if (actEl.dataset.act === 'copy') {
        if (isLocked(p)) openPay(p);
        else doCopy(fullPrompt(p), actEl, '已复制提示词，去粘贴给 AI 吧');
      }
      else if (actEl.dataset.act === 'fav') toggleFav(p.id);
      return;
    }
    openModal(card.dataset.id);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.card');
    if (!card || e.target !== card) return;
    e.preventDefault();
    openModal(card.dataset.id);
  });

  $('#typeTabs').addEventListener('click', (e) => {
    const btn = e.target.closest('.type-tab');
    if (!btn) return;
    state.type = btn.dataset.type;
    if (state.type !== 'all') state.cat = 'all';
    state.limit = PAGE;
    render(true);
  });

  $('#catRow').addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-chip');
    if (!btn) return;
    const cat = btn.dataset.cat;
    state.cat = state.cat === cat ? 'all' : cat;
    if (state.cat !== 'all') state.type = 'all';
    state.limit = PAGE;
    render(true);
  });

  $('#favFilterBtn').addEventListener('click', () => {
    state.favOnly = !state.favOnly;
    state.limit = PAGE;
    render(true);
  });

  $('#randomBtn').addEventListener('click', () => {
    const pool = PROMPTS.filter(matches);
    const arr = pool.length ? pool : PROMPTS;
    const p = arr[Math.floor(Math.random() * arr.length)];
    openModal(p.id);
  });

  loadMoreBtn.addEventListener('click', () => {
    state.limit += PAGE;
    render(false);
  });

  $('#resetFilters').addEventListener('click', () => {
    state.q = '';
    state.type = 'all';
    state.cat = 'all';
    state.favOnly = false;
    state.limit = PAGE;
    searchInput.value = '';
    updateSearchUI();
    render(true);
  });

  /* 搜索 */
  function updateSearchUI() {
    const v = searchInput.value.trim();
    searchWrap.classList.toggle('has-value', v.length > 0);
    $('#searchClear').hidden = v.length === 0;
  }
  function setQuery(q) {
    searchInput.value = q;
    state.q = q.trim().toLowerCase();
    state.limit = PAGE;
    updateSearchUI();
    render(true);
    const tb = $('#toolbar');
    if (tb && tb.getBoundingClientRect().top < 0) tb.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  searchInput.addEventListener('input', () => {
    updateSearchUI();
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = searchInput.value.trim().toLowerCase();
      state.limit = PAGE;
      render(true);
    }, 140);
  });
  $('#searchClear').addEventListener('click', () => {
    setQuery('');
    searchInput.focus();
  });

  /* 弹窗事件 */
  $('#modalClose').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    modalPrompt = null;
    const demo = $('#mDemo');
    if (demo) { demo.removeAttribute('src'); demo.dataset.id = ''; }
    if (location.hash.startsWith('#p=')) clearHash();
  });

  /* 互动演示：切换 效果图 / 互动演示、重播、跟随弹窗宽度缩放 */
  $$('.pv-tab').forEach((b) => {
    b.addEventListener('click', () => {
      if (modalPrompt) setPreviewView(modalPrompt.id, b.dataset.view);
    });
  });
  $('#mDemoReload').addEventListener('click', () => {
    const demo = $('#mDemo');
    if (!demo || demo.hidden || !modalPrompt) return;
    demo.src = demoSrc(modalPrompt.id) + '?t=' + Date.now();
  });
  if (window.ResizeObserver) new ResizeObserver(fitDemo).observe($('#mPreviewBox'));
  window.addEventListener('resize', fitDemo);

  $$('#modal [data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!modalPrompt) return;
      if (isLocked(modalPrompt)) { openPay(modalPrompt); return; }
      const val = modalPrompt[btn.dataset.copy];
      if (val) doCopy(val, btn, '已复制');
    });
  });

  $('#mCopyAll').addEventListener('click', () => {
    if (!modalPrompt) return;
    if (isLocked(modalPrompt)) { openPay(modalPrompt); return; }
    doCopy(fullPrompt(modalPrompt), $('#mCopyAll'), '已复制提示词，去粘贴给 AI 吧');
  });

  /* ---------- 付费解锁 ---------- */
  const payModal = $('#payModal');
  function openPay(p) {
    if (!p) return;
    payPrompt = p;
    $('#payTitle').textContent = '解锁：' + p.title;
    $('#payPrice').textContent = '¥' + p.price;
    $('#payPrice2').textContent = '¥' + p.price;
    $('#payCode').textContent = p.id;
    if (!payModal.open) payModal.showModal();
  }
  function closePay() { if (payModal.open) payModal.close(); }
  function unlockPay(p) {
    if (!p) return;
    state.paid.add(p.id);
    savePaid();
    closePay();
    toast('已解锁，感谢支持 🎉');
    render(false);
    if (modalPrompt && modalPrompt.id === p.id) openModal(p.id, false, modalView);
  }
  $('#mPayBtn').addEventListener('click', () => { if (modalPrompt) openPay(modalPrompt); });
  $('#payClose').addEventListener('click', closePay);
  $('#payCancel').addEventListener('click', closePay);
  $('#payDone').addEventListener('click', () => unlockPay(payPrompt));
  payModal.addEventListener('click', (e) => { if (e.target === payModal) closePay(); });
  const payQr = $('#payQr'), payQrPh = $('#payQrPh');
  if (payQr) {
    payQr.addEventListener('load', () => { payQr.hidden = false; if (payQrPh) payQrPh.hidden = true; });
    payQr.addEventListener('error', () => { payQr.hidden = true; if (payQrPh) payQrPh.hidden = false; });
    if (payQr.complete && payQr.naturalWidth > 0) { payQr.hidden = false; if (payQrPh) payQrPh.hidden = true; }
  }

  $('#mFav').addEventListener('click', () => {
    if (modalPrompt) toggleFav(modalPrompt.id);
  });

  window.addEventListener('hashchange', openFromHash);

  /* 快捷键：/ 聚焦搜索框 */
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
    if (modal.open) return;
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  });

  /* 主题切换 */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    const btn = $('#themeToggle');
    if (btn) {
      btn.textContent = t === 'dark' ? '☀' : '☾';
      const label = t === 'dark' ? '切换到浅色模式' : '切换到深色模式';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
  }
  function initTheme() {
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* noop */ }
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  }
  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) { /* noop */ }
  });

  /* ---------- 启动 ---------- */
  function init() {
    initTheme();
    buildTypeTabs();
    buildChips();
    updateSearchUI();
    render(false);
    openFromHash();
  }
  init();
})();