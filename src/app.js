'use strict';

const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const crypto = require('node:crypto');
const {
  verifyPassword,
  hashPassword,
  signSession,
  verifySession,
  parseCookies,
  buildCookieHeader,
  buildNamedCookieHeader,
  COOKIE_NAME,
  VOTER_COOKIE_NAME,
  SESSION_TTL_MS
} = require('./auth');
const { resetDatabaseToSeed } = require('./db');

const GENRES = new Set(['Thơ', 'Truyện ngắn', 'Tiểu thuyết', 'Tản văn', 'Tùy bút', 'Nghị luận', 'Kịch ngắn']);
const EFFECTS = new Set(['birds', 'butterflies', 'petals', 'sunbeams', 'rainbow', 'fireflies', 'none']);
const COVERS = new Set(['kem-nang', 'hong-dao', 'xanh-ngoc', 'troi-som', 'giay-kraft', 'phuong-do']);
const BLOCK_TYPES = new Set(['heading', 'para', 'dropcap', 'poem', 'dialogue', 'stage', 'pagebreak']);
const ROLES = new Set(['author', 'editor', 'admin']);

const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd');
const slugify = s => fold(s).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'tac-pham';
const todayVN = () => new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });

function sanitizeBlocks(blocks) {
  if (!Array.isArray(blocks)) return [];
  const out = [];
  for (const bl of blocks.slice(0, 400)) {
    if (!bl || !BLOCK_TYPES.has(bl.type)) continue;
    if (bl.type === 'pagebreak') {
      out.push({ type: 'pagebreak' });
    } else if (bl.type === 'dialogue') {
      out.push({
        type: 'dialogue',
        name: String(bl.name || '').slice(0, 60),
        text: String(bl.text || '').slice(0, 12000)
      });
    } else {
      out.push({
        type: bl.type,
        text: String(bl.text || '').slice(0, 12000)
      });
    }
  }
  return out;
}

function createRateLimiter({ windowMs, max }) {
  const buckets = new Map();
  return function check(key) {
    const now = Date.now();
    let arr = buckets.get(key);
    if (!arr) {
      arr = [];
      buckets.set(key, arr);
    }
    while (arr.length && arr[0] <= now - windowMs) arr.shift();
    if (arr.length >= max) return false;
    arr.push(now);
    if (buckets.size > 2000) {
      for (const [k, v] of buckets) {
        if (!v.length || v[v.length - 1] <= now - windowMs) buckets.delete(k);
      }
    }
    return true;
  };
}

function createRequestHandler({ db, config }) {
  const coversDir = path.join(config.UPLOAD_DIR, 'covers');
  fs.mkdirSync(coversDir, { recursive: true });

  const authLimiter = createRateLimiter({ windowMs: 60_000, max: 25 });
  const noteLimiter = createRateLimiter({ windowMs: 60_000, max: 20 });
  const voteLimiter = createRateLimiter({ windowMs: 60_000, max: 45 });
  const heartLimiter = createRateLimiter({ windowMs: 60_000, max: 45 });

  function getClientIp(req) {
    if (config.TRUST_PROXY && req.headers['x-forwarded-for']) {
      return String(req.headers['x-forwarded-for']).split(',')[0].trim();
    }
    return (req.socket && req.socket.remoteAddress) || 'unknown';
  }

  function isHttpsReq(req) {
    if (config.COOKIE_SECURE) return true;
    if (config.TRUST_PROXY && req.headers['x-forwarded-proto'] === 'https') return true;
    return false;
  }

  function setSecurityHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  }

  function sendJson(res, status, data, extraHeaders = {}) {
    setSecurityHeaders(res);
    const body = JSON.stringify(data);
    res.writeHead(status, Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store'
    }, extraHeaders));
    res.end(body);
  }

  function readJsonBody(req, maxBytes = 1024 * 1024) {
    let preParsed;
    try {
      preParsed = req.body;
    } catch {
      return Promise.reject(Object.assign(new Error('JSON không hợp lệ.'), { status: 400 }));
    }
    if (preParsed !== undefined) {
      if (typeof req.body === 'string') {
        try { return Promise.resolve(JSON.parse(req.body || '{}')); } catch {
          return Promise.reject(Object.assign(new Error('JSON không hợp lệ.'), { status: 400 }));
        }
      }
      if (Buffer.isBuffer(req.body)) {
        try { return Promise.resolve(JSON.parse(req.body.toString('utf8') || '{}')); } catch {
          return Promise.reject(Object.assign(new Error('JSON không hợp lệ.'), { status: 400 }));
        }
      }
      if (req.body && typeof req.body === 'object') {
        return Promise.resolve(req.body);
      }
    }
    return new Promise((resolve, reject) => {
      let total = 0;
      const chunks = [];
      req.on('data', chunk => {
        total += chunk.length;
        if (total > maxBytes) {
          reject(Object.assign(new Error('Dữ liệu gửi lên quá lớn.'), { status: 413 }));
          req.destroy();
          return;
        }
        chunks.push(chunk);
      });
      req.on('end', () => {
        if (!chunks.length) return resolve({});
        try {
          resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
        } catch {
          reject(Object.assign(new Error('JSON không hợp lệ.'), { status: 400 }));
        }
      });
      req.on('error', err => reject(err));
    });
  }

  function getCurrentUser(req) {
    if (!config.ENABLE_LEGACY_AUTH) return null;
    const cookies = parseCookies(req.headers.cookie);
    const session = verifySession(cookies[COOKIE_NAME], config.SESSION_SECRET);
    if (!session) return null;
    let row = db.prepare('SELECT id, name, pen, email, role, bio, created_at FROM users WHERE id = ?').get(session.uid);
    if (!row && session.user && session.user.email) {
      row = db.prepare('SELECT id, name, pen, email, role, bio, created_at FROM users WHERE email = ?').get(session.user.email);
      if (!row) {
        const nowIso = new Date().toISOString();
        const u = session.user;
        db.prepare(`
          INSERT OR IGNORE INTO users (id, name, pen, email, pass_hash, role, bio, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(u.id, u.name, u.pen || u.name, u.email, hashPassword(crypto.randomBytes(16).toString('hex')), 'author', u.bio || '', nowIso);
        row = db.prepare('SELECT id, name, pen, email, role, bio, created_at FROM users WHERE id = ?').get(u.id);
      }
    }
    return row || null;
  }

  function getVoterIdentity(req, user) {
    if (user) {
      return { voterKey: 'user:' + user.id, voterName: user.pen || user.name, setCookie: null };
    }
    const cookies = parseCookies(req.headers.cookie);
    const raw = String(cookies[VOTER_COOKIE_NAME] || '').trim();
    if (/^[a-zA-Z0-9_-]{8,64}$/.test(raw)) {
      return { voterKey: 'guest:' + raw, voterName: 'Bạn đọc', setCookie: null };
    }
    const vid = crypto.randomUUID();
    const setCookie = buildNamedCookieHeader(VOTER_COOKIE_NAME, vid, { maxAge: 365 * 24 * 3600, secure: isHttpsReq(req) });
    return { voterKey: 'guest:' + vid, voterName: 'Bạn đọc', setCookie };
  }

  function peekVoterKey(req, user) {
    if (user) return 'user:' + user.id;
    const cookies = parseCookies(req.headers.cookie);
    const raw = String(cookies[VOTER_COOKIE_NAME] || '').trim();
    return /^[a-zA-Z0-9_-]{8,64}$/.test(raw) ? 'guest:' + raw : null;
  }

  function getSettings() {
    const rows = db.prepare('SELECT key, value_json FROM app_settings').all();
    const out = { requireApproval: false, featuredSlug: 'tap-tho-kiep-nguoi' };
    for (const r of rows) {
      try {
        out[r.key] = JSON.parse(r.value_json);
      } catch {}
    }
    return out;
  }

  function computeBlockStats(blocks) {
    let words = 0;
    for (const bl of (blocks || [])) {
      if (!bl || bl.type === 'pagebreak') continue;
      const t = String(bl.text || '').trim();
      if (t) words += t.split(/\s+/).filter(Boolean).length;
    }
    return { wordCount: words, mins: Math.max(1, Math.round(words / 190)), blockCount: (blocks || []).length };
  }

  function mapBookRow(row, { lite = false } = {}) {
    let blocks = [];
    try { blocks = JSON.parse(row.blocks_json || '[]'); } catch {}
    const stats = computeBlockStats(blocks);
    return {
      id: row.id,
      slug: row.slug,
      title: row.title,
      genre: row.genre,
      synopsis: row.synopsis,
      blocks: lite ? [] : blocks,
      blocksLoaded: !lite,
      wordCount: stats.wordCount,
      mins: stats.mins,
      blockCount: stats.blockCount,
      coverTemplate: row.cover_template,
      coverImage: row.cover_image,
      effect: row.effect,
      hearts: row.hearts,
      votes: Number(row.votes) || 0,
      status: row.status,
      reviewNote: row.review_note,
      authorId: row.author_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at
    };
  }

  function getBootstrapPayload(user, voterKey = null, { lite = false } = {}) {
    const isStaff = user && (user.role === 'admin' || user.role === 'editor');
    const userRows = isStaff
      ? db.prepare('SELECT id, name, pen, email, role, bio FROM users ORDER BY created_at ASC').all()
      : db.prepare('SELECT id, name, pen, role, bio FROM users ORDER BY created_at ASC').all();

    let bookRows;
    if (isStaff) {
      bookRows = db.prepare('SELECT * FROM books ORDER BY created_at DESC, updated_at DESC').all();
    } else if (user) {
      bookRows = db.prepare("SELECT * FROM books WHERE status = 'published' OR author_id = ? ORDER BY created_at DESC, updated_at DESC").all(user.id);
    } else {
      bookRows = db.prepare("SELECT * FROM books WHERE status = 'published' ORDER BY created_at DESC, updated_at DESC").all();
    }

    const books = bookRows.map(r => mapBookRow(r, { lite }));
    const idToSlug = {};
    for (const b of books) idToSlug[b.id] = b.slug;

    const noteRows = db.prepare('SELECT book_id, guest_name, body, created_date FROM book_notes ORDER BY created_at ASC').all();
    const notes = {};
    for (const n of noteRows) {
      const slug = idToSlug[n.book_id];
      if (!slug) continue;
      (notes[slug] = notes[slug] || []).push({
        name: n.guest_name,
        text: n.body,
        date: n.created_date
      });
    }

    return {
      user: user ? { id: user.id, name: user.name, pen: user.pen, email: user.email, role: user.role, bio: user.bio } : null,
      users: userRows.map(u => ({
        id: u.id,
        name: u.name,
        pen: u.pen,
        email: u.email || '',
        role: u.role,
        bio: u.bio || ''
      })),
      books,
      notes,
      votedSlugs: voterKey
        ? db.prepare("SELECT b.slug FROM book_votes v JOIN books b ON b.id = v.book_id WHERE v.voter_key = ? AND b.status = 'published'").all(voterKey).map(r => r.slug)
        : [],
      settings: getSettings()
    };
  }

  function saveUploadedCover(dataUrl, oldCoverUrl) {
    const s = String(dataUrl || '').trim();
    if (!s) {
      removeLocalCover(oldCoverUrl);
      return '';
    }
    if (s.startsWith('/uploads/covers/')) return s;
    const match = /^data:image\/(png|jpeg|jpg|webp|gif);base64,([A-Za-z0-9+/=]+)$/i.exec(s);
    if (!match) {
      throw Object.assign(new Error('Định dạng ảnh bìa không hợp lệ.'), { status: 400 });
    }
    const ext = match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
    const buf = Buffer.from(match[2], 'base64');
    if (buf.length > 1.5 * 1024 * 1024) {
      throw Object.assign(new Error('Ảnh bìa vượt quá dung lượng cho phép (1.5MB).'), { status: 400 });
    }
    if (config.IS_VERCEL) {
      removeLocalCover(oldCoverUrl);
      return `data:image/${ext === 'jpg' ? 'jpeg' : ext};base64,${match[2]}`;
    }
    const fileName = `cover-${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    fs.writeFileSync(path.join(coversDir, fileName), buf);
    if (oldCoverUrl && oldCoverUrl !== `/uploads/covers/${fileName}`) {
      removeLocalCover(oldCoverUrl);
    }
    return `/uploads/covers/${fileName}`;
  }

  function removeLocalCover(coverUrl) {
    if (!coverUrl || typeof coverUrl !== 'string' || !coverUrl.startsWith('/uploads/covers/')) return;
    const fileName = path.basename(coverUrl);
    const full = path.join(coversDir, fileName);
    if (full.startsWith(coversDir) && fs.existsSync(full)) {
      try { fs.unlinkSync(full); } catch {}
    }
  }

  async function serveStatic(res, filePath, contentType, cacheControl = 'public, max-age=300') {
    setSecurityHeaders(res);
    try {
      const buf = await fs.promises.readFile(filePath);
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': cacheControl
      });
      res.end(buf);
    } catch {
      sendJson(res, 404, { error: 'Không tìm thấy tài nguyên.' });
    }
  }

  return async function handleRequest(req, res) {
    const start = Date.now();
    try {
      const urlObj = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
      let pathname;
      try {
        pathname = decodeURIComponent(urlObj.pathname);
      } catch {
        sendJson(res, 400, { error: 'Đường dẫn không hợp lệ.' });
        return;
      }
      const method = (req.method || 'GET').toUpperCase();

      /* ---------- Static routes ---------- */
      if (method === 'GET' && (pathname === '/' || pathname === '/index.html')) {
        await serveStatic(res, path.join(config.PUBLIC_DIR, 'index.html'), 'text/html; charset=utf-8', 'no-cache');
        return;
      }

      if (method === 'GET' && pathname === '/firebase-config.js') {
        await serveStatic(res, path.join(config.PUBLIC_DIR, 'firebase-config.js'), 'application/javascript; charset=utf-8', 'no-cache');
        return;
      }

      if (method === 'GET' && pathname === '/logo-l.svg') {
        await serveStatic(res, path.join(config.PUBLIC_DIR, 'logo-l.svg'), 'image/svg+xml; charset=utf-8', 'public, max-age=86400');
        return;
      }

      if (method === 'GET' && pathname.startsWith('/covers/')) {
        const publicCoversDir = path.join(config.PUBLIC_DIR, 'covers');
        const name = path.basename(pathname);
        if (!/^[a-zA-Z0-9._-]+$/.test(name)) {
          sendJson(res, 400, { error: 'Tên tệp không hợp lệ.' });
          return;
        }
        const full = path.join(publicCoversDir, name);
        const ext = path.extname(name).toLowerCase();
        const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' }[ext];
        if (!mime || !full.startsWith(publicCoversDir + path.sep)) {
          sendJson(res, 404, { error: 'Không tìm thấy ảnh.' });
          return;
        }
        await serveStatic(res, full, mime, 'public, max-age=31536000, immutable');
        return;
      }

      if (method === 'GET' && pathname.startsWith('/uploads/covers/')) {
        const name = path.basename(pathname);
        if (!/^[a-zA-Z0-9._-]+$/.test(name)) {
          sendJson(res, 400, { error: 'Tên tệp không hợp lệ.' });
          return;
        }
        const full = path.join(coversDir, name);
        const ext = path.extname(name).toLowerCase();
        const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif' }[ext];
        if (!mime || !full.startsWith(coversDir + path.sep)) {
          sendJson(res, 404, { error: 'Không tìm thấy ảnh.' });
          return;
        }
        await serveStatic(res, full, mime, 'public, max-age=604800, immutable');
        return;
      }

      /* ---------- Healthcheck ---------- */
      if (method === 'GET' && pathname === '/api/health') {
        const dbCheck = db.prepare('SELECT 1 AS ok').get();
        sendJson(res, 200, {
          ok: !!(dbCheck && dbCheck.ok === 1),
          status: 'healthy',
          env: config.NODE_ENV,
          uptime: Math.round(process.uptime())
        });
        return;
      }

      /* ---------- Bootstrap ---------- */
      if (method === 'GET' && pathname === '/api/bootstrap') {
        const user = getCurrentUser(req);
        const lite = urlObj.searchParams.get('lite') === '1';
        sendJson(res, 200, getBootstrapPayload(user, peekVoterKey(req, user), { lite }));
        return;
      }

      /* ---------- Single book detail (on-demand blocks for fast homepage) ---------- */
      const bookGetMatch = /^\/api\/books\/([^/]+)$/.exec(pathname);
      if (bookGetMatch && method === 'GET') {
        const slug = bookGetMatch[1];
        const row = db.prepare("SELECT * FROM books WHERE slug = ? AND status = 'published'").get(slug);
        if (!row) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        sendJson(res, 200, { book: mapBookRow(row, { lite: false }) });
        return;
      }

      /* ---------- Guard disabled legacy auth/write/admin routes ---------- */
      if (!config.ENABLE_LEGACY_AUTH && (
        pathname.startsWith('/api/auth/') ||
        pathname === '/api/profile' ||
        pathname.startsWith('/api/admin/') ||
        (pathname === '/api/books' && method === 'POST') ||
        (/^\/api\/books\/[^/]+$/.test(pathname) && (method === 'PUT' || method === 'DELETE'))
      )) {
        sendJson(res, 403, { error: 'Tính năng đăng nhập mật khẩu, viết bài và quản trị hiện đang tạm khóa. Bạn vui lòng đọc sách, thả tim, bình chọn và viết lưu bút nhé.' });
        return;
      }

      /* ---------- Auth ---------- */
      if (method === 'POST' && pathname === '/api/auth/login') {
        if (!authLimiter(getClientIp(req))) {
          sendJson(res, 429, { error: 'Bạn thao tác hơi nhanh, vui lòng thử lại sau một phút.' });
          return;
        }
        const body = await readJsonBody(req, 64 * 1024);
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!row || !verifyPassword(password, row.pass_hash)) {
          sendJson(res, 401, { error: 'Email hoặc mật khẩu chưa đúng.' });
          return;
        }
        const user = { id: row.id, name: row.name, pen: row.pen, email: row.email, role: row.role, bio: row.bio };
        const token = signSession(user, config.SESSION_SECRET);
        const cookie = buildCookieHeader(token, { maxAge: Math.floor(SESSION_TTL_MS / 1000), secure: isHttpsReq(req) });
        sendJson(res, 200, getBootstrapPayload(user, 'user:' + user.id), { 'Set-Cookie': cookie });
        return;
      }

      if (method === 'POST' && pathname === '/api/auth/register') {
        if (!authLimiter(getClientIp(req))) {
          sendJson(res, 429, { error: 'Bạn thao tác hơi nhanh, vui lòng thử lại sau một phút.' });
          return;
        }
        const body = await readJsonBody(req, 64 * 1024);
        const name = String(body.name || '').trim();
        const pen = String(body.pen || name).trim();
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const bio = String(body.bio || '').trim().slice(0, 300);

        if (name.length < 2 || name.length > 60) {
          sendJson(res, 400, { error: 'Họ tên / bút danh cần từ 2 đến 60 ký tự.' });
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          sendJson(res, 400, { error: 'Email chưa đúng định dạng.' });
          return;
        }
        if (password.length < 6 || password.length > 128) {
          sendJson(res, 400, { error: 'Mật khẩu cần từ 6 đến 128 ký tự.' });
          return;
        }
        const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (exists) {
          sendJson(res, 409, { error: 'Email này đã có tài khoản. Hãy đăng nhập nhé.' });
          return;
        }
        const id = 'u-' + crypto.randomUUID().slice(0, 8);
        const hasAdmin = db.prepare("SELECT 1 FROM users WHERE role = 'admin' LIMIT 1").get();
        const role = hasAdmin ? 'author' : 'admin';
        const nowIso = new Date().toISOString();
        db.prepare(`
          INSERT INTO users (id, name, pen, email, pass_hash, role, bio, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(id, name, pen || name, email, hashPassword(password), role, bio, nowIso);

        const user = { id, name, pen: pen || name, email, role, bio };
        const token = signSession(user, config.SESSION_SECRET);
        const cookie = buildCookieHeader(token, { maxAge: Math.floor(SESSION_TTL_MS / 1000), secure: isHttpsReq(req) });
        sendJson(res, 201, getBootstrapPayload(user, 'user:' + user.id), { 'Set-Cookie': cookie });
        return;
      }

      if (method === 'POST' && pathname === '/api/auth/logout') {
        const cookie = buildCookieHeader('', { maxAge: 0, secure: isHttpsReq(req) });
        sendJson(res, 200, getBootstrapPayload(null), { 'Set-Cookie': cookie });
        return;
      }

      if (method === 'PUT' && pathname === '/api/profile') {
        const user = getCurrentUser(req);
        if (!user) { sendJson(res, 401, { error: 'Vui lòng đăng nhập.' }); return; }
        const body = await readJsonBody(req, 32 * 1024);
        const pen = String(body.pen || user.pen).trim().slice(0, 60) || user.name;
        const bio = String(body.bio ?? user.bio).trim().slice(0, 320);
        db.prepare('UPDATE users SET pen = ?, bio = ? WHERE id = ?').run(pen, bio, user.id);
        const updated = db.prepare('SELECT id, name, pen, email, role, bio FROM users WHERE id = ?').get(user.id);
        sendJson(res, 200, { user: updated });
        return;
      }

      /* ---------- Books CRUD (Author / Staff) ---------- */
      if (method === 'POST' && pathname === '/api/books') {
        const user = getCurrentUser(req);
        if (!user) { sendJson(res, 401, { error: 'Vui lòng đăng nhập để viết sách.' }); return; }
        const body = await readJsonBody(req, 2 * 1024 * 1024);
        const title = String(body.title || '').trim().slice(0, 140);
        const genre = GENRES.has(body.genre) ? body.genre : 'Thơ';
        const synopsis = String(body.synopsis || '').trim().slice(0, 1200);
        const blocks = sanitizeBlocks(body.blocks);
        const coverTemplate = COVERS.has(body.coverTemplate) ? body.coverTemplate : 'kem-nang';
        const effect = EFFECTS.has(body.effect) ? body.effect : 'sunbeams';

        if (!title) { sendJson(res, 400, { error: 'Hãy đặt tên cho cuốn sách trước nhé.' }); return; }
        if (!blocks.some(bl => bl.type !== 'pagebreak' && (bl.text || '').trim())) {
          sendJson(res, 400, { error: 'Sách cần ít nhất một đoạn nội dung.' });
          return;
        }

        const settings = getSettings();
        const isStaff = user.role === 'admin' || user.role === 'editor';
        let status = body.status === 'published' || body.status === 'pending' ? body.status : 'draft';
        if (status === 'published' && settings.requireApproval && !isStaff) {
          status = 'pending';
        }

        let base = slugify(title), slug = base, i = 2;
        while (db.prepare('SELECT 1 FROM books WHERE slug = ?').get(slug)) {
          slug = `${base}-${i++}`;
        }
        const id = 'bk-' + crypto.randomUUID().slice(0, 8);
        const coverImage = saveUploadedCover(body.coverImage, '');
        const createdAt = new Date().toISOString().slice(0, 10);
        const updatedAt = new Date().toISOString();

        db.prepare(`
          INSERT INTO books (id, slug, title, genre, synopsis, blocks_json, cover_template, cover_image, effect, hearts, status, review_note, author_id, created_at, updated_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, '', ?, ?, ?)
        `).run(id, slug, title, genre, synopsis, JSON.stringify(blocks), coverTemplate, coverImage, effect, status, user.id, createdAt, updatedAt);

        const row = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
        sendJson(res, 201, { book: mapBookRow(row) });
        return;
      }

      const bookMatch = /^\/api\/books\/([^/]+)$/.exec(pathname);
      if (bookMatch && (method === 'PUT' || method === 'DELETE')) {
        const user = getCurrentUser(req);
        if (!user) { sendJson(res, 401, { error: 'Vui lòng đăng nhập.' }); return; }
        const id = bookMatch[1];
        const existing = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
        if (!existing) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        const isStaff = user.role === 'admin' || user.role === 'editor';
        if (existing.author_id !== user.id && !isStaff) {
          sendJson(res, 403, { error: 'Bạn không có quyền chỉnh sửa tác phẩm này.' });
          return;
        }

        if (method === 'DELETE') {
          db.prepare('DELETE FROM books WHERE id = ?').run(id);
          removeLocalCover(existing.cover_image);
          sendJson(res, 200, { ok: true, id });
          return;
        }

        const body = await readJsonBody(req, 2 * 1024 * 1024);
        const title = String(body.title ?? existing.title).trim().slice(0, 140);
        const genre = GENRES.has(body.genre) ? body.genre : existing.genre;
        const synopsis = String(body.synopsis ?? existing.synopsis).trim().slice(0, 1200);
        const blocks = body.blocks !== undefined ? sanitizeBlocks(body.blocks) : JSON.parse(existing.blocks_json || '[]');
        const coverTemplate = COVERS.has(body.coverTemplate) ? body.coverTemplate : existing.cover_template;
        const effect = EFFECTS.has(body.effect) ? body.effect : existing.effect;

        if (!title) { sendJson(res, 400, { error: 'Hãy đặt tên cho cuốn sách trước nhé.' }); return; }
        if (!blocks.some(bl => bl.type !== 'pagebreak' && (bl.text || '').trim())) {
          sendJson(res, 400, { error: 'Sách cần ít nhất một đoạn nội dung.' });
          return;
        }

        const settings = getSettings();
        let status = ['draft', 'pending', 'published', 'retracted'].includes(body.status) ? body.status : existing.status;
        if (status === 'published' && settings.requireApproval && !isStaff && existing.status !== 'published') {
          status = 'pending';
        }
        const coverImage = body.coverImage !== undefined
          ? saveUploadedCover(body.coverImage, existing.cover_image)
          : existing.cover_image;
        const updatedAt = new Date().toISOString();

        db.prepare(`
          UPDATE books
          SET title = ?, genre = ?, synopsis = ?, blocks_json = ?, cover_template = ?, cover_image = ?, effect = ?, status = ?, updated_at = ?
          WHERE id = ?
        `).run(title, genre, synopsis, JSON.stringify(blocks), coverTemplate, coverImage, effect, status, updatedAt, id);

        const row = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
        sendJson(res, 200, { book: mapBookRow(row) });
        return;
      }

      /* ---------- Public Reader Actions: Heart & Guestbook ---------- */
      const heartMatch = /^\/api\/books\/([^/]+)\/heart$/.exec(pathname);
      if (heartMatch && method === 'POST') {
        if (!heartLimiter(getClientIp(req))) {
          sendJson(res, 429, { error: 'Bạn thả tim hơi nhanh, vui lòng thử lại sau một lát.' });
          return;
        }
        const slug = heartMatch[1];
        const body = await readJsonBody(req, 16 * 1024);
        const delta = body.delta === -1 ? -1 : 1;
        const existing = db.prepare("SELECT id, hearts FROM books WHERE slug = ? AND status = 'published'").get(slug);
        if (!existing) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        const nextHearts = Math.max(0, existing.hearts + delta);
        db.prepare('UPDATE books SET hearts = ? WHERE id = ?').run(nextHearts, existing.id);
        sendJson(res, 200, { hearts: nextHearts });
        return;
      }

      const voteMatch = /^\/api\/books\/([^/]+)\/vote$/.exec(pathname);
      if (voteMatch && method === 'POST') {
        if (!voteLimiter(getClientIp(req))) {
          sendJson(res, 429, { error: 'Bạn thao tác bình chọn hơi nhanh, vui lòng thử lại sau một lát.' });
          return;
        }
        const slug = voteMatch[1];
        const body = await readJsonBody(req, 16 * 1024);
        const existing = db.prepare("SELECT id, votes FROM books WHERE slug = ? AND status = 'published'").get(slug);
        if (!existing) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        const user = getCurrentUser(req);
        const voter = getVoterIdentity(req, user);
        const hasVote = db.prepare('SELECT id FROM book_votes WHERE book_id = ? AND voter_key = ?').get(existing.id, voter.voterKey);
        const action = body.action === 'up' || body.action === 'down' ? body.action : 'toggle';
        let voted = !!hasVote;
        if ((action === 'toggle' && hasVote) || (action === 'down' && hasVote)) {
          db.prepare('DELETE FROM book_votes WHERE book_id = ? AND voter_key = ?').run(existing.id, voter.voterKey);
          voted = false;
        } else if ((action === 'toggle' && !hasVote) || (action === 'up' && !hasVote)) {
          db.prepare(`
            INSERT OR IGNORE INTO book_votes (id, book_id, voter_key, voter_name, created_at)
            VALUES (?, ?, ?, ?, ?)
          `).run('vt-' + crypto.randomUUID(), existing.id, voter.voterKey, voter.voterName, new Date().toISOString());
          voted = true;
        }
        const totalVotes = db.prepare('SELECT COUNT(*) AS n FROM book_votes WHERE book_id = ?').get(existing.id).n;
        db.prepare('UPDATE books SET votes = ? WHERE id = ?').run(totalVotes, existing.id);
        const headers = voter.setCookie ? { 'Set-Cookie': voter.setCookie } : {};
        sendJson(res, 200, { votes: totalVotes, voted }, headers);
        return;
      }

      const noteMatch = /^\/api\/books\/([^/]+)\/notes$/.exec(pathname);
      if (noteMatch && method === 'POST') {
        if (!noteLimiter(getClientIp(req))) {
          sendJson(res, 429, { error: 'Bạn gửi lưu bút hơi nhanh, vui lòng đợi một lát nhé.' });
          return;
        }
        const slug = noteMatch[1];
        const body = await readJsonBody(req, 32 * 1024);
        const guestName = String(body.name || '').trim();
        const text = String(body.text || '').trim();
        if (!guestName || guestName.length > 50) {
          sendJson(res, 400, { error: 'Tên cần từ 1 đến 50 ký tự.' });
          return;
        }
        if (!text || text.length > 500) {
          sendJson(res, 400, { error: 'Lưu bút cần từ 1 đến 500 ký tự.' });
          return;
        }
        const existing = db.prepare("SELECT id FROM books WHERE slug = ? AND status = 'published'").get(slug);
        if (!existing) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        const createdDate = todayVN();
        db.prepare(`
          INSERT INTO book_notes (id, book_id, guest_name, body, created_date, created_at)
          VALUES (?, ?, ?, ?, ?, ?)
        `).run('nt-' + crypto.randomUUID(), existing.id, guestName, text, createdDate, new Date().toISOString());
        sendJson(res, 201, { note: { name: guestName, text, date: createdDate } });
        return;
      }

      /* ---------- Staff / Admin Routes ---------- */
      const adminBookMatch = /^\/api\/admin\/books\/([^/]+)$/.exec(pathname);
      if (adminBookMatch && method === 'PATCH') {
        const user = getCurrentUser(req);
        if (!user || (user.role !== 'admin' && user.role !== 'editor')) {
          sendJson(res, 403, { error: 'Chỉ Ban biên tập mới có quyền thực hiện.' });
          return;
        }
        const id = adminBookMatch[1];
        const existing = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
        if (!existing) { sendJson(res, 404, { error: 'Không tìm thấy tác phẩm.' }); return; }
        const body = await readJsonBody(req, 32 * 1024);
        const status = ['published', 'retracted', 'pending', 'draft'].includes(body.status) ? body.status : existing.status;
        const reviewNote = body.reviewNote !== undefined ? String(body.reviewNote).trim().slice(0, 500) : existing.review_note;
        db.prepare('UPDATE books SET status = ?, review_note = ?, updated_at = ? WHERE id = ?')
          .run(status, reviewNote, new Date().toISOString(), id);
        const row = db.prepare('SELECT * FROM books WHERE id = ?').get(id);
        sendJson(res, 200, { book: mapBookRow(row) });
        return;
      }

      if (method === 'PUT' && pathname === '/api/admin/settings') {
        const user = getCurrentUser(req);
        if (!user || (user.role !== 'admin' && user.role !== 'editor')) {
          sendJson(res, 403, { error: 'Chỉ Ban biên tập mới thay đổi được cài đặt.' });
          return;
        }
        const body = await readJsonBody(req, 16 * 1024);
        const upsert = db.prepare('INSERT OR REPLACE INTO app_settings (key, value_json) VALUES (?, ?)');
        if (typeof body.requireApproval === 'boolean') {
          upsert.run('requireApproval', JSON.stringify(body.requireApproval));
        }
        if (typeof body.featuredSlug === 'string' && body.featuredSlug.trim()) {
          upsert.run('featuredSlug', JSON.stringify(body.featuredSlug.trim()));
        }
        sendJson(res, 200, { settings: getSettings() });
        return;
      }

      const roleMatch = /^\/api\/admin\/users\/([^/]+)\/role$/.exec(pathname);
      if (roleMatch && method === 'PATCH') {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') {
          sendJson(res, 403, { error: 'Chỉ quản trị viên mới đổi được vai trò thành viên.' });
          return;
        }
        const targetId = roleMatch[1];
        const body = await readJsonBody(req, 16 * 1024);
        if (!ROLES.has(body.role)) {
          sendJson(res, 400, { error: 'Vai trò không hợp lệ.' });
          return;
        }
        const target = db.prepare('SELECT id, role FROM users WHERE id = ?').get(targetId);
        if (!target) { sendJson(res, 404, { error: 'Không tìm thấy thành viên.' }); return; }
        if (target.role === 'admin' && body.role !== 'admin') {
          const admins = db.prepare("SELECT COUNT(*) AS n FROM users WHERE role = 'admin'").get().n;
          if (admins <= 1) {
            sendJson(res, 400, { error: 'Hệ thống cần giữ lại ít nhất một quản trị viên.' });
            return;
          }
        }
        db.prepare('UPDATE users SET role = ? WHERE id = ?').run(body.role, targetId);
        sendJson(res, 200, { ok: true, id: targetId, role: body.role });
        return;
      }

      if (method === 'POST' && pathname === '/api/admin/reset-demo') {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') {
          sendJson(res, 403, { error: 'Chỉ quản trị viên mới có quyền khôi phục dữ liệu mẫu.' });
          return;
        }
        resetDatabaseToSeed(db);
        const freshAdmin = db.prepare('SELECT id, name, pen, email, role, bio FROM users WHERE id = ?').get('u-admin');
        const token = signSession(freshAdmin, config.SESSION_SECRET);
        const cookie = buildCookieHeader(token, { maxAge: Math.floor(SESSION_TTL_MS / 1000), secure: isHttpsReq(req) });
        sendJson(res, 200, getBootstrapPayload(freshAdmin), { 'Set-Cookie': cookie });
        return;
      }

      sendJson(res, 404, { error: 'Đường dẫn API không tồn tại.' });
    } catch (err) {
      const status = err.status || 500;
      if (status >= 500) console.error('[ERROR]', req.method, req.url, err);
      sendJson(res, status, { error: status >= 500 ? 'Lỗi máy chủ nội bộ.' : err.message });
    } finally {
      if (config.NODE_ENV !== 'test') {
        const ms = Date.now() - start;
        if (req.url && req.url.startsWith('/api/')) {
          console.log(`${req.method} ${req.url} -> ${res.statusCode} (${ms}ms)`);
        }
      }
    }
  };
}

function createApp({ db, config }) {
  return http.createServer(createRequestHandler({ db, config }));
}

module.exports = { createApp, createRequestHandler };
