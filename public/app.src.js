if (!Element.prototype.closest) { Element.prototype.closest = function(s) { var el = this; do { if (el.matches ? el.matches(s) : (el.msMatchesSelector && el.msMatchesSelector(s))) return el; el = el.parentElement || el.parentNode; } while (el && el.nodeType === 1); return null; }; }
if (!Element.prototype.matches) { Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector || function(s){ var m=(this.document||this.ownerDocument).querySelectorAll(s); var i=m.length; while(--i>=0 && m.item(i)!==this){} return i>-1; }; }
if (typeof window.IntersectionObserver === 'undefined') { window.IntersectionObserver = function(cb){ this.observe=function(){}; this.unobserve=function(){}; this.disconnect=function(){}; }; window.__noIO=true; }

(() => {
  'use strict';
  const $ = (s, el=document) => el.querySelector(s);
  const $$ = (s, el=document) => [...el.querySelectorAll(s)];
  const main = $('#main');
  const sidebar = $('#sidebar');
  const topActions = $('#topActions');
  const searchForm = $('#searchForm');
  const searchInput = $('#searchInput');
  const state = { me: null, route: parseHash(), muted: true };

  function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c])); }
  function fmtNum(n){ n = Number(n||0); if(n>=1e6) return (n/1e6).toFixed(n>=1e7?0:1)+'M'; if(n>=1e3) return (n/1e3).toFixed(n>=1e4?0:1)+'K'; return String(n); }
  function timeAgo(ts){
    const s = Math.floor((Date.now()-Number(ts||0))/1000);
    if (s < 60) return 'now';
    const m = Math.floor(s/60); if (m<60) return m+'m';
    const h = Math.floor(m/60); if (h<24) return h+'h';
    const d = Math.floor(h/24); if (d<7) return d+'d';
    const w = Math.floor(d/7); if (w<5) return w+'w';
    const mo = Math.floor(d/30); if (mo<12) return mo+'mo';
    const y = Math.floor(d/365); return y+'y';
  }
  async function api(path, opts={}){
    const res = await fetch(path, { headers: { ...((typeof FormData !== 'undefined' && opts.body instanceof FormData) ? {} : {'Content-Type':'application/json'}), ...(opts.headers||{}) }, credentials:'same-origin', ...opts });
    const text = await res.text();
    let data = null; try { data = text ? JSON.parse(text) : null; } catch { data = { error: text || 'Bad response' }; }
    if (!res.ok) { const err = new Error((data && data.error) || res.statusText || 'Request failed'); err.status = res.status; err.data = data; throw err; }
    return data;
  }
  function parseHash(){
    const h = location.hash.replace(/^#/, '') || '/';
    const [pathPart, qPart] = h.split('?');
    return { path: pathPart || '/', params: new URLSearchParams(qPart || '') };
  }
  function nav(to){ location.hash = to; }
  window.addEventListener('hashchange', () => { state.route = parseHash(); render(); });

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    nav(q ? `#/search?q=${encodeURIComponent(q)}` : '#/');
  });

  function toast(msg, type='info'){
    let box = $('.toast');
    if (!box) { box = document.createElement('div'); box.className = 'toast'; document.body.appendChild(box); }
    box.textContent = msg; box.className = 'toast show ' + type;
    clearTimeout(box._t); box._t = setTimeout(() => box.classList.remove('show'), 2400);
  }
  function avatarHtml(user, cls=''){
    const name = esc((user && user.name) || (user && user.username) || '?');
    const av = user && user.avatar ? String(user.avatar) : '??';
    if (av.startsWith('/uploads/') || /^https?:\/\//i.test(av)) {
      return `<div class="avatar ${cls}" title="${name}" aria-label="${name}"><img src="${esc(av)}" alt="${name}"></div>`;
    }
    const a = esc(av || '??');
    return `<div class="avatar ${cls}" title="${name}" aria-label="${name}">${a}</div>`;
  }

  function renderTopbar(){
    const me = state.me;
    topActions.innerHTML = me
      ? `<a class="btn sm primary" href="#/upload"><svg class="icon" viewBox="0 0 24 24"><path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 21h14"/></svg><span class="hide-mobile">Upload</span></a>
         <a href="#/channel/${encodeURIComponent(me.username)}" aria-label="Your channel">${avatarHtml(me,'')}</a>`
      : `<a class="btn primary sm" href="#/login">Log in</a>`;
  }

  function navItem(hash, icon, label, active){
    return `<a class="nav-item ${active?'active':''}" href="${hash}"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${esc(label)}</span></a>`;
  }
  const icons = {
    home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V21h14V9.8"/>',
    feed:'<path d="M16 3v10"/><path d="M13 6l3-3 3 3"/><path d="M4 14h16M4 19h10"/>',
    upload:'<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 21h14"/>',
    mine:'<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    settings:'<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="M3 12h2m14 0h2M12 3v2m0 14v2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
    studio:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>'
  };
  function renderSidebar(){
    const r = state.route.path;
    const me = state.me;
    let html = '';
    html += navItem('#/', icons.home, 'Home', r === '/' || r === '' );
    if (me) html += navItem('#/following', icons.feed, 'Following', r === '/following');
    html += `<div class="nav-sep"></div>`;
    if (me) {
      html += navItem('#/upload', icons.upload, 'Upload', r === '/upload');
      html += navItem('#/studio', icons.studio, 'Studio', r === '/studio' || r.startsWith('/studio/'));
      html += navItem(`#/channel/${encodeURIComponent(me.username)}`, icons.mine, 'Profile', r === '/channel/'+me.username);
      html += navItem('#/settings', icons.settings, 'Settings', r === '/settings');
    } else {
      html += `<div class="side-note">Log in to upload shorts, follow creators, and comment.<br><a class="btn sm primary" href="#/login">Log in</a></div>`;
    }
    html += `<div class="nav-sep"></div><div class="side-note">Fanly <span style="color:#6d6878">· short videos</span></div>`;
    sidebar.innerHTML = html;
  }
  function pauseAll(except){
    $$('.short video').forEach(v => { if (v !== except) { v.pause(); } });
  }

  function makeShort(v){
    const owner = v.owner || {};
    const desc = (v.desc || '').trim();
    return `
    <article class="short" data-id="${esc(v.id)}">
      <div class="player-shell">
        <video src="${esc(v.src)}" preload="metadata" loop playsinline ${state.muted?'muted':''} data-vid="${esc(v.id)}"></video>
        <div class="play-hint"><span><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></span></div>
        <button class="mute-btn" data-mute aria-label="${state.muted?'Unmute':'Mute'}" title="${state.muted?'Unmute':'Mute'}">
          ${state.muted
            ? '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 5 5M21 9l-5 5"/></svg>'
            : '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>'}
        </button>
        <div class="short-overlay">
          <a class="short-owner" href="#/channel/${encodeURIComponent(owner.username||'')}">
            ${avatarHtml(owner,'md')}
            <div class="short-owner-meta">
              <div class="short-owner-name">@${esc(owner.username||'user')}</div>
              <div class="short-owner-sub">${esc(owner.name||owner.username||'')} · ${fmtNum(v.views)} views</div>
            </div>
          </a>
          <div class="short-cap"><span class="title">${esc(v.title||'Untitled')}</span>${desc ? ` <span class="desc">— ${esc(desc)}</span>` : ''}</div>
        </div>
        <div class="progress-rail"><div class="progress-fill"></div></div>
      </div>
      <div class="short-actions">
        <button class="act like-btn ${v.liked?'liked':''}" data-like="${esc(v.id)}" aria-label="Like">
          <span class="act-bubble"><svg class="icon" viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z"/></svg></span>
          <span class="act-label like-count">${fmtNum(v.likes)}</span>
        </button>
        <a class="act" href="#/watch/${encodeURIComponent(v.id)}" aria-label="Comments">
          <span class="act-bubble"><svg class="icon" viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span>
          <span class="act-label">${fmtNum(v.commentCount||0)}</span>
        </a>
        <button class="act" data-share="${esc(v.id)}" aria-label="Share">
          <span class="act-bubble"><svg class="icon" viewBox="0 0 24 24"><path d="M4 12v7h16v-7"/><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/></svg></span>
          <span class="act-label">Share</span>
        </button>
        ${v.mine ? '' : `
        <button class="act fan-btn ${v.fanned?'fanned':''}" data-fan="${esc(owner.username||'')}" data-vidowner="${esc(v.id)}" aria-label="${v.fanned?'Fanning':'Fan'}">
          <span class="act-bubble"><svg class="icon" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>
          <span class="act-label fan-label">${v.fanned?'Fanning':'Fan'}</span>
        </button>`}
        <a class="act" href="#/channel/${encodeURIComponent(owner.username||'')}" aria-label="Channel">
          <span class="act-bubble" style="padding:0;overflow:hidden">${avatarHtml(owner,'')}</span>
          <span class="act-label">${fmtNum(owner.fans||0)}</span>
        </a>
      </div>
    </article>`;
  }

  async function renderFeed(kind){
    const isFollowing = kind === 'following';
    if (isFollowing && !state.me) return nav('#/login');
    searchInput.value = '';
    main.className = 'main feed-mode';
    main.innerHTML = `
      <div class="feed-wrap">
        <div class="feed-top">
          <div>
            <div class="feed-title">${isFollowing ? 'Following' : 'For you'}</div>
            <div class="feed-sub">${isFollowing ? 'Shorts from creators you fan' : 'Fresh shorts from the community'}</div>
          </div>
        </div>
        <div class="feed-scroller" id="scroller"><div class="empty" style="margin:auto">Loading…</div></div>
      </div>`;

    try {
      const data = await api(isFollowing ? '/api/feed?limit=24' : '/api/videos?sort=new&limit=24');
      const scroller = $('#scroller');
      if (!data.items.length) {
        scroller.innerHTML = `<div class="empty" style="margin:auto"><h2>${isFollowing?'No shorts yet':'No shorts yet'}</h2><p>${isFollowing?'Fan creators to see their shorts here.':'Be the first to post a short.'}</p>${state.me?'<a class="btn primary" href="#/upload">Upload a short</a>':'<a class="btn primary" href="#/login">Log in to upload</a>'}</div>`;
        return;
      }
      scroller.innerHTML = data.items.map(makeShort).join('');
      wireFeed(scroller, data.items);
    } catch(e) {
      $('#scroller').innerHTML = `<div class="empty" style="margin:auto"><h2>Could not load</h2><p>${esc(e.message)}</p></div>`;
    }
  }
  function wireFeed(scroller, items){
    const byId = new Map(items.map(v => [v.id, v]));
    // autoplay observer
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const v = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
          pauseAll(v);
          v.muted = state.muted;
          v.play().catch(()=>{});
          const id = v.dataset.vid;
          // count view (server de-dupes)
          fetch(`/api/videos/${encodeURIComponent(id)}/view`, { method:'POST', credentials:'same-origin' })
            .then(r=>r.json()).then(r => {
              if (r && r.counted) {
                const card = v.closest('.short');
                const sub = card?.querySelector('.short-owner-sub');
                const item = byId.get(id);
                if (sub && item) sub.textContent = `${item.owner?.name || item.owner?.username || ''} · ${fmtNum(r.views)} views`;
              }
            }).catch(()=>{});
        } else {
          v.pause();
        }
      });
    }, { root: scroller, threshold: [0.65] });

    $$('.short video', scroller).forEach(video => {
      io.observe(video);
      // click to toggle pause
      video.addEventListener('click', () => {
        if (video.paused) { video.play().catch(()=>{}); } else { video.pause(); }
        const hint = video.closest('.player-shell')?.querySelector('.play-hint');
        if (hint) { hint.classList.toggle('show', video.paused); }
      });
      video.addEventListener('play', () => video.closest('.player-shell')?.querySelector('.play-hint')?.classList.remove('show'));
      video.addEventListener('pause', () => { /* only show hint when user paused via click; handled above */ });
      // progress
      const fill = video.closest('.player-shell')?.querySelector('.progress-fill');
      video.addEventListener('timeupdate', () => { if (fill && video.duration) fill.style.width = ((video.currentTime / video.duration) * 100) + '%'; });
      // if metadata fails (bad file) keep it from breaking layout
      video.addEventListener('error', () => { const shell = video.closest('.player-shell'); if (shell) shell.style.background = '#18181c'; });
    });

    // mute toggle (global)
    scroller.addEventListener('click', (e) => {
      const m = e.target.closest('[data-mute]');
      if (!m) return;
      state.muted = !state.muted;
      $$('.short video', scroller).forEach(v => v.muted = state.muted);
      $$('[data-mute]', scroller).forEach(btn => {
        btn.setAttribute('aria-label', state.muted ? 'Unmute' : 'Mute');
        btn.title = state.muted ? 'Unmute' : 'Mute';
        btn.innerHTML = state.muted
          ? '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 5 5M21 9l-5 5"/></svg>'
          : '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';
      });
    });

    // like
    scroller.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-like]');
      if (!btn) return;
      if (!state.me) return nav('#/login');
      const id = btn.getAttribute('data-like');
      try {
        const r = await api(`/api/videos/${encodeURIComponent(id)}/like`, { method:'POST', body:'{}' });
        btn.classList.toggle('liked', r.liked);
        btn.querySelector('.like-count').textContent = fmtNum(r.likes);
      } catch(err){ toast(err.message,'error'); }
    });

    // fan
    scroller.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-fan]');
      if (!btn) return;
      if (!state.me) return nav('#/login');
      const username = btn.getAttribute('data-fan');
      try {
        const r = await api(`/api/fan/${encodeURIComponent(username)}`, { method:'POST', body:'{}' });
        // update all fan buttons for this owner
        $$(`[data-fan="${CSS.escape(username)}"]`, scroller).forEach(b => {
          b.classList.toggle('fanned', r.fanned);
          const lbl = b.querySelector('.fan-label'); if (lbl) lbl.textContent = r.fanned ? 'Fanning' : 'Fan';
        });
        toast(r.fanned ? 'Fanning' : 'Unfanned');
      } catch(err){ toast(err.message,'error'); }
    });

    // share
    scroller.addEventListener('click', async (e) => {
      const btn = e.target.closest('[data-share]');
      if (!btn) return;
      const id = btn.getAttribute('data-share');
      const url = location.origin + location.pathname + '#/watch/' + encodeURIComponent(id);
      try {
        if (navigator.share) await navigator.share({ title: 'Fanly', url });
        else { await navigator.clipboard.writeText(url); toast('Link copied'); }
      } catch { try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { prompt('Copy link:', url); } }
    });
  }
  async function renderSearch(){
    const q = (state.route.params.get('q') || '').trim();
    searchInput.value = q;
    main.className = 'main';
    main.innerHTML = `
      <div class="page-pad">
        <div class="page-head">
          <div><h1>${q ? 'Search' : 'Browse'}</h1><p>${q ? `Results for “${esc(q)}”` : 'Find a short'}</p></div>
        </div>
        <div id="grid" class="grid"><div class="empty">Loading…</div></div>
      </div>`;
    try {
      const qs = new URLSearchParams({ sort:'new', limit:'24', page: state.route.params.get('page') || '1' });
      if (q) qs.set('q', q);
      const data = await api('/api/videos?' + qs.toString());
      const grid = $('#grid');
      if (!data.items.length) { grid.className=''; grid.innerHTML = `<div class="empty"><h2>No results</h2><p>Try a different search.</p></div>`; return; }
      grid.innerHTML = data.items.map(v => {
        const owner = v.owner || {};
        return `
        <a class="grid-card" href="#/watch/${encodeURIComponent(v.id)}">
          <div class="grid-thumb">
            <video preload="metadata" muted playsinline src="${esc(v.src)}#t=0.1" onerror="this.style.display='none'"></video>
            <div class="grid-play"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></div>
          </div>
          <div class="grid-meta">
            <div class="grid-title">${esc(v.title||'Untitled')}</div>
            <div class="grid-sub">@${esc(owner.username||'')} · ${fmtNum(v.views)} views</div>
          </div>
        </a>`;
      }).join('');
    } catch(e) { $('#grid').outerHTML = `<div class="empty"><p>${esc(e.message)}</p></div>`; }
  }

  async function renderWatch(){
    const id = state.route.path.split('/')[2];
    searchInput.value = '';
    main.className = 'main';
    main.innerHTML = `<div class="page-pad"><div class="empty">Loading…</div></div>`;
    try {
      const data = await api('/api/videos/' + encodeURIComponent(id));
      const v = data.video; const owner = v.owner || {};
      document.title = `${v.title} - Fanly`;
      fetch(`/api/videos/${encodeURIComponent(v.id)}/view`, { method:'POST', credentials:'same-origin' })
        .then(r=>r.json()).then(r=>{ if(r&&r.counted){ const el=$('#watchViews'); if(el) el.textContent = fmtNum(r.views)+' views'; } }).catch(()=>{});
      const desc = (v.desc||'').trim();
      main.innerHTML = `
      <div class="page-pad watch-page">
        <div class="watch-shell">
          <div class="player-shell watch-player">
            <video id="player" src="${esc(v.src)}" controls autoplay loop playsinline ${state.muted?'muted':''}></video>
          </div>
          <div class="watch-side">
            <div class="watch-head">
              <a class="watch-owner" href="#/channel/${encodeURIComponent(owner.username||'')}">
                ${avatarHtml(owner,'md')}
                <div>
                  <div class="owner-name">@${esc(owner.username||'')}</div>
                  <div class="owner-sub">${fmtNum(owner.fans)} fans · <span id="watchViews">${fmtNum(v.views)} views</span></div>
                </div>
              </a>
              ${v.mine ? `<a class="btn sm" href="#/studio/${encodeURIComponent(v.id)}">Edit</a>` : `<button class="btn sm ${v.fanned?'':'primary'}" id="fanBtn">${v.fanned?'Fanning':'Fan'}</button>`}
            </div>
            <h1 class="watch-title">${esc(v.title||'Untitled')}</h1>
            ${desc ? `<p class="watch-desc">${esc(desc)}</p>` : ''}
            <div class="watch-actions-row">
              <button class="btn sm ${v.liked?'liked':''}" id="likeBtn">
                <svg class="icon" viewBox="0 0 24 24"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z"/></svg>
                <span id="likeCount">${fmtNum(v.likes)}</span>
              </button>
              <button class="btn sm" id="shareBtn"><svg class="icon" viewBox="0 0 24 24"><path d="M4 12v7h16v-7"/><path d="M12 3v12"/><path d="m8 7 4-4 4 4"/></svg>Share</button>
              <span class="muted small">${new Date(v.createdAt).toLocaleDateString()}</span>
            </div>

            <div class="comments">
              <h2 class="comments-title"><span id="commentCount">${data.comments.length}</span> Comments</h2>
              ${state.me ? `
              <form class="comment-form" id="commentForm">
                ${avatarHtml(state.me,'md')}
                <div class="comment-input-wrap">
                  <textarea id="commentInput" rows="1" placeholder="Add a comment..." maxlength="1000"></textarea>
                  <div class="comment-form-actions"><span></span><button type="submit" class="btn primary sm">Comment</button></div>
                </div>
              </form>` : `<div class="comment-login"><a href="#/login">Log in</a> to comment.</div>`}
              <div class="comment-list" id="commentList">
                ${data.comments.length ? data.comments.map(commentHtml).join('') : `<div class="muted" id="noComments">No comments yet.</div>`}
              </div>
            </div>
          </div>
        </div>
      </div>`;

      $('#likeBtn').addEventListener('click', async () => {
        if (!state.me) return nav('#/login');
        try { const r = await api(`/api/videos/${encodeURIComponent(v.id)}/like`, {method:'POST', body:'{}'}); $('#likeCount').textContent = fmtNum(r.likes); $('#likeBtn').classList.toggle('liked', r.liked); }
        catch(e){ toast(e.message,'error'); }
      });
      const fanBtn = $('#fanBtn');
      if (fanBtn) fanBtn.addEventListener('click', async () => {
        if (!state.me) return nav('#/login');
        try { const r = await api(`/api/fan/${encodeURIComponent(owner.username)}`, {method:'POST', body:'{}'}); fanBtn.textContent = r.fanned?'Fanning':'Fan'; fanBtn.classList.toggle('primary', !r.fanned); $('.owner-sub').innerHTML = `${fmtNum(r.fans)} fans · <span id="watchViews">${$('#watchViews').textContent}</span>`; }
        catch(e){ toast(e.message,'error'); }
      });
      $('#shareBtn').addEventListener('click', async () => {
        const url = location.href;
        try { if (navigator.share) await navigator.share({title:v.title,url}); else { await navigator.clipboard.writeText(url); toast('Link copied'); } }
        catch { try { await navigator.clipboard.writeText(url); toast('Link copied'); } catch { prompt('Copy link:', url); } }
      });
      const form = $('#commentForm');
      if (form) form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const input = $('#commentInput'); const text = input.value.trim(); if (!text) return;
        const btn = form.querySelector('button'); btn.disabled = true;
        try {
          const r = await api(`/api/videos/${encodeURIComponent(v.id)}/comment`, {method:'POST', body: JSON.stringify({text})});
          $('#noComments')?.remove();
          $('#commentList').insertAdjacentHTML('afterbegin', commentHtml(r.comment));
          input.value=''; $('#commentCount').textContent = String(Number($('#commentCount').textContent||0)+1);
        } catch(err){ toast(err.message,'error'); } finally { btn.disabled=false; }
      });
      $('#commentList').addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-del-comment]'); if (!btn) return;
        if (!confirm('Delete this comment?')) return;
        const cid = btn.getAttribute('data-del-comment');
        try { await api('/api/comments/'+encodeURIComponent(cid), {method:'DELETE'}); btn.closest('.comment')?.remove(); $('#commentCount').textContent = String(Math.max(0, Number($('#commentCount').textContent||0)-1)); }
        catch(err){ toast(err.message,'error'); }
      });
    } catch(e) {
      main.innerHTML = `<div class="page-pad"><div class="empty"><h2>Video unavailable</h2><p>${esc(e.message)}</p><a class="btn" href="#/">Go home</a></div></div>`;
    }
  }

  function commentHtml(c){
    const owner = c.owner || {};
    return `<div class="comment">
      <a href="#/channel/${encodeURIComponent(owner.username||'')}">${avatarHtml(owner,'md')}</a>
      <div class="comment-body">
        <div class="comment-head"><a class="comment-author" href="#/channel/${encodeURIComponent(owner.username||'')}">@${esc(owner.username||'')}</a><span class="comment-time">${timeAgo(c.createdAt)}</span></div>
        <div class="comment-text">${esc(c.text)}</div>
      </div>
      ${c.mine ? `<button class="btn ghost sm comment-del" data-del-comment="${esc(c.id)}" aria-label="Delete comment">✕</button>`:''}
    </div>`;
  }
  async function renderChannel(){
    const username = state.route.path.split('/')[2] || '';
    searchInput.value = ''; main.className='main';
    main.innerHTML = `<div class="page-pad"><div class="empty">Loading…</div></div>`;
    try {
      const data = await api('/api/users/' + encodeURIComponent(username));
      const u = data.user; const isMe = !!data.isMe;
      const videos = await api('/api/videos?owner=' + encodeURIComponent(u.username) + '&sort=new&limit=30');
      document.title = `${u.name} - Fanly`;
      main.innerHTML = `
      <div class="page-pad">
        <div class="channel-hero">
          <div class="channel-banner"></div>
          <div class="channel-head">
            ${avatarHtml(u,'xl')}
            <div class="channel-id">
              <h1 class="channel-name">${esc(u.name)}</h1>
              <div class="channel-sub">@${esc(u.username)} <span class="dot"></span> <span id="fanCount">${fmtNum(u.fans)}</span> fans <span class="dot"></span> ${fmtNum(u.videoCount)} shorts</div>
              ${u.bio ? `<div class="channel-bio">${esc(u.bio)}</div>` : ''}
            </div>
            <div class="channel-actions">
              ${isMe
                ? `<a class="btn" href="#/settings">Edit profile</a><a class="btn" href="#/studio">Studio</a>`
                : `<button class="btn ${data.fanned?'':'primary'}" id="fanBtn">${data.fanned ? 'Fanning' : 'Fan'}</button>`}
            </div>
          </div>
        </div>
        <div class="section-title">Shorts</div>
        <div id="grid" class="grid"></div>
      </div>`;
      const grid = $('#grid');
      if (!videos.items.length) { grid.className=''; grid.innerHTML = `<div class="empty"><h2>No shorts yet</h2><p>${isMe?'Shorts you upload will show up here.':'This creator has not posted yet.'}</p>${isMe?'<a class="btn primary" href="#/upload">Upload a short</a>':''}</div>`; }
      else {
        grid.innerHTML = videos.items.map(v => {
          const owner = v.owner || {};
          return `<a class="grid-card" href="#/watch/${encodeURIComponent(v.id)}">
            <div class="grid-thumb"><video preload="metadata" muted playsinline src="${esc(v.src)}#t=0.1" onerror="this.style.display='none'"></video><div class="grid-play"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></div></div>
            <div class="grid-meta"><div class="grid-title">${esc(v.title||'Untitled')}</div><div class="grid-sub">${fmtNum(v.views)} views · ${timeAgo(v.createdAt)}</div></div>
          </a>`;
        }).join('');
      }
      const fanBtn = $('#fanBtn');
      if (fanBtn) fanBtn.addEventListener('click', async () => {
        if (!state.me) return nav('#/login');
        try { const r = await api(`/api/fan/${encodeURIComponent(u.username)}`, {method:'POST', body:'{}'}); fanBtn.textContent = r.fanned?'Fanning':'Fan'; fanBtn.classList.toggle('primary', !r.fanned); $('#fanCount').textContent = fmtNum(r.fans); }
        catch(e){ toast(e.message,'error'); }
      });
    } catch(e) {
      main.innerHTML = `<div class="page-pad"><div class="empty"><h2>Channel not found</h2><p>${esc(e.message)}</p></div></div>`;
    }
  }
  async function renderUpload(){
    if (!state.me) return nav('#/login');
    searchInput.value = ''; main.className='main';
    main.innerHTML = `
      <div class="page-pad">
        <div class="page-head"><div><h1>Upload a short</h1><p>Vertical, quick, and straight to the point.</p></div></div>
        <div class="panel form-panel">
          <form id="uploadForm" class="stack">
            <label class="field">
              <span>Video file</span>
              <input type="file" id="videoFile" accept="video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov" required>
              <small class="muted">MP4, WebM, or MOV. Max 50 MB. Under 60 seconds.</small>
            </label>
            <label class="field"><span>Title</span><input type="text" id="videoTitle" maxlength="100" placeholder="Title" required></label>
            <label class="field"><span>Caption</span><textarea id="videoDesc" rows="4" maxlength="1000" placeholder="Caption (optional)"></textarea></label>
            <div id="uploadPreview" class="upload-preview hidden"><video id="previewPlayer" controls playsinline muted loop></video></div>
            <div class="form-actions">
              <button type="submit" class="btn primary" id="uploadBtn">Post short</button>
              <span class="muted" id="uploadStatus"></span>
            </div>
            <div class="progress hidden" id="uploadProgress"><div class="progress-bar" id="uploadBar"></div></div>
          </form>
        </div>
      </div>`;
    const fileInput = $('#videoFile'); const titleInput = $('#videoTitle');
    let pickedDuration = 0;
    fileInput.addEventListener('change', () => {
      const f = fileInput.files[0]; if (!f) return;
      if (!titleInput.value) titleInput.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g,' ').trim().slice(0,100);
      const url = URL.createObjectURL(f);
      const pv = $('#previewPlayer'); pv.src = url; $('#uploadPreview').classList.remove('hidden');
      pv.onloadedmetadata = () => { pickedDuration = isFinite(pv.duration) ? pv.duration : 0; if (pickedDuration > 60) { $('#uploadStatus').textContent = 'Tip: this is over 60s — Fanly is best for shorts.'; } };
    });
    $('#uploadForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const file = fileInput.files[0]; if (!file) return;
      const title = titleInput.value.trim() || 'Untitled';
      const desc = $('#videoDesc').value.trim();
      const btn = $('#uploadBtn'); const status = $('#uploadStatus'); const progress = $('#uploadProgress'); const bar = $('#uploadBar');
      btn.disabled = true; status.textContent = 'Uploading…'; progress.classList.remove('hidden'); bar.style.width='0%';
      try {
        await new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          xhr.open('POST', '/api/videos?title=' + encodeURIComponent(title) + '&desc=' + encodeURIComponent(desc) + '&duration=' + encodeURIComponent(String(pickedDuration||0)));
          xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
          xhr.upload.onprogress = (ev) => { if (ev.lengthComputable) { const pct = (ev.loaded/ev.total)*100; bar.style.width=pct.toFixed(1)+'%'; status.textContent = `Uploading… ${Math.round(pct)}%`; } };
          xhr.onload = () => { if (xhr.status>=200 && xhr.status<300) { try { resolve(JSON.parse(xhr.responseText)); } catch { resolve({}); } } else { try { reject(new Error(JSON.parse(xhr.responseText).error||'Upload failed')); } catch { reject(new Error('Upload failed')); } } };
          xhr.onerror = () => reject(new Error('Network error during upload'));
          xhr.send(file);
        });
        status.textContent = 'Posted!'; bar.style.width='100%'; toast('Short posted');
        setTimeout(() => nav('#/'), 500);
      } catch(err) { status.textContent = err.message; toast(err.message,'error'); btn.disabled=false; }
    });
  }

  async function renderStudio(){
    if (!state.me) return nav('#/login');
    searchInput.value = ''; main.className='main';
    main.innerHTML = `<div class="page-pad"><div class="page-head"><div><h1>Studio</h1><p>Manage your shorts.</p></div><a class="btn primary" href="#/upload">Upload</a></div><div id="studioList" class="stack"><div class="empty">Loading…</div></div></div>`;
    try {
      const data = await api('/api/videos?owner=' + encodeURIComponent(state.me.username) + '&sort=new&limit=50');
      const list = $('#studioList');
      if (!data.items.length) { list.innerHTML = `<div class="empty"><h2>No shorts yet</h2><p>Upload your first short.</p><a class="btn primary" href="#/upload">Upload</a></div>`; return; }
      list.innerHTML = data.items.map(v => `
        <div class="studio-item" data-vid="${esc(v.id)}">
          <a class="thumb small" href="#/watch/${encodeURIComponent(v.id)}"><video preload="metadata" muted playsinline src="${esc(v.src)}#t=0.1" onerror="this.style.display='none'"></video></a>
          <div class="studio-meta">
            <div class="studio-title"><a href="#/watch/${encodeURIComponent(v.id)}">${esc(v.title)}</a></div>
            <div class="muted small">${fmtNum(v.views)} views <span class="dot"></span> ${fmtNum(v.likes)} likes <span class="dot"></span> ${fmtNum(v.commentCount)} comments <span class="dot"></span> ${timeAgo(v.createdAt)}</div>
          </div>
          <div class="studio-actions">
            <a class="btn sm" href="#/studio/${encodeURIComponent(v.id)}">Edit</a>
            <button class="btn sm danger" data-del="${esc(v.id)}">Delete</button>
          </div>
        </div>`).join('');
      list.addEventListener('click', async (e) => {
        const btn = e.target.closest('[data-del]'); if (!btn) return;
        if (!confirm('Delete this short permanently?')) return;
        const id = btn.getAttribute('data-del'); btn.disabled = true;
        try { await api('/api/videos/'+encodeURIComponent(id), {method:'DELETE'}); btn.closest('.studio-item').remove(); toast('Deleted'); }
        catch(err){ toast(err.message,'error'); btn.disabled=false; }
      });
    } catch(e) { $('#studioList').innerHTML = `<div class="empty"><p>${esc(e.message)}</p></div>`; }
  }

  async function renderStudioEdit(){
    if (!state.me) return nav('#/login');
    const id = state.route.path.split('/')[2]; searchInput.value=''; main.className='main';
    main.innerHTML = `<div class="page-pad"><div class="empty">Loading…</div></div>`;
    try {
      const data = await api('/api/videos/'+encodeURIComponent(id)); const v = data.video;
      if (!v.mine) { main.innerHTML = `<div class="page-pad"><div class="empty"><h2>Not allowed</h2></div></div>`; return; }
      main.innerHTML = `<div class="page-pad"><div class="page-head"><div><h1>Edit short</h1></div><a class="btn" href="#/watch/${encodeURIComponent(v.id)}">View</a></div>
        <div class="panel form-panel"><div class="edit-preview"><video controls playsinline loop muted src="${esc(v.src)}"></video></div>
        <form id="editForm" class="stack">
          <label class="field"><span>Title</span><input id="editTitle" type="text" maxlength="100" value="${esc(v.title)}" required></label>
          <label class="field"><span>Caption</span><textarea id="editDesc" rows="5" maxlength="1000">${esc(v.desc||'')}</textarea></label>
          <div class="form-actions"><button class="btn primary" type="submit">Save</button><a class="btn" href="#/studio">Back</a></div>
          <div class="muted small" id="editStatus"></div>
        </form></div></div>`;
      $('#editForm').addEventListener('submit', async (e) => {
        e.preventDefault(); const btn = e.target.querySelector('button'); btn.disabled = true;
        try { await api('/api/videos/'+encodeURIComponent(v.id), {method:'PATCH', body: JSON.stringify({title: $('#editTitle').value.trim(), desc: $('#editDesc').value.trim()})}); $('#editStatus').textContent='Saved.'; toast('Saved'); }
        catch(err){ $('#editStatus').textContent=err.message; toast(err.message,'error'); } finally { btn.disabled=false; }
      });
    } catch(e) { main.innerHTML = `<div class="page-pad"><div class="empty"><p>${esc(e.message)}</p></div></div>`; }
  }

  async function renderSettings(){
    if (!state.me) return nav('#/login');
    const me = state.me; searchInput.value=''; main.className='main';
    main.innerHTML = `<div class="page-pad"><div class="page-head"><div><h1>Settings</h1><p>Your profile.</p></div></div>
      <div class="panel form-panel"><form id="profileForm" class="stack">
        <div class="settings-avatar-row">${avatarHtml(me,'xl')}<div class="field" style="flex:1"><span>Avatar emoji</span><input id="setAvatar" type="text" value="${esc(me.avatar||'🙂')}" maxlength="4" style="max-width:120px"></div><div class="field" style="flex:1"><span>Avatar image</span><input id="setAvatarFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"></div></div>
        <label class="field"><span>Display name</span><input id="setName" type="text" maxlength="30" value="${esc(me.name||'')}"></label>
        <label class="field"><span>Username</span><input type="text" value="${esc(me.username)}" disabled><small class="muted">Usernames can’t be changed.</small></label>
        <label class="field"><span>Bio</span><textarea id="setBio" rows="4" maxlength="200" placeholder="About you">${esc(me.bio||'')}</textarea></label>
        <div class="form-actions"><button class="btn primary" type="submit">Save</button><button class="btn danger" type="button" id="logoutBtn">Log out</button></div>
        <div class="muted small" id="settingsStatus"></div>
      </form></div></div>`;
    $('#profileForm').addEventListener('submit', async (e) => {
      e.preventDefault(); const btn = e.target.querySelector('button[type=submit]'); btn.disabled=true;
      try { const r = await api('/api/profile', {method:'POST', body: JSON.stringify({name:$('#setName').value.trim(), bio:$('#setBio').value, avatar:$('#setAvatar').value})}); state.me=r.user; renderTopbar(); renderSidebar(); toast('Saved'); $('#settingsStatus').textContent='Saved.'; }
      catch(err){ toast(err.message,'error'); $('#settingsStatus').textContent=err.message; } finally{ btn.disabled=false; }
    });
    const avatarFileInput = $('#setAvatarFile');
    if (avatarFileInput) avatarFileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      $('#settingsStatus').textContent = 'Uploading avatar...';
      try {
        const r = await api('/api/profile/avatar', { method: 'POST', headers: { 'Content-Type': file.type || 'application/octet-stream' }, body: file });
        state.me = r.user; renderTopbar(); renderSidebar(); render(); toast('Avatar updated'); $('#settingsStatus').textContent = 'Avatar updated.';
      } catch (err) {
        toast(err.message, 'error'); $('#settingsStatus').textContent = err.message;
      } finally { e.target.value = ''; }
    });
    $('#logoutBtn').addEventListener('click', async () => { await api('/api/logout',{method:'POST',body:'{}'}).catch(()=>{}); state.me=null; renderTopbar(); renderSidebar(); nav('#/'); toast('Logged out'); });
  }

  function renderLogin(){
    if (state.me) return nav('#/');
    searchInput.value=''; main.className='main';
    const mode = state.route.params.get('mode') === 'signup' ? 'signup' : 'login';
    main.innerHTML = `<div class="page-pad auth-wrap"><div class="panel auth-panel">
      <div class="auth-brand"><div class="logo" aria-hidden="true"><svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:#1a1216"><path d="M8 5l11 7-11 7z"/></svg></div><span class="auth-name"><em>Fan</em>ly</span></div>
      <h1>${mode==='signup' ? 'Create account' : 'Log in'}</h1>
      <p class="muted">${mode==='signup' ? 'Claim your name and start posting shorts.' : 'Welcome back to Fanly.'}</p>
      <form id="authForm" class="stack" novalidate>
        ${mode==='signup' ? `<label class="field"><span>Display name</span><input id="authName" type="text" maxlength="30" placeholder="Your name"></label>`:''}
        <label class="field"><span>Username</span><input id="authUser" type="text" minlength="3" maxlength="20" pattern="[a-zA-Z0-9_.]{3,20}" placeholder="letters, numbers, _ or ." autocomplete="username" required></label>
        <label class="field"><span>Password</span><input id="authPass" type="password" minlength="8" maxlength="128" placeholder="${mode==='signup'?'At least 8 characters':'Password'}" autocomplete="${mode==='signup'?'new-password':'current-password'}" required></label>
        <div class="form-error" id="authError" role="status" aria-live="polite"></div>
        <button class="btn primary auth-submit" type="submit">${mode==='signup' ? 'Create account' : 'Log in'}</button>
      </form>
      <div class="auth-switch">${mode==='signup' ? `Have an account? <a href="#/login">Log in</a>` : `New here? <a href="#/login?mode=signup">Create account</a>`}</div>
    </div></div>`;
    $('#authForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const err = $('#authError'); err.textContent='';
      const username = $('#authUser').value.trim(); const password = $('#authPass').value; const name = $('#authName') ? $('#authName').value.trim() : '';
      if (!/^[a-zA-Z0-9_.]{3,20}$/.test(username)) { err.textContent='Username must be 3-20 chars: letters, numbers, _ or .'; return; }
      if (password.length < 8) { err.textContent='Password must be at least 8 characters.'; return; }
      const btn = e.target.querySelector('button[type=submit]'); btn.disabled=true;
      try { await api(mode==='signup'?'/api/signup':'/api/login', {method:'POST', body: JSON.stringify({username,password,name})}); const me = await api('/api/me'); state.me=me.user; renderTopbar(); renderSidebar(); nav('#/'); toast(mode==='signup'?'Welcome to Fanly':'Welcome back'); }
      catch(ex){ err.textContent=ex.message; } finally { btn.disabled=false; }
    });
  }

  function renderNotFound(){ main.className='main'; main.innerHTML = `<div class="page-pad"><div class="empty"><h2>Not found</h2><p>This page doesn’t exist.</p><a class="btn" href="#/">Go home</a></div></div>`; }
  async function render(){
    renderTopbar(); renderSidebar();
    const r = state.route; const path = r.path;
    document.title = 'Fanly';
    try {
      if (path === '/' || path === '') return await renderFeed('foryou');
      if (path === '/following') return await renderFeed('following');
      if (path === '/search') return await renderSearch();
      if (path.startsWith('/watch/')) return await renderWatch();
      if (path.startsWith('/channel/')) return await renderChannel();
      if (path === '/upload') return await renderUpload();
      if (path === '/studio') return await renderStudio();
      if (path.startsWith('/studio/')) return await renderStudioEdit();
      if (path === '/settings') return await renderSettings();
      if (path === '/login') return renderLogin();
      return renderNotFound();
    } catch (e) { console.error(e); main.className='main'; main.innerHTML = `<div class="page-pad"><div class="empty"><h2>Something went wrong</h2><p>${esc(e.message)}</p></div></div>`; }
  }

  async function boot(){
    try { const d = await api('/api/me'); state.me = d.user; } catch { state.me = null; }
    render();
  }
  boot();
})();
