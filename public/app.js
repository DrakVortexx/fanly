function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(r) { for (var t = 1; t < arguments.length; t++) { var o = null != arguments[t] ? arguments[t] : {}; t % 2 ? ownKeys(Object(o), !0).forEach(function (t) { _defineProperty(r, t, o[t]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(o)) : ownKeys(Object(o)).forEach(function (e) { Object.defineProperty(r, e, Object.getOwnPropertyDescriptor(o, e)); }); } return r; }
function _defineProperty(r, t, o) { return (t = _toPropertyKey(t)) in r ? Object.defineProperty(r, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : r[t] = o, r; }
function _toPropertyKey(r) { var o = _toPrimitive(r, "string"); return "symbol" == _typeof(o) ? o : o + ""; }
function _toPrimitive(t, e) { if ("object" != _typeof(t) && "function" != typeof t || !t) return t; for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != _typeof(o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o; throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value"); }
function _regenerator() { /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/babel/babel/blob/main/packages/babel-helpers/LICENSE */ var r, e, o = "function" == typeof Symbol ? Symbol : {}, n = o.iterator || "@@iterator", a = o.toStringTag || "@@toStringTag"; function i(o, n, a, i) { var u = n && n.prototype instanceof Generator ? n : Generator, f = Object.create(u.prototype); return _regeneratorDefine2(f, "_invoke", function (t, o, n) { var a, i, u, f = 0, p = n || [], y = !1, G = { p: 0, n: 0, v: r, a: l, f: l.bind(r, 4), d: function d(t, e) { return a = t, i = 0, u = r, G.n = e, c; } }; function l(t, o) { for (i = t, u = o, e = 0; !y && f && !n && e < p.length; e++) { var n, a = p[e], l = G.p, F = a[2]; t > 3 ? (n = F === o) && (u = a[(i = a[4]) ? 5 : (i = 3, 3)], a[4] = a[5] = r) : a[0] <= l && ((n = t < 2 && l < a[1]) ? (i = 0, G.v = o, G.n = a[1]) : l < F && (n = t < 3 || a[0] > o || o > F) && (a[4] = t, a[5] = o, G.n = F, i = 0)); } if (n || t > 1) return c; throw y = !0, o; } return function (n, p, F) { if (f > 1) throw TypeError("Generator is already running"); for (y && 1 === p && l(p, F), i = p, u = F; (e = i < 2 ? r : u) || !y;) { a || (i ? (i > 1 && (G.n = i < 3 ? -1 : u), l(i, u)) : G.v = u); try { if (f = 2, a) { if (i || (n = "next"), e = a[n]) { if (!(e = e.call(a, u))) throw TypeError("iterator result is not an object"); if (!e.done) return e; u = e.value, i < 2 && (i = 0); } else 1 === i && (e = a.return) && e.call(a), i < 2 && (u = TypeError("The iterator does not provide a '" + n + "' method"), i = 1); a = r; } else if ((e = (y = G.n < 0) ? u : t.call(o, G)) !== c) break; } catch (t) { a = r, i = 1, u = t; } finally { f = 1; } } return { value: e, done: y }; }; }(o, a, i), !0), f; } var c = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} e = Object.getPrototypeOf; var u = [][n] ? e(e([][n]())) : (_regeneratorDefine2(e = {}, n, function () { return this; }), e), f = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(u); function p(r) { return Object.setPrototypeOf ? Object.setPrototypeOf(r, GeneratorFunctionPrototype) : (r.__proto__ = GeneratorFunctionPrototype, _regeneratorDefine2(r, a, "GeneratorFunction")), r.prototype = Object.create(f), r; } return GeneratorFunction.prototype = GeneratorFunctionPrototype, _regeneratorDefine2(f, "constructor", GeneratorFunctionPrototype), _regeneratorDefine2(GeneratorFunctionPrototype, "constructor", GeneratorFunction), GeneratorFunction.displayName = "GeneratorFunction", _regeneratorDefine2(GeneratorFunctionPrototype, a, "GeneratorFunction"), _regeneratorDefine2(f), _regeneratorDefine2(f, a, "Generator"), _regeneratorDefine2(f, n, function () { return this; }), _regeneratorDefine2(f, "toString", function () { return "[object Generator]"; }), (_regenerator = function _regenerator() { return { w: i, m: p }; })(); }
function _regeneratorDefine2(e, r, n, t) { var i = Object.defineProperty; try { i({}, "", {}); } catch (e) { i = 0; } _regeneratorDefine2 = function _regeneratorDefine(e, r, n, t) { function o(r, n) { _regeneratorDefine2(e, r, function (e) { return this._invoke(r, n, e); }); } r ? i ? i(e, r, { value: n, enumerable: !t, configurable: !t, writable: !t }) : e[r] = n : (o("next", 0), o("throw", 1), o("return", 2)); }, _regeneratorDefine2(e, r, n, t); }
function _slicedToArray(e, i) { return _iterableToArrayLimit(e, i) || _unsupportedIterableToArray(e, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == t || t === ("undefined" != typeof Symbol && [][Symbol.iterator]) || t === []["@@iterator"])) return r; if (null != t) { var e, n, i, a, o = [], u = !0, f = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; u = !1; } else for (; !(u = (e = i.call(t)).done) && (o.push(e.value), o.length !== l); u = !0); } catch (r) { f = !0, n = r; } finally { try { if (!u && null != (a = t.return) && (a = a.call(t), Object(a) !== a)) return; } finally { if (f) throw n; } } return o; } }
function asyncGeneratorStep(n, t, e, r, o, a, c) { try { var i = n[a](c), u = i.value; } catch (n) { return void e(n); } i.done ? t(u) : Promise.resolve(u).then(r, o); }
function _asyncToGenerator(n) { return function () { var t = this, e = arguments; return new Promise(function (r, o) { var a = n.apply(t, e); function _next(n) { asyncGeneratorStep(a, r, o, _next, _throw, "next", n); } function _throw(n) { asyncGeneratorStep(a, r, o, _next, _throw, "throw", n); } _next(void 0); }); }; }
function _toConsumableArray(t) { var m = _iterableToArray(t); return m === t ? _arrayLikeToArray(t) : m || _unsupportedIterableToArray(t) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(t, e) { if (t) { if ("string" == typeof t) return _arrayLikeToArray(t, e); var o = {}.toString.call(t).slice(8, -1); return "Object" === o && t.constructor && (o = t.constructor.name), "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _arrayLikeToArray(t, e) : void 0; } }
function _iterableToArray(r) { var e = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (Array.isArray(r) && (null == e || e === ("undefined" != typeof Symbol && [][Symbol.iterator]) || e === []["@@iterator"])) return r; if (null != e) { for (var t, o = [], a = e.call(r); !(t = a.next()).done;) o.push(t.value); return o; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
if (!Element.prototype.closest) {
  Element.prototype.closest = function (s) {
    var el = this;
    do {
      if (el.matches ? el.matches(s) : el.msMatchesSelector && el.msMatchesSelector(s)) return el;
      el = el.parentElement || el.parentNode;
    } while (el && el.nodeType === 1);
    return null;
  };
}
if (!Element.prototype.matches) {
  Element.prototype.matches = Element.prototype.msMatchesSelector || Element.prototype.webkitMatchesSelector || function (s) {
    var m = (this.document || this.ownerDocument).querySelectorAll(s);
    var i = m.length;
    while (--i >= 0 && m.item(i) !== this) {}
    return i > -1;
  };
}
if (typeof window.IntersectionObserver === 'undefined') {
  window.IntersectionObserver = function (cb) {
    this.observe = function () {};
    this.unobserve = function () {};
    this.disconnect = function () {};
  };
  window.__noIO = true;
}
(function () {
  'use strict';

  var $ = function $(s) {
    var el = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
    return el.querySelector(s);
  };
  var $$ = function $$(s) {
    var el = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : document;
    return _toConsumableArray(el.querySelectorAll(s));
  };
  var main = $('#main');
  var sidebar = $('#sidebar');
  var topActions = $('#topActions');
  var searchForm = $('#searchForm');
  var searchInput = $('#searchInput');
  var state = {
    me: null,
    route: parseHash(),
    muted: true
  };
  function esc(s) {
    return String(s !== null && s !== void 0 ? s : '').replace(/[&<>"']/g, function (c) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[c];
    });
  }
  function fmtNum(n) {
    n = Number(n || 0);
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e4 ? 0 : 1) + 'K';
    return String(n);
  }
  function timeAgo(ts) {
    var s = Math.floor((Date.now() - Number(ts || 0)) / 1000);
    if (s < 60) return 'now';
    var m = Math.floor(s / 60);
    if (m < 60) return m + 'm';
    var h = Math.floor(m / 60);
    if (h < 24) return h + 'h';
    var d = Math.floor(h / 24);
    if (d < 7) return d + 'd';
    var w = Math.floor(d / 7);
    if (w < 5) return w + 'w';
    var mo = Math.floor(d / 30);
    if (mo < 12) return mo + 'mo';
    var y = Math.floor(d / 365);
    return y + 'y';
  }
  function api(_x) {
    return _api.apply(this, arguments);
  }
  function _api() {
    _api = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee5(path) {
      var opts,
        res,
        text,
        data,
        err,
        _args5 = arguments;
      return _regenerator().w(function (_context5) {
        while (1) switch (_context5.n) {
          case 0:
            opts = _args5.length > 1 && _args5[1] !== undefined ? _args5[1] : {};
            _context5.n = 1;
            return fetch(path, _objectSpread({
              headers: _objectSpread(_objectSpread({}, typeof FormData !== 'undefined' && opts.body instanceof FormData ? {} : {
                'Content-Type': 'application/json'
              }), opts.headers || {}),
              credentials: 'same-origin'
            }, opts));
          case 1:
            res = _context5.v;
            _context5.n = 2;
            return res.text();
          case 2:
            text = _context5.v;
            data = null;
            try {
              data = text ? JSON.parse(text) : null;
            } catch (_unused3) {
              data = {
                error: text || 'Bad response'
              };
            }
            if (res.ok) {
              _context5.n = 3;
              break;
            }
            err = new Error(data && data.error || res.statusText || 'Request failed');
            err.status = res.status;
            err.data = data;
            throw err;
          case 3:
            return _context5.a(2, data);
        }
      }, _callee5);
    }));
    return _api.apply(this, arguments);
  }
  function parseHash() {
    var h = location.hash.replace(/^#/, '') || '/';
    var _h$split = h.split('?'),
      _h$split2 = _slicedToArray(_h$split, 2),
      pathPart = _h$split2[0],
      qPart = _h$split2[1];
    return {
      path: pathPart || '/',
      params: new URLSearchParams(qPart || '')
    };
  }
  function nav(to) {
    location.hash = to;
  }
  window.addEventListener('hashchange', function () {
    state.route = parseHash();
    render();
  });
  searchForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = searchInput.value.trim();
    nav(q ? "#/search?q=".concat(encodeURIComponent(q)) : '#/');
  });
  function toast(msg) {
    var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'info';
    var box = $('.toast');
    if (!box) {
      box = document.createElement('div');
      box.className = 'toast';
      document.body.appendChild(box);
    }
    box.textContent = msg;
    box.className = 'toast show ' + type;
    clearTimeout(box._t);
    box._t = setTimeout(function () {
      return box.classList.remove('show');
    }, 2400);
  }
  function avatarHtml(user) {
    var cls = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
    var name = esc(user && user.name || user && user.username || '?');
    var av = user && user.avatar ? String(user.avatar) : '??';
    if (av.startsWith('/uploads/') || /^https?:\/\//i.test(av)) {
      return "<div class=\"avatar ".concat(cls, "\" title=\"").concat(name, "\" aria-label=\"").concat(name, "\"><img src=\"").concat(esc(av), "\" alt=\"").concat(name, "\"></div>");
    }
    var a = esc(av || '??');
    return "<div class=\"avatar ".concat(cls, "\" title=\"").concat(name, "\" aria-label=\"").concat(name, "\">").concat(a, "</div>");
  }
  function renderTopbar() {
    var me = state.me;
    topActions.innerHTML = me ? "<a class=\"btn sm primary\" href=\"#/upload\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M12 3v12\"/><path d=\"M7 8l5-5 5 5\"/><path d=\"M5 21h14\"/></svg><span class=\"hide-mobile\">Upload</span></a>\n         <a href=\"#/channel/".concat(encodeURIComponent(me.username), "\" aria-label=\"Your channel\">").concat(avatarHtml(me, ''), "</a>") : "<a class=\"btn primary sm\" href=\"#/login\">Log in</a>";
  }
  function navItem(hash, icon, label, active) {
    return "<a class=\"nav-item ".concat(active ? 'active' : '', "\" href=\"").concat(hash, "\"><svg class=\"icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">").concat(icon, "</svg><span>").concat(esc(label), "</span></a>");
  }
  var icons = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V21h14V9.8"/>',
    feed: '<path d="M16 3v10"/><path d="M13 6l3-3 3 3"/><path d="M4 14h16M4 19h10"/>',
    upload: '<path d="M12 3v12"/><path d="M7 8l5-5 5 5"/><path d="M5 21h14"/>',
    mine: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="M3 12h2m14 0h2M12 3v2m0 14v2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
    studio: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>'
  };
  function renderSidebar() {
    var r = state.route.path;
    var me = state.me;
    var html = '';
    html += navItem('#/', icons.home, 'Home', r === '/' || r === '');
    if (me) html += navItem('#/following', icons.feed, 'Following', r === '/following');
    html += "<div class=\"nav-sep\"></div>";
    if (me) {
      html += navItem('#/upload', icons.upload, 'Upload', r === '/upload');
      html += navItem('#/studio', icons.studio, 'Studio', r === '/studio' || r.startsWith('/studio/'));
      html += navItem("#/channel/".concat(encodeURIComponent(me.username)), icons.mine, 'Profile', r === '/channel/' + me.username);
      html += navItem('#/settings', icons.settings, 'Settings', r === '/settings');
    } else {
      html += "<div class=\"side-note\">Log in to upload shorts, follow creators, and comment.<br><a class=\"btn sm primary\" href=\"#/login\">Log in</a></div>";
    }
    html += "<div class=\"nav-sep\"></div><div class=\"side-note\">Fanly <span style=\"color:#6d6878\">\xB7 short videos</span></div>";
    sidebar.innerHTML = html;
  }
  function pauseAll(except) {
    $$('.short video').forEach(function (v) {
      if (v !== except) {
        v.pause();
      }
    });
  }
  function makeShort(v) {
    var owner = v.owner || {};
    var desc = (v.desc || '').trim();
    return "\n    <article class=\"short\" data-id=\"".concat(esc(v.id), "\">\n      <div class=\"player-shell\">\n        <video src=\"").concat(esc(v.src), "\" preload=\"metadata\" loop playsinline ").concat(state.muted ? 'muted' : '', " data-vid=\"").concat(esc(v.id), "\"></video>\n        <div class=\"play-hint\"><span><svg viewBox=\"0 0 24 24\"><path d=\"M8 5l11 7-11 7z\"/></svg></span></div>\n        <button class=\"mute-btn\" data-mute aria-label=\"").concat(state.muted ? 'Unmute' : 'Mute', "\" title=\"").concat(state.muted ? 'Unmute' : 'Mute', "\">\n          ").concat(state.muted ? '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 5 5M21 9l-5 5"/></svg>' : '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>', "\n        </button>\n        <div class=\"short-overlay\">\n          <a class=\"short-owner\" href=\"#/channel/").concat(encodeURIComponent(owner.username || ''), "\">\n            ").concat(avatarHtml(owner, 'md'), "\n            <div class=\"short-owner-meta\">\n              <div class=\"short-owner-name\">@").concat(esc(owner.username || 'user'), "</div>\n              <div class=\"short-owner-sub\">").concat(esc(owner.name || owner.username || ''), " \xB7 ").concat(fmtNum(v.views), " views</div>\n            </div>\n          </a>\n          <div class=\"short-cap\"><span class=\"title\">").concat(esc(v.title || 'Untitled'), "</span>").concat(desc ? " <span class=\"desc\">\u2014 ".concat(esc(desc), "</span>") : '', "</div>\n        </div>\n        <div class=\"progress-rail\"><div class=\"progress-fill\"></div></div>\n      </div>\n      <div class=\"short-actions\">\n        <button class=\"act like-btn ").concat(v.liked ? 'liked' : '', "\" data-like=\"").concat(esc(v.id), "\" aria-label=\"Like\">\n          <span class=\"act-bubble\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z\"/></svg></span>\n          <span class=\"act-label like-count\">").concat(fmtNum(v.likes), "</span>\n        </button>\n        <a class=\"act\" href=\"#/watch/").concat(encodeURIComponent(v.id), "\" aria-label=\"Comments\">\n          <span class=\"act-bubble\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg></span>\n          <span class=\"act-label\">").concat(fmtNum(v.commentCount || 0), "</span>\n        </a>\n        <button class=\"act\" data-share=\"").concat(esc(v.id), "\" aria-label=\"Share\">\n          <span class=\"act-bubble\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M4 12v7h16v-7\"/><path d=\"M12 3v12\"/><path d=\"m8 7 4-4 4 4\"/></svg></span>\n          <span class=\"act-label\">Share</span>\n        </button>\n        ").concat(v.mine ? '' : "\n        <button class=\"act fan-btn ".concat(v.fanned ? 'fanned' : '', "\" data-fan=\"").concat(esc(owner.username || ''), "\" data-vidowner=\"").concat(esc(v.id), "\" aria-label=\"").concat(v.fanned ? 'Fanning' : 'Fan', "\">\n          <span class=\"act-bubble\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M12 5v14M5 12h14\"/></svg></span>\n          <span class=\"act-label fan-label\">").concat(v.fanned ? 'Fanning' : 'Fan', "</span>\n        </button>"), "\n        <a class=\"act\" href=\"#/channel/").concat(encodeURIComponent(owner.username || ''), "\" aria-label=\"Channel\">\n          <span class=\"act-bubble\" style=\"padding:0;overflow:hidden\">").concat(avatarHtml(owner, ''), "</span>\n          <span class=\"act-label\">").concat(fmtNum(owner.fans || 0), "</span>\n        </a>\n      </div>\n    </article>");
  }
  function renderFeed(_x2) {
    return _renderFeed.apply(this, arguments);
  }
  function _renderFeed() {
    _renderFeed = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee6(kind) {
      var isFollowing, data, scroller, _t6;
      return _regenerator().w(function (_context6) {
        while (1) switch (_context6.p = _context6.n) {
          case 0:
            isFollowing = kind === 'following';
            if (!(isFollowing && !state.me)) {
              _context6.n = 1;
              break;
            }
            return _context6.a(2, nav('#/login'));
          case 1:
            searchInput.value = '';
            main.className = 'main feed-mode';
            main.innerHTML = "\n      <div class=\"feed-wrap\">\n        <div class=\"feed-top\">\n          <div>\n            <div class=\"feed-title\">".concat(isFollowing ? 'Following' : 'For you', "</div>\n            <div class=\"feed-sub\">").concat(isFollowing ? 'Shorts from creators you fan' : 'Fresh shorts from the community', "</div>\n          </div>\n        </div>\n        <div class=\"feed-scroller\" id=\"scroller\"><div class=\"empty\" style=\"margin:auto\">Loading\u2026</div></div>\n      </div>");
            _context6.p = 2;
            _context6.n = 3;
            return api(isFollowing ? '/api/feed?limit=24' : '/api/videos?sort=new&limit=24');
          case 3:
            data = _context6.v;
            scroller = $('#scroller');
            if (data.items.length) {
              _context6.n = 4;
              break;
            }
            scroller.innerHTML = "<div class=\"empty\" style=\"margin:auto\"><h2>".concat(isFollowing ? 'No shorts yet' : 'No shorts yet', "</h2><p>").concat(isFollowing ? 'Fan creators to see their shorts here.' : 'Be the first to post a short.', "</p>").concat(state.me ? '<a class="btn primary" href="#/upload">Upload a short</a>' : '<a class="btn primary" href="#/login">Log in to upload</a>', "</div>");
            return _context6.a(2);
          case 4:
            scroller.innerHTML = data.items.map(makeShort).join('');
            wireFeed(scroller, data.items);
            _context6.n = 6;
            break;
          case 5:
            _context6.p = 5;
            _t6 = _context6.v;
            $('#scroller').innerHTML = "<div class=\"empty\" style=\"margin:auto\"><h2>Could not load</h2><p>".concat(esc(_t6.message), "</p></div>");
          case 6:
            return _context6.a(2);
        }
      }, _callee6, null, [[2, 5]]);
    }));
    return _renderFeed.apply(this, arguments);
  }
  function wireFeed(scroller, items) {
    var byId = new Map(items.map(function (v) {
      return [v.id, v];
    }));
    // autoplay observer
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.65) {
          pauseAll(v);
          v.muted = state.muted;
          v.play().catch(function () {});
          var id = v.dataset.vid;
          // count view (server de-dupes)
          fetch("/api/videos/".concat(encodeURIComponent(id), "/view"), {
            method: 'POST',
            credentials: 'same-origin'
          }).then(function (r) {
            return r.json();
          }).then(function (r) {
            if (r && r.counted) {
              var _item$owner, _item$owner2;
              var card = v.closest('.short');
              var sub = card === null || card === void 0 ? void 0 : card.querySelector('.short-owner-sub');
              var item = byId.get(id);
              if (sub && item) sub.textContent = "".concat(((_item$owner = item.owner) === null || _item$owner === void 0 ? void 0 : _item$owner.name) || ((_item$owner2 = item.owner) === null || _item$owner2 === void 0 ? void 0 : _item$owner2.username) || '', " \xB7 ").concat(fmtNum(r.views), " views");
            }
          }).catch(function () {});
        } else {
          v.pause();
        }
      });
    }, {
      root: scroller,
      threshold: [0.65]
    });
    $$('.short video', scroller).forEach(function (video) {
      var _video$closest3;
      io.observe(video);
      // click to toggle pause
      video.addEventListener('click', function () {
        var _video$closest;
        if (video.paused) {
          video.play().catch(function () {});
        } else {
          video.pause();
        }
        var hint = (_video$closest = video.closest('.player-shell')) === null || _video$closest === void 0 ? void 0 : _video$closest.querySelector('.play-hint');
        if (hint) {
          hint.classList.toggle('show', video.paused);
        }
      });
      video.addEventListener('play', function () {
        var _video$closest2;
        return (_video$closest2 = video.closest('.player-shell')) === null || _video$closest2 === void 0 || (_video$closest2 = _video$closest2.querySelector('.play-hint')) === null || _video$closest2 === void 0 ? void 0 : _video$closest2.classList.remove('show');
      });
      video.addEventListener('pause', function () {/* only show hint when user paused via click; handled above */});
      // progress
      var fill = (_video$closest3 = video.closest('.player-shell')) === null || _video$closest3 === void 0 ? void 0 : _video$closest3.querySelector('.progress-fill');
      video.addEventListener('timeupdate', function () {
        if (fill && video.duration) fill.style.width = video.currentTime / video.duration * 100 + '%';
      });
      // if metadata fails (bad file) keep it from breaking layout
      video.addEventListener('error', function () {
        var shell = video.closest('.player-shell');
        if (shell) shell.style.background = '#18181c';
      });
    });

    // mute toggle (global)
    scroller.addEventListener('click', function (e) {
      var m = e.target.closest('[data-mute]');
      if (!m) return;
      state.muted = !state.muted;
      $$('.short video', scroller).forEach(function (v) {
        return v.muted = state.muted;
      });
      $$('[data-mute]', scroller).forEach(function (btn) {
        btn.setAttribute('aria-label', state.muted ? 'Unmute' : 'Mute');
        btn.title = state.muted ? 'Unmute' : 'Mute';
        btn.innerHTML = state.muted ? '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="m16 9 5 5M21 9l-5 5"/></svg>' : '<svg class="icon" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg>';
      });
    });

    // like
    scroller.addEventListener('click', /*#__PURE__*/function () {
      var _ref = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee(e) {
        var btn, id, r, _t;
        return _regenerator().w(function (_context) {
          while (1) switch (_context.p = _context.n) {
            case 0:
              btn = e.target.closest('[data-like]');
              if (btn) {
                _context.n = 1;
                break;
              }
              return _context.a(2);
            case 1:
              if (state.me) {
                _context.n = 2;
                break;
              }
              return _context.a(2, nav('#/login'));
            case 2:
              id = btn.getAttribute('data-like');
              _context.p = 3;
              _context.n = 4;
              return api("/api/videos/".concat(encodeURIComponent(id), "/like"), {
                method: 'POST',
                body: '{}'
              });
            case 4:
              r = _context.v;
              btn.classList.toggle('liked', r.liked);
              btn.querySelector('.like-count').textContent = fmtNum(r.likes);
              _context.n = 6;
              break;
            case 5:
              _context.p = 5;
              _t = _context.v;
              toast(_t.message, 'error');
            case 6:
              return _context.a(2);
          }
        }, _callee, null, [[3, 5]]);
      }));
      return function (_x3) {
        return _ref.apply(this, arguments);
      };
    }());

    // fan
    scroller.addEventListener('click', /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee2(e) {
        var btn, username, r, _t2;
        return _regenerator().w(function (_context2) {
          while (1) switch (_context2.p = _context2.n) {
            case 0:
              btn = e.target.closest('[data-fan]');
              if (btn) {
                _context2.n = 1;
                break;
              }
              return _context2.a(2);
            case 1:
              if (state.me) {
                _context2.n = 2;
                break;
              }
              return _context2.a(2, nav('#/login'));
            case 2:
              username = btn.getAttribute('data-fan');
              _context2.p = 3;
              _context2.n = 4;
              return api("/api/fan/".concat(encodeURIComponent(username)), {
                method: 'POST',
                body: '{}'
              });
            case 4:
              r = _context2.v;
              // update all fan buttons for this owner
              $$("[data-fan=\"".concat(CSS.escape(username), "\"]"), scroller).forEach(function (b) {
                b.classList.toggle('fanned', r.fanned);
                var lbl = b.querySelector('.fan-label');
                if (lbl) lbl.textContent = r.fanned ? 'Fanning' : 'Fan';
              });
              toast(r.fanned ? 'Fanning' : 'Unfanned');
              _context2.n = 6;
              break;
            case 5:
              _context2.p = 5;
              _t2 = _context2.v;
              toast(_t2.message, 'error');
            case 6:
              return _context2.a(2);
          }
        }, _callee2, null, [[3, 5]]);
      }));
      return function (_x4) {
        return _ref2.apply(this, arguments);
      };
    }());

    // share
    scroller.addEventListener('click', /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee3(e) {
        var btn, id, url, _t3, _t4;
        return _regenerator().w(function (_context3) {
          while (1) switch (_context3.p = _context3.n) {
            case 0:
              btn = e.target.closest('[data-share]');
              if (btn) {
                _context3.n = 1;
                break;
              }
              return _context3.a(2);
            case 1:
              id = btn.getAttribute('data-share');
              url = location.origin + location.pathname + '#/watch/' + encodeURIComponent(id);
              _context3.p = 2;
              if (!navigator.share) {
                _context3.n = 4;
                break;
              }
              _context3.n = 3;
              return navigator.share({
                title: 'Fanly',
                url: url
              });
            case 3:
              _context3.n = 6;
              break;
            case 4:
              _context3.n = 5;
              return navigator.clipboard.writeText(url);
            case 5:
              toast('Link copied');
            case 6:
              _context3.n = 11;
              break;
            case 7:
              _context3.p = 7;
              _t3 = _context3.v;
              _context3.p = 8;
              _context3.n = 9;
              return navigator.clipboard.writeText(url);
            case 9:
              toast('Link copied');
              _context3.n = 11;
              break;
            case 10:
              _context3.p = 10;
              _t4 = _context3.v;
              prompt('Copy link:', url);
            case 11:
              return _context3.a(2);
          }
        }, _callee3, null, [[8, 10], [2, 7]]);
      }));
      return function (_x5) {
        return _ref3.apply(this, arguments);
      };
    }());
  }
  function renderSearch() {
    return _renderSearch.apply(this, arguments);
  }
  function _renderSearch() {
    _renderSearch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee7() {
      var q, qs, data, grid, _t7;
      return _regenerator().w(function (_context7) {
        while (1) switch (_context7.p = _context7.n) {
          case 0:
            q = (state.route.params.get('q') || '').trim();
            searchInput.value = q;
            main.className = 'main';
            main.innerHTML = "\n      <div class=\"page-pad\">\n        <div class=\"page-head\">\n          <div><h1>".concat(q ? 'Search' : 'Browse', "</h1><p>").concat(q ? "Results for \u201C".concat(esc(q), "\u201D") : 'Find a short', "</p></div>\n        </div>\n        <div id=\"grid\" class=\"grid\"><div class=\"empty\">Loading\u2026</div></div>\n      </div>");
            _context7.p = 1;
            qs = new URLSearchParams({
              sort: 'new',
              limit: '24',
              page: state.route.params.get('page') || '1'
            });
            if (q) qs.set('q', q);
            _context7.n = 2;
            return api('/api/videos?' + qs.toString());
          case 2:
            data = _context7.v;
            grid = $('#grid');
            if (data.items.length) {
              _context7.n = 3;
              break;
            }
            grid.className = '';
            grid.innerHTML = "<div class=\"empty\"><h2>No results</h2><p>Try a different search.</p></div>";
            return _context7.a(2);
          case 3:
            grid.innerHTML = data.items.map(function (v) {
              var owner = v.owner || {};
              return "\n        <a class=\"grid-card\" href=\"#/watch/".concat(encodeURIComponent(v.id), "\">\n          <div class=\"grid-thumb\">\n            <video preload=\"metadata\" muted playsinline src=\"").concat(esc(v.src), "#t=0.1\" onerror=\"this.style.display='none'\"></video>\n            <div class=\"grid-play\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5l11 7-11 7z\"/></svg></div>\n          </div>\n          <div class=\"grid-meta\">\n            <div class=\"grid-title\">").concat(esc(v.title || 'Untitled'), "</div>\n            <div class=\"grid-sub\">@").concat(esc(owner.username || ''), " \xB7 ").concat(fmtNum(v.views), " views</div>\n          </div>\n        </a>");
            }).join('');
            _context7.n = 5;
            break;
          case 4:
            _context7.p = 4;
            _t7 = _context7.v;
            $('#grid').outerHTML = "<div class=\"empty\"><p>".concat(esc(_t7.message), "</p></div>");
          case 5:
            return _context7.a(2);
        }
      }, _callee7, null, [[1, 4]]);
    }));
    return _renderSearch.apply(this, arguments);
  }
  function renderWatch() {
    return _renderWatch.apply(this, arguments);
  }
  function _renderWatch() {
    _renderWatch = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee11() {
      var id, data, v, owner, desc, fanBtn, form, _t12;
      return _regenerator().w(function (_context11) {
        while (1) switch (_context11.p = _context11.n) {
          case 0:
            id = state.route.path.split('/')[2];
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\">Loading\u2026</div></div>";
            _context11.p = 1;
            _context11.n = 2;
            return api('/api/videos/' + encodeURIComponent(id));
          case 2:
            data = _context11.v;
            v = data.video;
            owner = v.owner || {};
            document.title = "".concat(v.title, " - Fanly");
            fetch("/api/videos/".concat(encodeURIComponent(v.id), "/view"), {
              method: 'POST',
              credentials: 'same-origin'
            }).then(function (r) {
              return r.json();
            }).then(function (r) {
              if (r && r.counted) {
                var el = $('#watchViews');
                if (el) el.textContent = fmtNum(r.views) + ' views';
              }
            }).catch(function () {});
            desc = (v.desc || '').trim();
            main.innerHTML = "\n      <div class=\"page-pad watch-page\">\n        <div class=\"watch-shell\">\n          <div class=\"player-shell watch-player\">\n            <video id=\"player\" src=\"".concat(esc(v.src), "\" controls autoplay loop playsinline ").concat(state.muted ? 'muted' : '', "></video>\n          </div>\n          <div class=\"watch-side\">\n            <div class=\"watch-head\">\n              <a class=\"watch-owner\" href=\"#/channel/").concat(encodeURIComponent(owner.username || ''), "\">\n                ").concat(avatarHtml(owner, 'md'), "\n                <div>\n                  <div class=\"owner-name\">@").concat(esc(owner.username || ''), "</div>\n                  <div class=\"owner-sub\">").concat(fmtNum(owner.fans), " fans \xB7 <span id=\"watchViews\">").concat(fmtNum(v.views), " views</span></div>\n                </div>\n              </a>\n              ").concat(v.mine ? "<a class=\"btn sm\" href=\"#/studio/".concat(encodeURIComponent(v.id), "\">Edit</a>") : "<button class=\"btn sm ".concat(v.fanned ? '' : 'primary', "\" id=\"fanBtn\">").concat(v.fanned ? 'Fanning' : 'Fan', "</button>"), "\n            </div>\n            <h1 class=\"watch-title\">").concat(esc(v.title || 'Untitled'), "</h1>\n            ").concat(desc ? "<p class=\"watch-desc\">".concat(esc(desc), "</p>") : '', "\n            <div class=\"watch-actions-row\">\n              <button class=\"btn sm ").concat(v.liked ? 'liked' : '', "\" id=\"likeBtn\">\n                <svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 7a5.5 5.5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9Z\"/></svg>\n                <span id=\"likeCount\">").concat(fmtNum(v.likes), "</span>\n              </button>\n              <button class=\"btn sm\" id=\"shareBtn\"><svg class=\"icon\" viewBox=\"0 0 24 24\"><path d=\"M4 12v7h16v-7\"/><path d=\"M12 3v12\"/><path d=\"m8 7 4-4 4 4\"/></svg>Share</button>\n              <span class=\"muted small\">").concat(new Date(v.createdAt).toLocaleDateString(), "</span>\n            </div>\n\n            <div class=\"comments\">\n              <h2 class=\"comments-title\"><span id=\"commentCount\">").concat(data.comments.length, "</span> Comments</h2>\n              ").concat(state.me ? "\n              <form class=\"comment-form\" id=\"commentForm\">\n                ".concat(avatarHtml(state.me, 'md'), "\n                <div class=\"comment-input-wrap\">\n                  <textarea id=\"commentInput\" rows=\"1\" placeholder=\"Add a comment...\" maxlength=\"1000\"></textarea>\n                  <div class=\"comment-form-actions\"><span></span><button type=\"submit\" class=\"btn primary sm\">Comment</button></div>\n                </div>\n              </form>") : "<div class=\"comment-login\"><a href=\"#/login\">Log in</a> to comment.</div>", "\n              <div class=\"comment-list\" id=\"commentList\">\n                ").concat(data.comments.length ? data.comments.map(commentHtml).join('') : "<div class=\"muted\" id=\"noComments\">No comments yet.</div>", "\n              </div>\n            </div>\n          </div>\n        </div>\n      </div>");
            $('#likeBtn').addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee8() {
              var r, _t8;
              return _regenerator().w(function (_context8) {
                while (1) switch (_context8.p = _context8.n) {
                  case 0:
                    if (state.me) {
                      _context8.n = 1;
                      break;
                    }
                    return _context8.a(2, nav('#/login'));
                  case 1:
                    _context8.p = 1;
                    _context8.n = 2;
                    return api("/api/videos/".concat(encodeURIComponent(v.id), "/like"), {
                      method: 'POST',
                      body: '{}'
                    });
                  case 2:
                    r = _context8.v;
                    $('#likeCount').textContent = fmtNum(r.likes);
                    $('#likeBtn').classList.toggle('liked', r.liked);
                    _context8.n = 4;
                    break;
                  case 3:
                    _context8.p = 3;
                    _t8 = _context8.v;
                    toast(_t8.message, 'error');
                  case 4:
                    return _context8.a(2);
                }
              }, _callee8, null, [[1, 3]]);
            })));
            fanBtn = $('#fanBtn');
            if (fanBtn) fanBtn.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee9() {
              var r, _t9;
              return _regenerator().w(function (_context9) {
                while (1) switch (_context9.p = _context9.n) {
                  case 0:
                    if (state.me) {
                      _context9.n = 1;
                      break;
                    }
                    return _context9.a(2, nav('#/login'));
                  case 1:
                    _context9.p = 1;
                    _context9.n = 2;
                    return api("/api/fan/".concat(encodeURIComponent(owner.username)), {
                      method: 'POST',
                      body: '{}'
                    });
                  case 2:
                    r = _context9.v;
                    fanBtn.textContent = r.fanned ? 'Fanning' : 'Fan';
                    fanBtn.classList.toggle('primary', !r.fanned);
                    $('.owner-sub').innerHTML = "".concat(fmtNum(r.fans), " fans \xB7 <span id=\"watchViews\">").concat($('#watchViews').textContent, "</span>");
                    _context9.n = 4;
                    break;
                  case 3:
                    _context9.p = 3;
                    _t9 = _context9.v;
                    toast(_t9.message, 'error');
                  case 4:
                    return _context9.a(2);
                }
              }, _callee9, null, [[1, 3]]);
            })));
            $('#shareBtn').addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee0() {
              var url, _t0, _t1;
              return _regenerator().w(function (_context0) {
                while (1) switch (_context0.p = _context0.n) {
                  case 0:
                    url = location.href;
                    _context0.p = 1;
                    if (!navigator.share) {
                      _context0.n = 3;
                      break;
                    }
                    _context0.n = 2;
                    return navigator.share({
                      title: v.title,
                      url: url
                    });
                  case 2:
                    _context0.n = 5;
                    break;
                  case 3:
                    _context0.n = 4;
                    return navigator.clipboard.writeText(url);
                  case 4:
                    toast('Link copied');
                  case 5:
                    _context0.n = 10;
                    break;
                  case 6:
                    _context0.p = 6;
                    _t0 = _context0.v;
                    _context0.p = 7;
                    _context0.n = 8;
                    return navigator.clipboard.writeText(url);
                  case 8:
                    toast('Link copied');
                    _context0.n = 10;
                    break;
                  case 9:
                    _context0.p = 9;
                    _t1 = _context0.v;
                    prompt('Copy link:', url);
                  case 10:
                    return _context0.a(2);
                }
              }, _callee0, null, [[7, 9], [1, 6]]);
            })));
            form = $('#commentForm');
            if (form) form.addEventListener('submit', /*#__PURE__*/function () {
              var _ref8 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee1(e) {
                var input, text, btn, _$, r, _t10;
                return _regenerator().w(function (_context1) {
                  while (1) switch (_context1.p = _context1.n) {
                    case 0:
                      e.preventDefault();
                      input = $('#commentInput');
                      text = input.value.trim();
                      if (text) {
                        _context1.n = 1;
                        break;
                      }
                      return _context1.a(2);
                    case 1:
                      btn = form.querySelector('button');
                      btn.disabled = true;
                      _context1.p = 2;
                      _context1.n = 3;
                      return api("/api/videos/".concat(encodeURIComponent(v.id), "/comment"), {
                        method: 'POST',
                        body: JSON.stringify({
                          text: text
                        })
                      });
                    case 3:
                      r = _context1.v;
                      (_$ = $('#noComments')) === null || _$ === void 0 || _$.remove();
                      $('#commentList').insertAdjacentHTML('afterbegin', commentHtml(r.comment));
                      input.value = '';
                      $('#commentCount').textContent = String(Number($('#commentCount').textContent || 0) + 1);
                      _context1.n = 5;
                      break;
                    case 4:
                      _context1.p = 4;
                      _t10 = _context1.v;
                      toast(_t10.message, 'error');
                    case 5:
                      _context1.p = 5;
                      btn.disabled = false;
                      return _context1.f(5);
                    case 6:
                      return _context1.a(2);
                  }
                }, _callee1, null, [[2, 4, 5, 6]]);
              }));
              return function (_x7) {
                return _ref8.apply(this, arguments);
              };
            }());
            $('#commentList').addEventListener('click', /*#__PURE__*/function () {
              var _ref9 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee10(e) {
                var btn, cid, _btn$closest, _t11;
                return _regenerator().w(function (_context10) {
                  while (1) switch (_context10.p = _context10.n) {
                    case 0:
                      btn = e.target.closest('[data-del-comment]');
                      if (btn) {
                        _context10.n = 1;
                        break;
                      }
                      return _context10.a(2);
                    case 1:
                      if (confirm('Delete this comment?')) {
                        _context10.n = 2;
                        break;
                      }
                      return _context10.a(2);
                    case 2:
                      cid = btn.getAttribute('data-del-comment');
                      _context10.p = 3;
                      _context10.n = 4;
                      return api('/api/comments/' + encodeURIComponent(cid), {
                        method: 'DELETE'
                      });
                    case 4:
                      (_btn$closest = btn.closest('.comment')) === null || _btn$closest === void 0 || _btn$closest.remove();
                      $('#commentCount').textContent = String(Math.max(0, Number($('#commentCount').textContent || 0) - 1));
                      _context10.n = 6;
                      break;
                    case 5:
                      _context10.p = 5;
                      _t11 = _context10.v;
                      toast(_t11.message, 'error');
                    case 6:
                      return _context10.a(2);
                  }
                }, _callee10, null, [[3, 5]]);
              }));
              return function (_x8) {
                return _ref9.apply(this, arguments);
              };
            }());
            _context11.n = 4;
            break;
          case 3:
            _context11.p = 3;
            _t12 = _context11.v;
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><h2>Video unavailable</h2><p>".concat(esc(_t12.message), "</p><a class=\"btn\" href=\"#/\">Go home</a></div></div>");
          case 4:
            return _context11.a(2);
        }
      }, _callee11, null, [[1, 3]]);
    }));
    return _renderWatch.apply(this, arguments);
  }
  function commentHtml(c) {
    var owner = c.owner || {};
    return "<div class=\"comment\">\n      <a href=\"#/channel/".concat(encodeURIComponent(owner.username || ''), "\">").concat(avatarHtml(owner, 'md'), "</a>\n      <div class=\"comment-body\">\n        <div class=\"comment-head\"><a class=\"comment-author\" href=\"#/channel/").concat(encodeURIComponent(owner.username || ''), "\">@").concat(esc(owner.username || ''), "</a><span class=\"comment-time\">").concat(timeAgo(c.createdAt), "</span></div>\n        <div class=\"comment-text\">").concat(esc(c.text), "</div>\n      </div>\n      ").concat(c.mine ? "<button class=\"btn ghost sm comment-del\" data-del-comment=\"".concat(esc(c.id), "\" aria-label=\"Delete comment\">\u2715</button>") : '', "\n    </div>");
  }
  function renderChannel() {
    return _renderChannel.apply(this, arguments);
  }
  function _renderChannel() {
    _renderChannel = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee13() {
      var username, data, u, isMe, videos, grid, fanBtn, _t14;
      return _regenerator().w(function (_context13) {
        while (1) switch (_context13.p = _context13.n) {
          case 0:
            username = state.route.path.split('/')[2] || '';
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\">Loading\u2026</div></div>";
            _context13.p = 1;
            _context13.n = 2;
            return api('/api/users/' + encodeURIComponent(username));
          case 2:
            data = _context13.v;
            u = data.user;
            isMe = !!data.isMe;
            _context13.n = 3;
            return api('/api/videos?owner=' + encodeURIComponent(u.username) + '&sort=new&limit=30');
          case 3:
            videos = _context13.v;
            document.title = "".concat(u.name, " - Fanly");
            main.innerHTML = "\n      <div class=\"page-pad\">\n        <div class=\"channel-hero\">\n          <div class=\"channel-banner\"></div>\n          <div class=\"channel-head\">\n            ".concat(avatarHtml(u, 'xl'), "\n            <div class=\"channel-id\">\n              <h1 class=\"channel-name\">").concat(esc(u.name), "</h1>\n              <div class=\"channel-sub\">@").concat(esc(u.username), " <span class=\"dot\"></span> <span id=\"fanCount\">").concat(fmtNum(u.fans), "</span> fans <span class=\"dot\"></span> ").concat(fmtNum(u.videoCount), " shorts</div>\n              ").concat(u.bio ? "<div class=\"channel-bio\">".concat(esc(u.bio), "</div>") : '', "\n            </div>\n            <div class=\"channel-actions\">\n              ").concat(isMe ? "<a class=\"btn\" href=\"#/settings\">Edit profile</a><a class=\"btn\" href=\"#/studio\">Studio</a>" : "<button class=\"btn ".concat(data.fanned ? '' : 'primary', "\" id=\"fanBtn\">").concat(data.fanned ? 'Fanning' : 'Fan', "</button>"), "\n            </div>\n          </div>\n        </div>\n        <div class=\"section-title\">Shorts</div>\n        <div id=\"grid\" class=\"grid\"></div>\n      </div>");
            grid = $('#grid');
            if (!videos.items.length) {
              grid.className = '';
              grid.innerHTML = "<div class=\"empty\"><h2>No shorts yet</h2><p>".concat(isMe ? 'Shorts you upload will show up here.' : 'This creator has not posted yet.', "</p>").concat(isMe ? '<a class="btn primary" href="#/upload">Upload a short</a>' : '', "</div>");
            } else {
              grid.innerHTML = videos.items.map(function (v) {
                var owner = v.owner || {};
                return "<a class=\"grid-card\" href=\"#/watch/".concat(encodeURIComponent(v.id), "\">\n            <div class=\"grid-thumb\"><video preload=\"metadata\" muted playsinline src=\"").concat(esc(v.src), "#t=0.1\" onerror=\"this.style.display='none'\"></video><div class=\"grid-play\"><svg viewBox=\"0 0 24 24\"><path d=\"M8 5l11 7-11 7z\"/></svg></div></div>\n            <div class=\"grid-meta\"><div class=\"grid-title\">").concat(esc(v.title || 'Untitled'), "</div><div class=\"grid-sub\">").concat(fmtNum(v.views), " views \xB7 ").concat(timeAgo(v.createdAt), "</div></div>\n          </a>");
              }).join('');
            }
            fanBtn = $('#fanBtn');
            if (fanBtn) fanBtn.addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee12() {
              var r, _t13;
              return _regenerator().w(function (_context12) {
                while (1) switch (_context12.p = _context12.n) {
                  case 0:
                    if (state.me) {
                      _context12.n = 1;
                      break;
                    }
                    return _context12.a(2, nav('#/login'));
                  case 1:
                    _context12.p = 1;
                    _context12.n = 2;
                    return api("/api/fan/".concat(encodeURIComponent(u.username)), {
                      method: 'POST',
                      body: '{}'
                    });
                  case 2:
                    r = _context12.v;
                    fanBtn.textContent = r.fanned ? 'Fanning' : 'Fan';
                    fanBtn.classList.toggle('primary', !r.fanned);
                    $('#fanCount').textContent = fmtNum(r.fans);
                    _context12.n = 4;
                    break;
                  case 3:
                    _context12.p = 3;
                    _t13 = _context12.v;
                    toast(_t13.message, 'error');
                  case 4:
                    return _context12.a(2);
                }
              }, _callee12, null, [[1, 3]]);
            })));
            _context13.n = 5;
            break;
          case 4:
            _context13.p = 4;
            _t14 = _context13.v;
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><h2>Channel not found</h2><p>".concat(esc(_t14.message), "</p></div></div>");
          case 5:
            return _context13.a(2);
        }
      }, _callee13, null, [[1, 4]]);
    }));
    return _renderChannel.apply(this, arguments);
  }
  function renderUpload() {
    return _renderUpload.apply(this, arguments);
  }
  function _renderUpload() {
    _renderUpload = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee15() {
      var fileInput, titleInput, pickedDuration;
      return _regenerator().w(function (_context15) {
        while (1) switch (_context15.n) {
          case 0:
            if (state.me) {
              _context15.n = 1;
              break;
            }
            return _context15.a(2, nav('#/login'));
          case 1:
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "\n      <div class=\"page-pad\">\n        <div class=\"page-head\"><div><h1>Upload a short</h1><p>Vertical, quick, and straight to the point.</p></div></div>\n        <div class=\"panel form-panel\">\n          <form id=\"uploadForm\" class=\"stack\">\n            <label class=\"field\">\n              <span>Video file</span>\n              <input type=\"file\" id=\"videoFile\" accept=\"video/mp4,video/webm,video/quicktime,.mp4,.webm,.mov\" required>\n              <small class=\"muted\">MP4, WebM, or MOV. Max 50 MB. Under 60 seconds.</small>\n            </label>\n            <label class=\"field\"><span>Title</span><input type=\"text\" id=\"videoTitle\" maxlength=\"100\" placeholder=\"Title\" required></label>\n            <label class=\"field\"><span>Caption</span><textarea id=\"videoDesc\" rows=\"4\" maxlength=\"1000\" placeholder=\"Caption (optional)\"></textarea></label>\n            <div id=\"uploadPreview\" class=\"upload-preview hidden\"><video id=\"previewPlayer\" controls playsinline muted loop></video></div>\n            <div class=\"form-actions\">\n              <button type=\"submit\" class=\"btn primary\" id=\"uploadBtn\">Post short</button>\n              <span class=\"muted\" id=\"uploadStatus\"></span>\n            </div>\n            <div class=\"progress hidden\" id=\"uploadProgress\"><div class=\"progress-bar\" id=\"uploadBar\"></div></div>\n          </form>\n        </div>\n      </div>";
            fileInput = $('#videoFile');
            titleInput = $('#videoTitle');
            pickedDuration = 0;
            fileInput.addEventListener('change', function () {
              var f = fileInput.files[0];
              if (!f) return;
              if (!titleInput.value) titleInput.value = f.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim().slice(0, 100);
              var url = URL.createObjectURL(f);
              var pv = $('#previewPlayer');
              pv.src = url;
              $('#uploadPreview').classList.remove('hidden');
              pv.onloadedmetadata = function () {
                pickedDuration = isFinite(pv.duration) ? pv.duration : 0;
                if (pickedDuration > 60) {
                  $('#uploadStatus').textContent = 'Tip: this is over 60s — Fanly is best for shorts.';
                }
              };
            });
            $('#uploadForm').addEventListener('submit', /*#__PURE__*/function () {
              var _ref1 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee14(e) {
                var file, title, desc, btn, status, progress, bar, _t15;
                return _regenerator().w(function (_context14) {
                  while (1) switch (_context14.p = _context14.n) {
                    case 0:
                      e.preventDefault();
                      file = fileInput.files[0];
                      if (file) {
                        _context14.n = 1;
                        break;
                      }
                      return _context14.a(2);
                    case 1:
                      title = titleInput.value.trim() || 'Untitled';
                      desc = $('#videoDesc').value.trim();
                      btn = $('#uploadBtn');
                      status = $('#uploadStatus');
                      progress = $('#uploadProgress');
                      bar = $('#uploadBar');
                      btn.disabled = true;
                      status.textContent = 'Uploading…';
                      progress.classList.remove('hidden');
                      bar.style.width = '0%';
                      _context14.p = 2;
                      _context14.n = 3;
                      return new Promise(function (resolve, reject) {
                        var xhr = new XMLHttpRequest();
                        xhr.open('POST', '/api/videos?title=' + encodeURIComponent(title) + '&desc=' + encodeURIComponent(desc) + '&duration=' + encodeURIComponent(String(pickedDuration || 0)));
                        xhr.setRequestHeader('Content-Type', file.type || 'application/octet-stream');
                        xhr.upload.onprogress = function (ev) {
                          if (ev.lengthComputable) {
                            var pct = ev.loaded / ev.total * 100;
                            bar.style.width = pct.toFixed(1) + '%';
                            status.textContent = "Uploading\u2026 ".concat(Math.round(pct), "%");
                          }
                        };
                        xhr.onload = function () {
                          if (xhr.status >= 200 && xhr.status < 300) {
                            try {
                              resolve(JSON.parse(xhr.responseText));
                            } catch (_unused6) {
                              resolve({});
                            }
                          } else {
                            try {
                              reject(new Error(JSON.parse(xhr.responseText).error || 'Upload failed'));
                            } catch (_unused7) {
                              reject(new Error('Upload failed'));
                            }
                          }
                        };
                        xhr.onerror = function () {
                          return reject(new Error('Network error during upload'));
                        };
                        xhr.send(file);
                      });
                    case 3:
                      status.textContent = 'Posted!';
                      bar.style.width = '100%';
                      toast('Short posted');
                      setTimeout(function () {
                        return nav('#/');
                      }, 500);
                      _context14.n = 5;
                      break;
                    case 4:
                      _context14.p = 4;
                      _t15 = _context14.v;
                      status.textContent = _t15.message;
                      toast(_t15.message, 'error');
                      btn.disabled = false;
                    case 5:
                      return _context14.a(2);
                  }
                }, _callee14, null, [[2, 4]]);
              }));
              return function (_x9) {
                return _ref1.apply(this, arguments);
              };
            }());
          case 2:
            return _context15.a(2);
        }
      }, _callee15);
    }));
    return _renderUpload.apply(this, arguments);
  }
  function renderStudio() {
    return _renderStudio.apply(this, arguments);
  }
  function _renderStudio() {
    _renderStudio = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee17() {
      var data, list, _t17;
      return _regenerator().w(function (_context17) {
        while (1) switch (_context17.p = _context17.n) {
          case 0:
            if (state.me) {
              _context17.n = 1;
              break;
            }
            return _context17.a(2, nav('#/login'));
          case 1:
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"page-head\"><div><h1>Studio</h1><p>Manage your shorts.</p></div><a class=\"btn primary\" href=\"#/upload\">Upload</a></div><div id=\"studioList\" class=\"stack\"><div class=\"empty\">Loading\u2026</div></div></div>";
            _context17.p = 2;
            _context17.n = 3;
            return api('/api/videos?owner=' + encodeURIComponent(state.me.username) + '&sort=new&limit=50');
          case 3:
            data = _context17.v;
            list = $('#studioList');
            if (data.items.length) {
              _context17.n = 4;
              break;
            }
            list.innerHTML = "<div class=\"empty\"><h2>No shorts yet</h2><p>Upload your first short.</p><a class=\"btn primary\" href=\"#/upload\">Upload</a></div>";
            return _context17.a(2);
          case 4:
            list.innerHTML = data.items.map(function (v) {
              return "\n        <div class=\"studio-item\" data-vid=\"".concat(esc(v.id), "\">\n          <a class=\"thumb small\" href=\"#/watch/").concat(encodeURIComponent(v.id), "\"><video preload=\"metadata\" muted playsinline src=\"").concat(esc(v.src), "#t=0.1\" onerror=\"this.style.display='none'\"></video></a>\n          <div class=\"studio-meta\">\n            <div class=\"studio-title\"><a href=\"#/watch/").concat(encodeURIComponent(v.id), "\">").concat(esc(v.title), "</a></div>\n            <div class=\"muted small\">").concat(fmtNum(v.views), " views <span class=\"dot\"></span> ").concat(fmtNum(v.likes), " likes <span class=\"dot\"></span> ").concat(fmtNum(v.commentCount), " comments <span class=\"dot\"></span> ").concat(timeAgo(v.createdAt), "</div>\n          </div>\n          <div class=\"studio-actions\">\n            <a class=\"btn sm\" href=\"#/studio/").concat(encodeURIComponent(v.id), "\">Edit</a>\n            <button class=\"btn sm danger\" data-del=\"").concat(esc(v.id), "\">Delete</button>\n          </div>\n        </div>");
            }).join('');
            list.addEventListener('click', /*#__PURE__*/function () {
              var _ref10 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee16(e) {
                var btn, id, _t16;
                return _regenerator().w(function (_context16) {
                  while (1) switch (_context16.p = _context16.n) {
                    case 0:
                      btn = e.target.closest('[data-del]');
                      if (btn) {
                        _context16.n = 1;
                        break;
                      }
                      return _context16.a(2);
                    case 1:
                      if (confirm('Delete this short permanently?')) {
                        _context16.n = 2;
                        break;
                      }
                      return _context16.a(2);
                    case 2:
                      id = btn.getAttribute('data-del');
                      btn.disabled = true;
                      _context16.p = 3;
                      _context16.n = 4;
                      return api('/api/videos/' + encodeURIComponent(id), {
                        method: 'DELETE'
                      });
                    case 4:
                      btn.closest('.studio-item').remove();
                      toast('Deleted');
                      _context16.n = 6;
                      break;
                    case 5:
                      _context16.p = 5;
                      _t16 = _context16.v;
                      toast(_t16.message, 'error');
                      btn.disabled = false;
                    case 6:
                      return _context16.a(2);
                  }
                }, _callee16, null, [[3, 5]]);
              }));
              return function (_x0) {
                return _ref10.apply(this, arguments);
              };
            }());
            _context17.n = 6;
            break;
          case 5:
            _context17.p = 5;
            _t17 = _context17.v;
            $('#studioList').innerHTML = "<div class=\"empty\"><p>".concat(esc(_t17.message), "</p></div>");
          case 6:
            return _context17.a(2);
        }
      }, _callee17, null, [[2, 5]]);
    }));
    return _renderStudio.apply(this, arguments);
  }
  function renderStudioEdit() {
    return _renderStudioEdit.apply(this, arguments);
  }
  function _renderStudioEdit() {
    _renderStudioEdit = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee19() {
      var id, data, v, _t19;
      return _regenerator().w(function (_context19) {
        while (1) switch (_context19.p = _context19.n) {
          case 0:
            if (state.me) {
              _context19.n = 1;
              break;
            }
            return _context19.a(2, nav('#/login'));
          case 1:
            id = state.route.path.split('/')[2];
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\">Loading\u2026</div></div>";
            _context19.p = 2;
            _context19.n = 3;
            return api('/api/videos/' + encodeURIComponent(id));
          case 3:
            data = _context19.v;
            v = data.video;
            if (v.mine) {
              _context19.n = 4;
              break;
            }
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><h2>Not allowed</h2></div></div>";
            return _context19.a(2);
          case 4:
            main.innerHTML = "<div class=\"page-pad\"><div class=\"page-head\"><div><h1>Edit short</h1></div><a class=\"btn\" href=\"#/watch/".concat(encodeURIComponent(v.id), "\">View</a></div>\n        <div class=\"panel form-panel\"><div class=\"edit-preview\"><video controls playsinline loop muted src=\"").concat(esc(v.src), "\"></video></div>\n        <form id=\"editForm\" class=\"stack\">\n          <label class=\"field\"><span>Title</span><input id=\"editTitle\" type=\"text\" maxlength=\"100\" value=\"").concat(esc(v.title), "\" required></label>\n          <label class=\"field\"><span>Caption</span><textarea id=\"editDesc\" rows=\"5\" maxlength=\"1000\">").concat(esc(v.desc || ''), "</textarea></label>\n          <div class=\"form-actions\"><button class=\"btn primary\" type=\"submit\">Save</button><a class=\"btn\" href=\"#/studio\">Back</a></div>\n          <div class=\"muted small\" id=\"editStatus\"></div>\n        </form></div></div>");
            $('#editForm').addEventListener('submit', /*#__PURE__*/function () {
              var _ref11 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee18(e) {
                var btn, _t18;
                return _regenerator().w(function (_context18) {
                  while (1) switch (_context18.p = _context18.n) {
                    case 0:
                      e.preventDefault();
                      btn = e.target.querySelector('button');
                      btn.disabled = true;
                      _context18.p = 1;
                      _context18.n = 2;
                      return api('/api/videos/' + encodeURIComponent(v.id), {
                        method: 'PATCH',
                        body: JSON.stringify({
                          title: $('#editTitle').value.trim(),
                          desc: $('#editDesc').value.trim()
                        })
                      });
                    case 2:
                      $('#editStatus').textContent = 'Saved.';
                      toast('Saved');
                      _context18.n = 4;
                      break;
                    case 3:
                      _context18.p = 3;
                      _t18 = _context18.v;
                      $('#editStatus').textContent = _t18.message;
                      toast(_t18.message, 'error');
                    case 4:
                      _context18.p = 4;
                      btn.disabled = false;
                      return _context18.f(4);
                    case 5:
                      return _context18.a(2);
                  }
                }, _callee18, null, [[1, 3, 4, 5]]);
              }));
              return function (_x1) {
                return _ref11.apply(this, arguments);
              };
            }());
            _context19.n = 6;
            break;
          case 5:
            _context19.p = 5;
            _t19 = _context19.v;
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><p>".concat(esc(_t19.message), "</p></div></div>");
          case 6:
            return _context19.a(2);
        }
      }, _callee19, null, [[2, 5]]);
    }));
    return _renderStudioEdit.apply(this, arguments);
  }
  function renderSettings() {
    return _renderSettings.apply(this, arguments);
  }
  function _renderSettings() {
    _renderSettings = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee23() {
      var me, avatarFileInput;
      return _regenerator().w(function (_context23) {
        while (1) switch (_context23.n) {
          case 0:
            if (state.me) {
              _context23.n = 1;
              break;
            }
            return _context23.a(2, nav('#/login'));
          case 1:
            me = state.me;
            searchInput.value = '';
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"page-head\"><div><h1>Settings</h1><p>Your profile.</p></div></div>\n      <div class=\"panel form-panel\"><form id=\"profileForm\" class=\"stack\">\n        <div class=\"settings-avatar-row\">".concat(avatarHtml(me, 'xl'), "<div class=\"field\" style=\"flex:1\"><span>Avatar emoji</span><input id=\"setAvatar\" type=\"text\" value=\"").concat(esc(me.avatar || '🙂'), "\" maxlength=\"4\" style=\"max-width:120px\"></div><div class=\"field\" style=\"flex:1\"><span>Avatar image</span><input id=\"setAvatarFile\" type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/gif\"></div></div>\n        <label class=\"field\"><span>Display name</span><input id=\"setName\" type=\"text\" maxlength=\"30\" value=\"").concat(esc(me.name || ''), "\"></label>\n        <label class=\"field\"><span>Username</span><input type=\"text\" value=\"").concat(esc(me.username), "\" disabled><small class=\"muted\">Usernames can\u2019t be changed.</small></label>\n        <label class=\"field\"><span>Bio</span><textarea id=\"setBio\" rows=\"4\" maxlength=\"200\" placeholder=\"About you\">").concat(esc(me.bio || ''), "</textarea></label>\n        <div class=\"form-actions\"><button class=\"btn primary\" type=\"submit\">Save</button><button class=\"btn danger\" type=\"button\" id=\"logoutBtn\">Log out</button></div>\n        <div class=\"muted small\" id=\"settingsStatus\"></div>\n      </form></div></div>");
            $('#profileForm').addEventListener('submit', /*#__PURE__*/function () {
              var _ref12 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee20(e) {
                var btn, r, _t20;
                return _regenerator().w(function (_context20) {
                  while (1) switch (_context20.p = _context20.n) {
                    case 0:
                      e.preventDefault();
                      btn = e.target.querySelector('button[type=submit]');
                      btn.disabled = true;
                      _context20.p = 1;
                      _context20.n = 2;
                      return api('/api/profile', {
                        method: 'POST',
                        body: JSON.stringify({
                          name: $('#setName').value.trim(),
                          bio: $('#setBio').value,
                          avatar: $('#setAvatar').value
                        })
                      });
                    case 2:
                      r = _context20.v;
                      state.me = r.user;
                      renderTopbar();
                      renderSidebar();
                      toast('Saved');
                      $('#settingsStatus').textContent = 'Saved.';
                      _context20.n = 4;
                      break;
                    case 3:
                      _context20.p = 3;
                      _t20 = _context20.v;
                      toast(_t20.message, 'error');
                      $('#settingsStatus').textContent = _t20.message;
                    case 4:
                      _context20.p = 4;
                      btn.disabled = false;
                      return _context20.f(4);
                    case 5:
                      return _context20.a(2);
                  }
                }, _callee20, null, [[1, 3, 4, 5]]);
              }));
              return function (_x10) {
                return _ref12.apply(this, arguments);
              };
            }());
            avatarFileInput = $('#setAvatarFile');
            if (avatarFileInput) avatarFileInput.addEventListener('change', /*#__PURE__*/function () {
              var _ref13 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee21(e) {
                var file, r, _t21;
                return _regenerator().w(function (_context21) {
                  while (1) switch (_context21.p = _context21.n) {
                    case 0:
                      file = e.target.files && e.target.files[0];
                      if (file) {
                        _context21.n = 1;
                        break;
                      }
                      return _context21.a(2);
                    case 1:
                      $('#settingsStatus').textContent = 'Uploading avatar...';
                      _context21.p = 2;
                      _context21.n = 3;
                      return api('/api/profile/avatar', {
                        method: 'POST',
                        headers: {
                          'Content-Type': file.type || 'application/octet-stream'
                        },
                        body: file
                      });
                    case 3:
                      r = _context21.v;
                      state.me = r.user;
                      renderTopbar();
                      renderSidebar();
                      render();
                      toast('Avatar updated');
                      $('#settingsStatus').textContent = 'Avatar updated.';
                      _context21.n = 5;
                      break;
                    case 4:
                      _context21.p = 4;
                      _t21 = _context21.v;
                      toast(_t21.message, 'error');
                      $('#settingsStatus').textContent = _t21.message;
                    case 5:
                      _context21.p = 5;
                      e.target.value = '';
                      return _context21.f(5);
                    case 6:
                      return _context21.a(2);
                  }
                }, _callee21, null, [[2, 4, 5, 6]]);
              }));
              return function (_x11) {
                return _ref13.apply(this, arguments);
              };
            }());
            $('#logoutBtn').addEventListener('click', /*#__PURE__*/_asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee22() {
              return _regenerator().w(function (_context22) {
                while (1) switch (_context22.n) {
                  case 0:
                    _context22.n = 1;
                    return api('/api/logout', {
                      method: 'POST',
                      body: '{}'
                    }).catch(function () {});
                  case 1:
                    state.me = null;
                    renderTopbar();
                    renderSidebar();
                    nav('#/');
                    toast('Logged out');
                  case 2:
                    return _context22.a(2);
                }
              }, _callee22);
            })));
          case 2:
            return _context23.a(2);
        }
      }, _callee23);
    }));
    return _renderSettings.apply(this, arguments);
  }
  function renderLogin() {
    if (state.me) return nav('#/');
    searchInput.value = '';
    main.className = 'main';
    var mode = state.route.params.get('mode') === 'signup' ? 'signup' : 'login';
    main.innerHTML = "<div class=\"page-pad auth-wrap\"><div class=\"panel auth-panel\">\n      <div class=\"auth-brand\"><div class=\"logo\" aria-hidden=\"true\"><svg viewBox=\"0 0 24 24\" style=\"width:18px;height:18px;fill:#1a1216\"><path d=\"M8 5l11 7-11 7z\"/></svg></div><span class=\"auth-name\"><em>Fan</em>ly</span></div>\n      <h1>".concat(mode === 'signup' ? 'Create account' : 'Log in', "</h1>\n      <p class=\"muted\">").concat(mode === 'signup' ? 'Claim your name and start posting shorts.' : 'Welcome back to Fanly.', "</p>\n      <form id=\"authForm\" class=\"stack\" novalidate>\n        ").concat(mode === 'signup' ? "<label class=\"field\"><span>Display name</span><input id=\"authName\" type=\"text\" maxlength=\"30\" placeholder=\"Your name\"></label>" : '', "\n        <label class=\"field\"><span>Username</span><input id=\"authUser\" type=\"text\" minlength=\"3\" maxlength=\"20\" pattern=\"[a-zA-Z0-9_.]{3,20}\" placeholder=\"letters, numbers, _ or .\" autocomplete=\"username\" required></label>\n        <label class=\"field\"><span>Password</span><input id=\"authPass\" type=\"password\" minlength=\"8\" maxlength=\"128\" placeholder=\"").concat(mode === 'signup' ? 'At least 8 characters' : 'Password', "\" autocomplete=\"").concat(mode === 'signup' ? 'new-password' : 'current-password', "\" required></label>\n        <div class=\"form-error\" id=\"authError\" role=\"status\" aria-live=\"polite\"></div>\n        <button class=\"btn primary auth-submit\" type=\"submit\">").concat(mode === 'signup' ? 'Create account' : 'Log in', "</button>\n      </form>\n      <div class=\"auth-switch\">").concat(mode === 'signup' ? "Have an account? <a href=\"#/login\">Log in</a>" : "New here? <a href=\"#/login?mode=signup\">Create account</a>", "</div>\n    </div></div>");
    $('#authForm').addEventListener('submit', /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee4(e) {
        var err, username, password, name, btn, me, _t5;
        return _regenerator().w(function (_context4) {
          while (1) switch (_context4.p = _context4.n) {
            case 0:
              e.preventDefault();
              err = $('#authError');
              err.textContent = '';
              username = $('#authUser').value.trim();
              password = $('#authPass').value;
              name = $('#authName') ? $('#authName').value.trim() : '';
              if (/^[a-zA-Z0-9_.]{3,20}$/.test(username)) {
                _context4.n = 1;
                break;
              }
              err.textContent = 'Username must be 3-20 chars: letters, numbers, _ or .';
              return _context4.a(2);
            case 1:
              if (!(password.length < 8)) {
                _context4.n = 2;
                break;
              }
              err.textContent = 'Password must be at least 8 characters.';
              return _context4.a(2);
            case 2:
              btn = e.target.querySelector('button[type=submit]');
              btn.disabled = true;
              _context4.p = 3;
              _context4.n = 4;
              return api(mode === 'signup' ? '/api/signup' : '/api/login', {
                method: 'POST',
                body: JSON.stringify({
                  username: username,
                  password: password,
                  name: name
                })
              });
            case 4:
              _context4.n = 5;
              return api('/api/me');
            case 5:
              me = _context4.v;
              state.me = me.user;
              renderTopbar();
              renderSidebar();
              nav('#/');
              toast(mode === 'signup' ? 'Welcome to Fanly' : 'Welcome back');
              _context4.n = 7;
              break;
            case 6:
              _context4.p = 6;
              _t5 = _context4.v;
              err.textContent = _t5.message;
            case 7:
              _context4.p = 7;
              btn.disabled = false;
              return _context4.f(7);
            case 8:
              return _context4.a(2);
          }
        }, _callee4, null, [[3, 6, 7, 8]]);
      }));
      return function (_x6) {
        return _ref4.apply(this, arguments);
      };
    }());
  }
  function renderNotFound() {
    main.className = 'main';
    main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><h2>Not found</h2><p>This page doesn\u2019t exist.</p><a class=\"btn\" href=\"#/\">Go home</a></div></div>";
  }
  function render() {
    return _render.apply(this, arguments);
  }
  function _render() {
    _render = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee24() {
      var r, path, _t22;
      return _regenerator().w(function (_context24) {
        while (1) switch (_context24.p = _context24.n) {
          case 0:
            renderTopbar();
            renderSidebar();
            r = state.route;
            path = r.path;
            document.title = 'Fanly';
            _context24.p = 1;
            if (!(path === '/' || path === '')) {
              _context24.n = 3;
              break;
            }
            _context24.n = 2;
            return renderFeed('foryou');
          case 2:
            return _context24.a(2, _context24.v);
          case 3:
            if (!(path === '/following')) {
              _context24.n = 5;
              break;
            }
            _context24.n = 4;
            return renderFeed('following');
          case 4:
            return _context24.a(2, _context24.v);
          case 5:
            if (!(path === '/search')) {
              _context24.n = 7;
              break;
            }
            _context24.n = 6;
            return renderSearch();
          case 6:
            return _context24.a(2, _context24.v);
          case 7:
            if (!path.startsWith('/watch/')) {
              _context24.n = 9;
              break;
            }
            _context24.n = 8;
            return renderWatch();
          case 8:
            return _context24.a(2, _context24.v);
          case 9:
            if (!path.startsWith('/channel/')) {
              _context24.n = 11;
              break;
            }
            _context24.n = 10;
            return renderChannel();
          case 10:
            return _context24.a(2, _context24.v);
          case 11:
            if (!(path === '/upload')) {
              _context24.n = 13;
              break;
            }
            _context24.n = 12;
            return renderUpload();
          case 12:
            return _context24.a(2, _context24.v);
          case 13:
            if (!(path === '/studio')) {
              _context24.n = 15;
              break;
            }
            _context24.n = 14;
            return renderStudio();
          case 14:
            return _context24.a(2, _context24.v);
          case 15:
            if (!path.startsWith('/studio/')) {
              _context24.n = 17;
              break;
            }
            _context24.n = 16;
            return renderStudioEdit();
          case 16:
            return _context24.a(2, _context24.v);
          case 17:
            if (!(path === '/settings')) {
              _context24.n = 19;
              break;
            }
            _context24.n = 18;
            return renderSettings();
          case 18:
            return _context24.a(2, _context24.v);
          case 19:
            if (!(path === '/login')) {
              _context24.n = 20;
              break;
            }
            return _context24.a(2, renderLogin());
          case 20:
            return _context24.a(2, renderNotFound());
          case 21:
            _context24.p = 21;
            _t22 = _context24.v;
            console.error(_t22);
            main.className = 'main';
            main.innerHTML = "<div class=\"page-pad\"><div class=\"empty\"><h2>Something went wrong</h2><p>".concat(esc(_t22.message), "</p></div></div>");
          case 22:
            return _context24.a(2);
        }
      }, _callee24, null, [[1, 21]]);
    }));
    return _render.apply(this, arguments);
  }
  function boot() {
    return _boot.apply(this, arguments);
  }
  function _boot() {
    _boot = _asyncToGenerator(/*#__PURE__*/_regenerator().m(function _callee25() {
      var d, _t23;
      return _regenerator().w(function (_context25) {
        while (1) switch (_context25.p = _context25.n) {
          case 0:
            _context25.p = 0;
            _context25.n = 1;
            return api('/api/me');
          case 1:
            d = _context25.v;
            state.me = d.user;
            _context25.n = 3;
            break;
          case 2:
            _context25.p = 2;
            _t23 = _context25.v;
            state.me = null;
          case 3:
            render();
          case 4:
            return _context25.a(2);
        }
      }, _callee25, null, [[0, 2]]);
    }));
    return _boot.apply(this, arguments);
  }
  boot();
})();