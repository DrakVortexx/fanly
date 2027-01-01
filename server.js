'use strict';
// Fanly - short video server. Run: node server.js
// Storage: Postgres/Supabase (DATABASE_URL required). Videos/avatars stored on disk in uploads/.
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');

const ROOT = __dirname, DB = path.join(ROOT, 'data.json'), UP = path.join(ROOT, 'uploads'), PUB = path.join(ROOT, 'public');
fs.mkdirSync(UP, { recursive: true });
fs.mkdirSync(PUB, { recursive: true });

const TYPES = { 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov' };
const AVATAR_TYPES = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' };
const MAX_VIDEO = 50 * 1024 * 1024;
const MAX_AVATAR = 2 * 1024 * 1024;
const MAX_BODY = 64 * 1024;
const SESSION_DAYS = 30;
const DATABASE_URL = process.env.DATABASE_URL || '';
const SUPABASE_URL = process.env.SUPABASE_URL || '';
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_KEY || '';
const SUPABASE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || process.env.SUPABASE_BUCKET || 'fanly';
const STORAGE_ENABLED = !!(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);

function storagePublicUrl(objectPath) {
  const base = SUPABASE_URL.replace(/\/$/, '');
  return base + '/storage/v1/object/public/' + encodeURIComponent(SUPABASE_BUCKET) + '/' + String(objectPath).split('/').map(encodeURIComponent).join('/');
}
async function storageUpload(objectPath, bytes, contentType) {
  const base = SUPABASE_URL.replace(/\/$/, '');
  const url = base + '/storage/v1/object/' + encodeURIComponent(SUPABASE_BUCKET) + '/' + String(objectPath).split('/').map(encodeURIComponent).join('/');
  const res = await fetch(url, { method: 'POST', headers: { 'Authorization': 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY, 'apikey': SUPABASE_SERVICE_ROLE_KEY, 'Content-Type': contentType || 'application/octet-stream', 'x-upsert': 'true' }, body: bytes });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error('Storage upload failed (' + res.status + '): ' + text.slice(0, 200));
  }
  return storagePublicUrl(objectPath);
}
async function storageDelete(objectPath) {
  if (!STORAGE_ENABLED || !objectPath) return;
  try {
    const base = SUPABASE_URL.replace(/\/$/, '');
    const url = base + '/storage/v1/object/' + encodeURIComponent(SUPABASE_BUCKET) + '/' + String(objectPath).split('/').map(encodeURIComponent).join('/');
    await fetch(url, { method: 'DELETE', headers: { 'Authorization': 'Bearer ' + SUPABASE_SERVICE_ROLE_KEY, 'apikey': SUPABASE_SERVICE_ROLE_KEY } });
  } catch {}
}

function normalizeDb(d) {
  d = d && typeof d === 'object' ? d : {};
  d.users = d.users || []; d.videos = d.videos || []; d.comments = d.comments || []; d.sessions = d.sessions || [];
  for (const u of d.users) { u.createdAt = u.createdAt || Date.now(); u.avatar = u.avatar || '??'; u.fanning = u.fanning || []; }
  for (const v of d.videos) { v.createdAt = v.createdAt || Date.now(); v.desc = v.desc || ''; v.views = typeof v.views === 'number' ? v.views : (v.viewers || []).length; v.duration = v.duration || 0; v.likes = v.likes || []; delete v.viewers; }
  return d;
}
function loadJson() {
  try { return normalizeDb(JSON.parse(fs.readFileSync(DB, 'utf8'))); }
  catch { return normalizeDb(null); }
}

let db = normalizeDb(null);
let pgPool = null;

async function initStore() {
  if (!DATABASE_URL) {
    throw new Error('DATABASE_URL is required. Set your Supabase Postgres pooler connection string in DATABASE_URL.');
  }
  const { Pool } = require('pg');
  const ssl = process.env.DATABASE_SSL === 'false' ? false : { rejectUnauthorized: false };
  pgPool = new Pool({ connectionString: DATABASE_URL, ssl, max: Number(process.env.PG_POOL_MAX || 10) });
  await pgPool.query('select 1');
  db = await loadDbFromPg();
  console.log('Storage: Postgres' + (DATABASE_URL.includes('supabase') ? ' (Supabase/pooler)' : '') + ' (ready)');
}

function parseJson(v) {
  if (Array.isArray(v)) return v;
  if (typeof v === 'string') { try { return JSON.parse(v); } catch {} }
  return [];
}
function rowUser(r) {
  return {
    username: r.username,
    salt: r.salt,
    hash: r.hash,
    name: r.name,
    bio: r.bio || '',
    avatar: r.avatar || '??',
    avatarFile: r.avatar_file || (String(r.avatar || '').startsWith('/uploads/') ? String(r.avatar).slice('/uploads/'.length) : ''),
    fanning: parseJson(r.fanning),
    createdAt: Number(r.created_at) || 0,
  };
}
function rowVideo(r) {
  return {
    id: r.id,
    owner: r.owner,
    file: r.file,
    title: r.title,
    desc: r.desc || '',
    duration: typeof r.duration === 'number' ? r.duration : (Number(r.duration) || 0),
    likes: parseJson(r.likes),
    views: typeof r.views === 'number' ? r.views : (Number(r.views) || 0),
    createdAt: Number(r.created_at) || 0,
  };
}
function rowComment(r) {
  return {
    id: r.id,
    videoId: r.video_id,
    owner: r.owner,
    text: r.text,
    createdAt: Number(r.created_at) || 0,
  };
}
async function loadDbFromPg() {
  const [u,v,c,sess] = await Promise.all([
    pgPool.query('select * from users'),
    pgPool.query('select * from videos'),
    pgPool.query('select * from comments'),
    pgPool.query('select * from sessions'),
  ]);
  return normalizeDb({
    users: u.rows.map(rowUser),
    videos: v.rows.map(rowVideo),
    comments: c.rows.map(rowComment),
    sessions: sess.rows.map(r=>({id:r.id,username:r.username,at:Number(r.at)})),
  });
}

let saveTimer = null;
let saving = false;
async function flushSave() {
  if (!pgPool) return;
  if (saving) { saveTimer = setTimeout(flushSave, 50); return; }
  saving = true;
  try {
    const snapshot = JSON.parse(JSON.stringify(db));
    const client = await pgPool.connect();
    try {
      await client.query('begin');
      await client.query('delete from comments');
      await client.query('delete from videos');
      await client.query('delete from sessions');
      await client.query('delete from users');
      for (const u of snapshot.users) {
        const avatarFile = (u.avatar||'').startsWith('/uploads/') ? (u.avatar||'').slice('/uploads/'.length) : (u.avatarFile||'');
        await client.query("insert into users(username,salt,hash,name,bio,avatar,avatar_file,fanning,created_at) values($1,$2,$3,$4,$5,$6,$7,$8,$9)",
          [u.username,u.salt,u.hash,u.name||u.username,u.bio||'',u.avatar||'??',avatarFile,JSON.stringify(u.fanning||[]),u.createdAt||Date.now()]);
      }
      for (const sess of snapshot.sessions||[]) {
        await client.query('insert into sessions(id,username,at) values($1,$2,$3) on conflict(id) do nothing', [sess.id,sess.username,sess.at||Date.now()]);
      }
      for (const vid of snapshot.videos) {
        await client.query("insert into videos(id,owner,file,title,\"desc\",duration,likes,views,created_at) values($1,$2,$3,$4,$5,$6,$7,$8,$9)",
          [vid.id,vid.owner,vid.file,vid.title||'Untitled',vid.desc||'',vid.duration||0,JSON.stringify(vid.likes||[]),vid.views||0,vid.createdAt||Date.now()]);
      }
      for (const c of snapshot.comments||[]) {
        await client.query("insert into comments(id,video_id,owner,text,created_at) values($1,$2,$3,$4,$5)",
          [c.id,c.videoId,c.owner,c.text,c.createdAt||Date.now()]);
      }
      await client.query('commit');
    } catch (e) { await client.query('rollback'); throw e; }
    finally { client.release(); }
  } catch (e) { console.error('db save failed', e.message); }
  finally { saving = false; }
}
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(flushSave, 150);
}

const uid = (n = 12) => crypto.randomBytes(n).toString('base64url');
const hashPw = (p, salt, n = 48) => crypto.scryptSync(String(p), salt, n).toString('hex');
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
    id: v.id, title: v.title, desc: v.desc || '', src: (v.file && /^https?:\/\//i.test(v.file)) ? v.file : ('/uploads/' + encodeURIComponent(v.file||'')),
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
  const isVideo = Object.values(TYPES).some(e => name.endsWith(e));
  const isAvatar = Object.values(AVATAR_TYPES).some(e => name.endsWith(e));
  if (!isVideo && !isAvatar) return err(res, 404, 'Not found');
  const file = path.join(UP, name);
  if (!fs.existsSync(file)) {
    if (STORAGE_ENABLED) {
      const loc = SUPABASE_URL.replace(/\/+$/, '') + '/storage/v1/object/public/' + encodeURIComponent(SUPABASE_BUCKET) + '/' + name.split('/').map(encodeURIComponent).join('/');
      res.writeHead(302, { 'Location': loc, 'Cache-Control': 'public, max-age=300' });
      return res.end();
    }
    return err(res, 404, 'Not found');
  }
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
  const type = Object.keys(TYPES).find(t => name.endsWith(TYPES[t])) || Object.keys(AVATAR_TYPES).find(t => name.endsWith(AVATAR_TYPES[t])) || 'application/octet-stream';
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
    if (!rateLimit(rl, ip + ':signup', 1, 7 * 24 * 60 * 60 * 1000)) return err(res, 429, 'You can only sign up once per week, try later');
    const b = await readJSON(req);
    const username = clean(b.username, 20).toLowerCase();
    const password = String(b.password || '');
    const name = clean(b.name, 30) || username;
    if (!/^[a-z0-9_.]{3,20}$/.test(username)) return err(res, 400, 'Username must be 3-20 chars: letters, numbers, _ or .');
    if (password.length < 8) return err(res, 400, 'Password must be at least 8 characters');
    if (db.users.some(u => u.username === username)) return err(res, 409, 'That username is taken');
    const salt = uid(12);
    const user = { username, salt, hash: hashPw(password, salt), name, bio: '', avatar: '??', fanning: [], createdAt: now() };
    db.users.push(user);
    const headers = setSession(res, username, req);
    return json(res, 201, { ok: true }, headers);
  }
  if (method === 'POST' && p === '/api/login') {
    if (!rateLimit(rl, ip + ':login', 1, 60 * 1000)) return err(res, 429, 'Too many login attempts, try again in a minute');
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
  if (method === 'GET' && p === '/api/health') return json(res, 200, { ok: true, name: 'Fanly', version: 2, storage: 'postgres', users: db.users.length, videos: db.videos.length });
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
    if (q) list = list.filter(v => {
      if ((v.title + ' ' + (v.desc || '') + ' ' + v.owner).toLowerCase().includes(q)) return true;
      const u = db.users.find(x => x.username === v.owner);
      return u && ((u.username + ' ' + (u.name || '')).toLowerCase().includes(q));
    });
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
    if (typeof b.avatar === 'string' && b.avatar.trim()) {
      const av = b.avatar.trim();
      if (av.startsWith('/uploads/')) me.avatar = av;
      else me.avatar = [...av].slice(0, 2).join('') || me.avatar || '??';
    }
    save();
    return json(res, 200, { user: pubUser(me) });
  }

  if (method === 'POST' && p === '/api/profile/avatar') {
    requireAuth({ me });
    if (!rateLimit(rl, ip + ':avatar', 20, 10 * 60 * 1000)) return err(res, 429, 'Too many uploads, try later');
    const ct = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const ext = AVATAR_TYPES[ct];
    if (!ext) return err(res, 400, 'Use a JPG, PNG, WEBP, or GIF image');
    const id = uid(10);
    const file = 'avatar-' + me.username + '-' + id + ext;
    let avatarUrl = '/uploads/' + file;
    if (STORAGE_ENABLED) {
      const chunks = []; let bytes = 0; let tooBig = false;
      await new Promise((resolve, reject) => {
        req.on('data', chunk => { bytes += chunk.length; if (bytes > MAX_AVATAR) { tooBig = true; req.destroy(); return reject(Object.assign(new Error('Avatar too large (max 2 MB)'), { status: 413 })); } chunks.push(chunk); });
        req.on('end', resolve); req.on('error', reject);
      });
      if (tooBig) return err(res, 413, 'Avatar too large (max 2 MB)');
      const buf = Buffer.concat(chunks);
      avatarUrl = await storageUpload('avatars/' + file, buf, ct);
    } else {
      const dest = path.join(UP, file);
      const tmp = dest + '.tmp-' + id;
      const ws = fs.createWriteStream(tmp, { flags: 'wx' });
      let bytes = 0; let tooBig = false;
      req.on('data', chunk => { bytes += chunk.length; if (bytes > MAX_AVATAR && !tooBig) { tooBig = true; ws.destroy(); req.destroy(); } });
      try {
        await new Promise((ok, bad) => { req.on('error', bad); ws.on('error', bad); ws.on('finish', ok); req.pipe(ws); });
      } catch (e) { try { fs.unlinkSync(tmp); } catch {} if (tooBig) return err(res, 413, 'Avatar too large (max 2 MB)'); throw e; }
      if (tooBig) { try { fs.unlinkSync(tmp); } catch {} return err(res, 413, 'Avatar too large (max 2 MB)'); }
      fs.renameSync(tmp, dest);
    }
    const old = String(me.avatar || '');
    if (old.startsWith('/uploads/')) { const oldName = safeName(old.slice('/uploads/'.length)); const oldPath = path.join(UP, oldName); if (oldName.startsWith('avatar-') && fs.existsSync(oldPath)) { try { fs.unlinkSync(oldPath); } catch {} } }
    if (/^https?:\/\//i.test(old) && STORAGE_ENABLED && old.includes('/storage/v1/object/public/')) { /* leave remote cleanup manual for now */ }
    me.avatar = avatarUrl;
    save();
    return json(res, 200, { user: pubUser(me) });
  }

  if (method === 'GET' && p === '/api/users') {
    const q = clean(url.searchParams.get('q'), 40).toLowerCase();
    const page = Math.max(1, Number(url.searchParams.get('page') || 1));
    const limit = Math.min(24, Math.max(1, Number(url.searchParams.get('limit') || 12)));
    let list = db.users.slice();
    if (q) list = list.filter(u => (u.username + ' ' + (u.name||'') + ' ' + (u.bio||'')).toLowerCase().includes(q));
    list.sort((a,b)=> (db.users.reduce((n,x)=>n+(((x.fanning||[]).includes(b.username))?1:0),0) - db.users.reduce((n,x)=>n+(((x.fanning||[]).includes(a.username))?1:0),0)) || (b.createdAt||0)-(a.createdAt||0));
    const total = list.length;
    const items = list.slice((page-1)*limit, page*limit).map(u => pubUser(u));
    return json(res, 200, { items, total, page, pages: Math.max(1, Math.ceil(total/limit)) });
  }

  if (method === 'POST' && p === '/api/videos') {
    requireAuth({ me });
    const ct = String(req.headers['content-type'] || '').split(';')[0].trim().toLowerCase();
    const ext = TYPES[ct];
    if (!ext) return err(res, 400, 'Use an MP4, WebM, or MOV video file');
    const title = clean(url.searchParams.get('title'), 100) || 'Untitled';
    const desc = cleanMultiline(url.searchParams.get('desc'), 1000);
    const duration = Math.max(0, Math.min(60, Number(url.searchParams.get('duration') || 0) || 0));
    const bytes = await readBody(req, MAX_VIDEO);
    if (!bytes.length) return err(res, 400, 'Empty file');
    const id = uid(10);
    const file = id + ext;
    let storedFile = file;
    if (STORAGE_ENABLED) {
      storedFile = await storageUpload('videos/' + file, bytes, ct);
    } else {
      fs.writeFileSync(path.join(UP, file), bytes);
    }
    const video = { id, owner: me.username, file: storedFile, title, desc, duration, likes: [], views: 0, createdAt: now() };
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
    me.fanning = me.fanning || [];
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
  server.listen(PORT, HOST, () => console.log(`Fanly running on http://${HOST}:${PORT} (postgres)`));
}
start().catch(e => { console.error('Failed to start:', e); process.exit(1); });
