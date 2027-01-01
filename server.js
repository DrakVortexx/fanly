'use strict';
// Fanly - short video server. Run: node server.js
// Storage: Postgres/Supabase when DATABASE_URL is set, else local data.json.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const ROOT = __dirname, DB = path.join(ROOT, 'data.json'), UP = path.join(ROOT, 'uploads'), PUB = path.join(ROOT, 'public');
fs.mkdirSync(UP, { recursive: true });
fs.mkdirSync(PUB, { recursive: true });

const TYPES = { 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov' };
const MAX_VIDEO = 100 * 1024 * 1024;
const MAX_BODY = 64 * 1024;
const SESSION_DAYS = 30;
const DATABASE_URL = process.env.DATABASE_URL || '';

function normalizeDb(d) {
  d = d && typeof d === 'object' ? d : {};
  d.users = d.users || []; d.videos = d.videos || []; d.comments = d.comments || []; d.sessions = d.sessions || [];
  for (const u of d.users) { u.createdAt = u.createdAt || Date.now(); u.avatar = u.avatar || '??'; u.fanning = u.fanning || []; u.ip = u.ip || ''; }
  for (const v of d.videos) { v.createdAt = v.createdAt || Date.now(); v.desc = v.desc || ''; v.views = typeof v.views === 'number' ? v.views : (v.viewers || []).length; v.duration = v.duration || 0; v.likes = v.likes || []; delete v.viewers; }
  return d;
}
function loadJson() {
  try { return normalizeDb(JSON.parse(fs.readFileSync(DB, 'utf8'))); }
  catch { return normalizeDb(null); }
}

let db = loadJson();
let saving = false, saveQueued = false;
let pgPool = null;
const usePg = !!DATABASE_URL;

async function initStore() {
  if (!usePg) { console.log('Storage: local data.json (set DATABASE_URL for Postgres/Supabase)'); return; }
  const { Pool } = require('pg');
  const ssl = process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false };
  pgPool = new Pool({ connectionString: DATABASE_URL, ssl });
  await pgPool.query('create table if not exists fanly_state (id int primary key, data jsonb not null, updated_at timestamptz not null default now())');
  const { rows } = await pgPool.query('select data from fanly_state where id=1');
  if (rows[0] && rows[0].data) {
    db = normalizeDb(rows[0].data);
    console.log('Storage: Postgres' + (DATABASE_URL.includes('supabase') ? ' (Supabase)' : '') + ' (loaded)');
  } else {
    const local = loadJson();
    db = normalizeDb(local);
    await pgPool.query(
      "insert into fanly_state (id, data, updated_at) values (1, ::jsonb, now()) on conflict (id) do update set data=excluded.data, updated_at=now()",
      [JSON.stringify(db)]
    );
    console.log('Storage: Postgres' + (DATABASE_URL.includes('supabase') ? ' (Supabase)' : '') + ' (initialized' + ((local.users.length || local.videos.length) ? ' from local data.json' : '') + ')');
  }
}

function saveJson() {
  if (saving) { saveQueued = true; return; }
  saving = true;
  try { fs.writeFileSync(DB + '.tmp', JSON.stringify(db)); fs.renameSync(DB + '.tmp', DB); }
  catch (e) { console.error('save failed', e); }
  saving = false;
  if (saveQueued) { saveQueued = false; saveJson(); }
}

let pgSaving = false, pgSaveQueued = false;
async function savePg() {
  if (!pgPool) return;
  if (pgSaving) { pgSaveQueued = true; return; }
  pgSaving = true;
  try {
    await pgPool.query('update fanly_state set data=::jsonb, updated_at=now() where id=1', [JSON.stringify(db)]);
  } catch (e) { console.error('db save failed', e.message); }
  pgSaving = false;
  if (pgSaveQueued) { pgSaveQueued = false; savePg(); }
}

function save() {
  if (usePg) { savePg(); return; }
  saveJson();
}

const uid = (n = 12) => crypto.randomBytes(n).toString('base64url');
const hashPw = (p, salt, n = 48) => crypto.scryptSync(String(p), salt, n).toString('hex');
const ipHash = (ip) => crypto.createHash('sha256').update(String(ip || '') + '|' + (process.env.IP_SALT || 'fanly-salt')).digest('hex').slice(0, 16);
function verifyPw(p, salt, stored) {
  const a = Buffer.from(String(stored || ''), 'hex');
  if (!a.length) return false;
  const b = Buffer.from(hashPw(p, salt, a.length), 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
const now = () => Date.now();
const clean = (s, max) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, max);
const cleanMultiline = (s, max) => String(s || '').replace(/\r\n/g, '\n').trim().slice(0, max);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function send(res, code, body, headers = {}) {
  const buf = Buffer.isBuffer(body) ? body : Buffer.from(typeof body === 'string' ? body : JSON.stringify(body));
  res.writeHead(code, { 'Content-Type': typeof body === 'string' || Buffer.isBuffer(body) ? (headers['Content-Type'] || 'text/plain; charset=utf-8') : 'application/json; charset=utf-8', 'Content-Length': buf.length, 'X-Content-Type-Options': 'nosniff', ...headers });
  res.end(buf);
}
function json(res, code, obj, headers = {}) { send(res, code, obj, { 'Content-Type': 'application/json; charset=utf-8', ...headers }); }
function err(res, code, msg) { json(res, code, { error: msg }); }

function readBody(req, max) {
  return new Promise((ok, bad) => {
    const chunks = []; let n = 0;
    req.on('data', d => { n += d.length; if (n > max) { bad(Object.assign(new Error('Request too large'), { status: 413 })); req.destroy(); } else chunks.push(d); });
    req.on('end', () => ok(Buffer.concat(chunks)));
    req.on('error', bad);
  });
}
async function readJSON(req) {
  const raw = await readBody(req, MAX_BODY);
  if (!raw.length) return {};
  try { return JSON.parse(raw.toString('utf8')); } catch { throw Object.assign(new Error('Invalid JSON'), { status: 400 }); }
}

function parseCookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('='); if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim();
  }
  return out;
}
function pruneSessions() {
  const cutoff = now() - SESSION_DAYS * 86400000;
  const before = db.sessions.length;
  db.sessions = db.sessions.filter(s => s.at > cutoff);
  if (db.sessions.length !== before) save();
}
function getUser(req) {
  const sid = parseCookies(req).sid;
  if (!sid) return null;
  const sess = db.sessions.find(s => s.id === sid);
  if (!sess) return null;
  if (sess.at < now() - SESSION_DAYS * 86400000) { db.sessions = db.sessions.filter(s => s.id !== sid); save(); return null; }
  const user = db.users.find(u => u.username === sess.username);
  if (!user) return null;
  return { user, sid };
}
function setSession(res, username, req) {
  const sid = uid(24);
  db.sessions.push({ id: sid, username, at: now() });
  save();
  const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim();
  const secure = proto === 'https' ? '; Secure' : '';
  const cookie = `sid=${sid}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_DAYS * 86400}${secure}`;
  return { 'Set-Cookie': cookie };
}
function clearSession(res, sid, req) {
  db.sessions = db.sessions.filter(s => s.id !== sid);
  save();
  const proto = String((req && req.headers['x-forwarded-proto']) || '').split(',')[0].trim();
  const secure = proto === 'https' ? '; Secure' : '';
  return { 'Set-Cookie': `sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0${secure}` };
}

function safeName(name) { return path.basename(String(name || '')); }
function filePathFor(video) { return path.join(UP, safeName(video.file)); }

function pubUser(u) {
  const fans = db.users.reduce((n, x) => n + (((x.fanning || []).includes(u.username)) ? 1 : 0), 0);
  const videoCount = db.videos.filter(v => v.owner === u.username).length;
  return { username: u.username, name: u.name, bio: u.bio || '', avatar: u.avatar || '🙂', fans, videoCount, createdAt: u.createdAt || 0 };
}
function pubVideo(v, me) {
  const owner = db.users.find(u => u.username === v.owner);
  const liked = me ? v.likes.includes(me.username) : false;
  const fanned = me ? (me.fanning || []).includes(v.owner) : false;
  return {
    id: v.id, title: v.title, desc: v.desc || '', src: '/uploads/' + encodeURIComponent(v.file),
    owner: owner ? { username: owner.username, name: owner.name, avatar: owner.avatar || '🙂', fans: db.users.reduce((n,x)=>n+(((x.fanning||[]).includes(owner.username))?1:0),0) } : { username: v.owner, name: v.owner, avatar: '🙂', fans: 0 },
    views: v.views || 0, likes: v.likes.length, liked, fanned, mine: me ? v.owner === me.username : false, duration: v.duration || 0,
    commentCount: db.comments.filter(c => c.videoId === v.id).length, createdAt: v.createdAt || 0
  };
}
function pubComment(c, me) {
  const u = db.users.find(x => x.username === c.owner);
  return { id: c.id, text: c.text, createdAt: c.createdAt, owner: { username: c.owner, name: u ? u.name : c.owner, avatar: u ? (u.avatar || '🙂') : '🙂' }, mine: me ? c.owner === me.username : false };
}

function serveStatic(req, res, urlPath) {
  const rel = urlPath === '/' ? '/index.html' : urlPath;
  const decoded = decodeURIComponent(rel);
  const file = path.join(PUB, decoded.replace(/^\/+/, ''));
  if (!file.startsWith(PUB)) return err(res, 403, 'Forbidden');
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) return null;
  const ext = path.extname(file).toLowerCase();
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };
  const type = types[ext] || 'application/octet-stream';
  const st = fs.statSync(file);
  res.writeHead(200, { 'Content-Type': type, 'Content-Length': st.size, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600' });
  fs.createReadStream(file).pipe(res);
  return true;
}

function serveUpload(req, res, urlPath) {
  const name = safeName(urlPath.slice('/uploads/'.length));
  const extOk = Object.values(TYPES).some(e => name.endsWith(e));
  if (!extOk) return err(res, 404, 'Not found');
  const file = path.join(UP, name);
  if (!fs.existsSync(file)) return err(res, 404, 'Not found');
  const st = fs.statSync(file);
  const size = st.size;
  const range = String(req.headers.range || '');
  const m = /^bytes=(\d*)-(\d*)$/.exec(range);
  let start = 0, end = size - 1, status = 200;
  if (m) {
    if (m[1] === '' && m[2] !== '') { const n = Math.min(Number(m[2]), size); start = size - n; end = size - 1; }
    else { start = Number(m[1]); end = m[2] === '' ? size - 1 : Math.min(Number(m[2]), size - 1); }
    if (start >= size || start > end) { res.writeHead(416, { 'Content-Range': `bytes */${size}` }); return res.end(); }
    status = 206;
  }
  const type = Object.keys(TYPES).find(t => name.endsWith(TYPES[t])) || 'application/octet-stream';
  const headers = { 'Content-Type': type, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'public, max-age=31536000, immutable' };
  if (status === 206) headers['Content-Range'] = `bytes ${start}-${end}/${size}`;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(file, { start, end }).pipe(res);
}

function checkOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // same-origin/non-browser
  try {
    const o = new URL(origin);
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    return o.host === host;
  } catch { return false; }
}

function rateLimit(map, key, limit, windowMs) {
  const t = now();
  let entry = map.get(key);
  if (!entry || t > entry.reset) entry = { count: 0, reset: t + windowMs };
  entry.count++;
  map.set(key, entry);
  return entry.count <= limit;
}
const rl = new Map();

// View de-dupe: count one view per viewer/video within this window (prevents reload spam).
const VIEW_WINDOW_MS = 30 * 60 * 1000;
const viewHits = new Map(); // key -> lastCountedAt
function shouldCountView(videoId, viewerKey) {
  const key = videoId + ':' + viewerKey;
  const t = now();
  const last = viewHits.get(key);
  if (last && (t - last) < VIEW_WINDOW_MS) return false;
  viewHits.set(key, t);
  if (viewHits.size > 5000) {
    for (const [k, ts] of viewHits) { if ((t - ts) >= VIEW_WINDOW_MS) viewHits.delete(k); }
  }
  return true;
}

function requireAuth(ctx) { if (!ctx.me) throw Object.assign(new Error('Log in first'), { status: 401 }); }

async function handleApi(req, res, url) {
  const method = req.method;
  const p = url.pathname;
  const auth = getUser(req);
  const me = auth ? auth.user : null;
  const sid = auth ? auth.sid : null;
  const ip = (String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || req.socket.remoteAddress || 'local');

  if (method !== 'GET' && method !== 'HEAD') {
    if (!checkOrigin(req)) return err(res, 403, 'Bad origin');
  }
  if (!rateLimit(rl, ip + ':' + p.split('/').slice(0,4).join('/'), 120, 60000)) return err(res, 429, 'Too many requests, slow down');

  // auth
  if (method === 'POST' && p === '/api/signup') {
    if (!rateLimit(rl, ip + ':signup', 10, 10 * 60 * 1000)) return err(res, 429, 'Too many signup attempts, try later');
    const b = await readJSON(req);
    const username = clean(b.username, 20).toLowerCase();
    const password = String(b.password || '');
    const name = clean(b.name, 30) || username;
    if (!/^[a-z0-9_.]{3,20}$/.test(username)) return err(res, 400, 'Username must be 3-20 chars: letters, numbers, _ or .');
    if (password.length < 8) return err(res, 400, 'Password must be at least 8 characters');
    if (db.users.some(u => u.username === username)) return err(res, 409, 'That username is taken');
    const ipSig = ipHash(ip);
    // basic anti-abuse: limit multiple accounts from same network (self-fan prevention)
    const sameIp = db.users.filter(u => u.ip && u.ip === ipSig).length;
    if (sameIp >= 3) return err(res, 429, 'Too many accounts created from this network. Please log in to an existing account.');
    const salt = uid(12);
    const user = { username, salt, hash: hashPw(password, salt), name, bio: '', avatar: '??', fanning: [], createdAt: now(), ip: ipSig };
    db.users.push(user);
    const headers = setSession(res, username, req);
    return json(res, 201, { ok: true }, headers);
  }
  if (method === 'POST' && p === '/api/login') {
    if (!rateLimit(rl, ip + ':login', 20, 10 * 60 * 1000)) return err(res, 429, 'Too many login attempts, try later');
    const b = await readJSON(req);
    const username = clean(b.username, 20).toLowerCase();
    const password = String(b.password || '');
    const user = db.users.find(u => u.username === username);
    if (!user) { hashPw(password, 'dummy-salt'); return err(res, 401, 'Wrong username or password'); }
    const ok = verifyPw(password, user.salt, user.hash);
    if (!ok) return err(res, 401, 'Wrong username or password');
    const headers = setSession(res, username, req);
    return json(res, 200, { ok: true }, headers);
  }
  if (method === 'POST' && p === '/api/logout') {
    const headers = sid ? clearSession(res, sid, req) : {};
    return json(res, 200, { ok: true }, headers);
  }
  if (method === 'GET' && p === '/api/health') return json(res, 200, { ok: true, name: 'Fanly', version: 2, storage: usePg ? 'postgres' : 'json', users: db.users.length, videos: db.videos.length });
  if (method === 'GET' && p === '/api/me') {
    if (!me) return json(res, 200, { user: null });
    return json(res, 200, { user: pubUser(me) });
  }

  // public reads
  if (method === 'GET' && p === '/api/videos') {
    const q = clean(url.searchParams.get('q'), 80).toLowerCase();
    const sort = url.searchParams.get('sort') || 'new';
    const owner = clean(url.searchParams.get('owner'), 20).toLowerCase();
    const page = Math.max(1, Number(url.searchParams.get('page') || 1));
    const limit = Math.min(24, Math.max(1, Number(url.searchParams.get('limit') || 12)));
    let list = db.videos.slice();
    if (owner) list = list.filter(v => v.owner === owner);
    if (q) list = list.filter(v => (v.title + ' ' + (v.desc || '') + ' ' + v.owner).toLowerCase().includes(q));
    if (sort === 'popular') list.sort((a, b) => (b.views || 0) - (a.views || 0) || b.createdAt - a.createdAt);
    else if (sort === 'liked') list.sort((a, b) => b.likes.length - a.likes.length || b.createdAt - a.createdAt);
    else if (sort === 'old') list.sort((a, b) => a.createdAt - b.createdAt);
    else list.sort((a, b) => b.createdAt - a.createdAt);
    const total = list.length;
    const items = list.slice((page - 1) * limit, page * limit).map(v => pubVideo(v, me));
    return json(res, 200, { items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  }
  if (method === 'GET' && p.startsWith('/api/videos/')) {
    const id = p.split('/')[3];
    const v = db.videos.find(x => x.id === id);
    if (!v) return err(res, 404, 'Video not found');
    const comments = db.comments.filter(c => c.videoId === v.id).sort((a,b)=>a.createdAt-b.createdAt).map(c => pubComment(c, me));
    return json(res, 200, { video: pubVideo(v, me), comments });
  }
  if (method === 'GET' && p.startsWith('/api/users/')) {
    const username = clean(p.split('/')[3], 20).toLowerCase();
    const u = db.users.find(x => x.username === username);
    if (!u) return err(res, 404, 'User not found');
    const isMe = me && me.username === u.username;
    const fanned = me ? (me.fanning || []).includes(u.username) : false;
    return json(res, 200, { user: pubUser(u), fanned, isMe });
  }
  if (method === 'GET' && p === '/api/feed') {
    requireAuth({ me });
    const page = Math.max(1, Number(url.searchParams.get('page') || 1));
    const limit = Math.min(24, Math.max(1, Number(url.searchParams.get('limit') || 12)));
    const fanning = new Set(me.fanning || []);
    let list = db.videos.filter(v => fanning.has(v.owner)).sort((a,b)=>b.createdAt-a.createdAt);
    const total = list.length;
    const items = list.slice((page - 1) * limit, page * limit).map(v => pubVideo(v, me));
    return json(res, 200, { items, total, page, pages: Math.max(1, Math.ceil(total / limit)) });
  }
  // authenticated mutations
  if (method === 'POST' && p === '/api/profile') {
    requireAuth({ me });
    const b = await readJSON(req);
    me.name = clean(b.name, 30) || me.name;
    me.bio = cleanMultiline(b.bio, 200);
    const av = String(b.avatar || '').trim();
    me.avatar = [...av].slice(0, 2).join('') || me.avatar || '🙂';
    save();
    return json(res, 200, { user: pubUser(me) });
  }

  if (method === 'POST' && p === '/api/videos') {
    requireAuth({ me });
    const ct = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const ext = TYPES[ct];
    if (!ext) return err(res, 400, 'Use an MP4, WebM, or MOV video file');
    const title = clean(url.searchParams.get('title'), 100) || 'Untitled';
    const desc = cleanMultiline(url.searchParams.get('desc'), 1000);
    const duration = Math.max(0, Math.min(180, Number(url.searchParams.get('duration') || 0) || 0));
    const bytes = await readBody(req, MAX_VIDEO);
    if (!bytes.length) return err(res, 400, 'Empty file');
    const id = uid(10);
    const file = id + ext;
    fs.writeFileSync(path.join(UP, file), bytes);
    const video = { id, owner: me.username, file, title, desc, duration, likes: [], views: 0, createdAt: now() };
    db.videos.push(video);
    save();
    return json(res, 201, { video: pubVideo(video, me) });
  }

  const vidMatch = p.match(/^\/api\/videos\/([A-Za-z0-9_-]+)(?:\/(.*))?$/);
  if (vidMatch) {
    const vid = vidMatch[1];
    const action = vidMatch[2] || '';
    const v = db.videos.find(x => x.id === vid);
    if (!v) return err(res, 404, 'Video not found');

    if (method === 'POST' && action === 'view') {
      const viewerKey = me ? 'u:' + me.username : 'ip:' + ip;
      const counted = shouldCountView(v.id, viewerKey);
      if (counted) { v.views = (v.views || 0) + 1; save(); }
      return json(res, 200, { views: v.views, counted });
    }
    if (method === 'POST' && action === 'like') {
      requireAuth({ me });
      const i = v.likes.indexOf(me.username);
      if (i >= 0) v.likes.splice(i, 1); else v.likes.push(me.username);
      save();
      return json(res, 200, { likes: v.likes.length, liked: v.likes.includes(me.username) });
    }
    if (method === 'POST' && action === 'comment') {
      requireAuth({ me });
      const b = await readJSON(req);
      const text = cleanMultiline(b.text, 1000);
      if (!text) return err(res, 400, 'Comment cannot be empty');
      const c = { id: uid(10), videoId: v.id, owner: me.username, text, createdAt: now() };
      db.comments.push(c);
      save();
      return json(res, 201, { comment: pubComment(c, me) });
    }
    if (method === 'PATCH' && action === '') {
      requireAuth({ me });
      if (v.owner !== me.username) return err(res, 403, 'Not your video');
      const b = await readJSON(req);
      if (b.title !== undefined) v.title = clean(b.title, 100) || v.title;
      if (b.desc !== undefined) v.desc = cleanMultiline(b.desc, 1000);
      save();
      return json(res, 200, { video: pubVideo(v, me) });
    }
    if (method === 'DELETE' && action === '') {
      requireAuth({ me });
      if (v.owner !== me.username) return err(res, 403, 'Not your video');
      db.videos = db.videos.filter(x => x.id !== v.id);
      db.comments = db.comments.filter(c => c.videoId !== v.id);
      save();
      try { fs.unlinkSync(filePathFor(v)); } catch {}
      return json(res, 200, { ok: true });
    }
  }

  const commentMatch = p.match(/^\/api\/comments\/([A-Za-z0-9_-]+)$/);
  if (commentMatch && method === 'DELETE') {
    requireAuth({ me });
    const c = db.comments.find(x => x.id === commentMatch[1]);
    if (!c) return err(res, 404, 'Comment not found');
    const v = db.videos.find(x => x.id === c.videoId);
    const can = c.owner === me.username || (v && v.owner === me.username);
    if (!can) return err(res, 403, 'Not allowed');
    db.comments = db.comments.filter(x => x.id !== c.id);
    save();
    return json(res, 200, { ok: true });
  }

  const fanMatch = p.match(/^\/api\/fan\/([a-z0-9_.]{3,20})$/);
  if (fanMatch && method === 'POST') {
    requireAuth({ me });
    if (!rateLimit(rl, ip + ':fan', 30, 60000)) return err(res, 429, 'Too many requests, slow down');
    const target = clean(fanMatch[1], 20).toLowerCase();
    if (target === me.username) return err(res, 400, 'Cannot fan yourself');
    const u = db.users.find(x => x.username === target);
    if (!u) return err(res, 404, 'User not found');
    const myIp = me.ip || ipHash(ip);
    // anti-abuse: prevent self-fanning via alt accounts from same network
    if (u.ip && myIp && u.ip === myIp) return err(res, 403, 'You cannot fan this account from this network');
    const sameNetworkFanned = db.users.some(x => x.username !== me.username && x.ip && myIp && x.ip === myIp && (x.fanning || []).includes(target));
    if (sameNetworkFanned) return err(res, 403, 'Another account from this network already fans this creator');
    me.fanning = me.fanning || [];
    if (!me.ip && myIp) me.ip = myIp; // backfill for older accounts
    const i = me.fanning.indexOf(target);
    if (i >= 0) me.fanning.splice(i, 1); else me.fanning.push(target);
    save();
    const fans = db.users.reduce((n, x) => n + ((x.fanning || []).includes(target) ? 1 : 0), 0);
    return json(res, 200, { fanned: me.fanning.includes(target), fans });
  }

  return err(res, 404, 'Not found');
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://' + (req.headers.host || 'localhost'));
  const p = url.pathname;
  try {
    if (p.startsWith('/uploads/')) return serveUpload(req, res, p);
    if (p.startsWith('/api/')) return await handleApi(req, res, url);
    if (req.method !== 'GET' && req.method !== 'HEAD') return err(res, 405, 'Method not allowed');
    const served = serveStatic(req, res, p);
    if (served === null) {
      // SPA fallback for front-end routes
      const index = path.join(PUB, 'index.html');
      if (fs.existsSync(index)) return serveStatic(req, res, '/');
      return err(res, 404, 'Not found');
    }
  } catch (e) {
    const status = e.status || 500;
    if (!res.headersSent) err(res, status, status === 500 ? 'Server error' : e.message);
    if (status === 500) console.error(e);
  }
});

async function start() {
  await initStore();
  pruneSessions();
  setInterval(pruneSessions, 6 * 3600 * 1000).unref();
  const PORT = Number(process.env.PORT || process.env.SERVER_PORT) || 3000;
  const HOST = process.env.HOST || '0.0.0.0';
  server.listen(PORT, HOST, () => console.log(`Fanly running on http://${HOST}:${PORT} (${usePg ? 'postgres' : 'local-json'})`));
}
start().catch(e => { console.error('Failed to start:', e); process.exit(1); });
