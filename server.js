// Fanly v1: no dependencies. Run: node server.js
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const DB = path.join(__dirname, 'data.json'), UP = path.join(__dirname, 'uploads');
fs.mkdirSync(UP, { recursive: true });
// All storage is here: swap load/save for your database later.
const db = fs.existsSync(DB) ? JSON.parse(fs.readFileSync(DB)) : { users: [], videos: [] };
const save = () => { fs.writeFileSync(DB + '.tmp', JSON.stringify(db, null, 2)); fs.renameSync(DB + '.tmp', DB); };
const sessions = new Map(), id = () => crypto.randomBytes(9).toString('hex');
const hash = (p, salt) => crypto.scryptSync(p, salt, 32).toString('hex');
const TYPES = { 'video/mp4': '.mp4', 'video/webm': '.webm', 'video/quicktime': '.mov' };
const send = (res, code, body, headers = {}) => { res.writeHead(code, { 'Content-Type': 'application/json', ...headers }); res.end(JSON.stringify(body)); };
function read(req, max) {
  return new Promise((ok, no) => {
    const parts = []; let n = 0;
    req.on('data', d => { n += d.length; if (n > max) { no(new Error('That file is too big (50 MB max)')); req.destroy(); } else parts.push(d); });
    req.on('end', () => ok(Buffer.concat(parts))); req.on('error', no);
  });
}
function file(req, res, f, type) {
  if (!fs.existsSync(f)) return send(res, 404, { error: 'Not found' });
  const size = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(req.headers.range || '');
  const start = m ? +m[1] : 0, end = m && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  if (start > end) { res.writeHead(416); return res.end(); }
  res.writeHead(m ? 206 : 200, { 'Content-Type': type, 'Content-Length': end - start + 1, 'Accept-Ranges': 'bytes',
    'X-Content-Type-Options': 'nosniff', ...(m && { 'Content-Range': `bytes ${start}-${end}/${size}` }) });
  fs.createReadStream(f, { start, end }).pipe(res);
}
const profile = u => ({ username: u.username, name: u.name, bio: u.bio, avatar: u.avatar, fans: db.users.filter(x => x.fanning.includes(u.username)).length });
const guest = { username: '', name: '', bio: '', avatar: '🙂', fans: 0, fanning: [] };
const view = (v, me) => ({ id: v.id, title: v.title, src: '/uploads/' + v.file, views: v.viewers.length, likes: v.likes.length,
  liked: me ? v.likes.includes(me.username) : false, fanned: me ? me.fanning.includes(v.owner) : false, mine: me ? v.owner === me.username : false,
  by: profile(db.users.find(u => u.username === v.owner)) });
const toggle = (a, x) => { const i = a.indexOf(x); i < 0 ? a.push(x) : a.splice(i, 1); };

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x'), p = url.pathname, m = req.method;
    if (p === '/') return file(req, res, path.join(__dirname, 'public/index.html'), 'text/html; charset=utf-8');
    if (p.startsWith('/uploads/')) {
      const name = path.basename(p), type = Object.keys(TYPES).find(t => name.endsWith(TYPES[t]));
      return file(req, res, path.join(UP, name), type || 'application/octet-stream');
    }
    const token = /sid=(\w+)/.exec(req.headers.cookie || '')?.[1];
    const me = db.users.find(u => u.username === sessions.get(token));
    const json = async () => JSON.parse((await read(req, 1e4)) || '{}');
    const cookie = t => ({ 'Set-Cookie': `sid=${t}; HttpOnly; SameSite=Strict; Path=/` });
    if (m !== 'GET' && req.headers.origin && new URL(req.headers.origin).host !== req.headers.host) return send(res, 403, { error: 'Blocked' });
    if (m === 'POST' && (p === '/api/signup' || p === '/api/login')) {
      const b = await json(), username = String(b.username || '').toLowerCase().trim(), pass = String(b.password || '');
      let u = db.users.find(x => x.username === username);
      if (p === '/api/signup') {
        if (!/^[a-z0-9_.]{3,20}$/.test(username)) throw new Error('Username: 3-20 letters, numbers, _ or .');
        if (pass.length < 8) throw new Error('Password needs at least 8 characters');
        if (u) throw new Error('That username is taken');
        const salt = id();
        db.users.push(u = { username, salt, hash: hash(pass, salt), name: username, bio: '', avatar: '🙂', fanning: [] }); save();
      } else if (!u || hash(pass, u.salt) !== u.hash) throw new Error('Wrong username or password');
      const t = id(); sessions.set(t, username); return send(res, 200, {}, cookie(t));
    }
    if (p === '/api/logout') { sessions.delete(token); return send(res, 200, {}); }
    if (p === '/api/state') {
      if (me) return send(res, 200, { guest: false, me: profile(me), videos: db.videos.map(v => view(v, me)).reverse() });
      return send(res, 200, { guest: true, me: { ...guest }, videos: db.videos.map(v => view(v, null)).reverse().slice(0, 20) });
    }
    if (!me) return send(res, 401, { error: 'Sign up to keep watching' });
    if (m === 'POST' && p === '/api/profile') {
      const b = await json();
      me.name = String(b.name || '').trim().slice(0, 30) || me.username;
      me.bio = String(b.bio || '').slice(0, 160); me.avatar = [...String(b.avatar || '🙂')].slice(0, 2).join('');
      save(); return send(res, 200, {});
    }
    if (m === 'POST' && p === '/api/videos') {
      const ext = TYPES[req.headers['content-type']];
      if (!ext) throw new Error('Use an MP4, WebM or MOV file');
      const data = await read(req, 50e6), vid = id();
      fs.writeFileSync(path.join(UP, vid + ext), data);
      db.videos.push({ id: vid, owner: me.username, file: vid + ext, title: (url.searchParams.get('title') || 'Untitled').slice(0, 80), likes: [], viewers: [] });
      save(); return send(res, 200, {});
    }
    const [, , kind, key, action] = p.split('/');
    if (m === 'POST' && kind === 'fan' && key !== me.username && db.users.some(u => u.username === key)) { toggle(me.fanning, key); save(); return send(res, 200, {}); }
    const v = kind === 'videos' && db.videos.find(x => x.id === key);
    if (m === 'POST' && v) {
      if (action === 'like') toggle(v.likes, me.username);
      else if (action === 'view') { if (!v.viewers.includes(me.username)) v.viewers.push(me.username); }
      else if (v.owner !== me.username) return send(res, 403, { error: 'Not your video' });
      else if (action === 'rename') v.title = String((await json()).title || '').slice(0, 80) || v.title;
      else if (action === 'delete') { db.videos.splice(db.videos.indexOf(v), 1); fs.rmSync(path.join(UP, v.file), { force: true }); }
      save(); return send(res, 200, {});
    }
    send(res, 404, { error: 'Not found' });
  } catch (e) { if (!res.headersSent) send(res, 400, { error: e.message }); }
});

if (require.main === module) server.listen(process.env.PORT || 3000, () => console.log('Fanly on http://localhost:' + (process.env.PORT || 3000)));
module.exports = server;
