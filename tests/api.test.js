'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { initDatabase } = require('../src/db');
const { createApp } = require('../src/app');

function startTestServer({ enableLegacyAuth = true } = {}) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gsn-test-'));
  const dbPath = path.join(tmpDir, 'test.db');
  const uploadDir = path.join(tmpDir, 'uploads');
  const config = {
    PUBLIC_DIR: path.resolve(__dirname, '..', 'public'),
    NODE_ENV: 'test',
    PORT: 0,
    HOST: '127.0.0.1',
    TRUST_PROXY: false,
    COOKIE_SECURE: false,
    SEED_ON_EMPTY: true,
    ENABLE_LEGACY_AUTH: enableLegacyAuth,
    SESSION_SECRET: 'test-secret-0123456789abcdef0123456789abcdef',
    DB_PATH: dbPath,
    UPLOAD_DIR: uploadDir
  };
  const db = initDatabase(dbPath, { seedOnEmpty: true, enableLegacyAuth });
  const server = createApp({ db, config });
  return new Promise(resolve => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({
        baseUrl: `http://127.0.0.1:${addr.port}`,
        close: () => new Promise(done => {
          server.close(() => {
            try { db.close(); } catch {}
            fs.rmSync(tmpDir, { recursive: true, force: true });
            done();
          });
        })
      });
    });
  });
}

async function req(baseUrl, pathname, { method = 'GET', body, cookie } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (cookie) headers['Cookie'] = cookie;
  const res = await fetch(`${baseUrl}${pathname}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  const setCookie = res.headers.get('set-cookie');
  const nextCookie = setCookie ? setCookie.split(';')[0] : cookie;
  const json = await res.json().catch(() => null);
  return { status: res.status, json, cookie: nextCookie };
}

test('Full literary workflow: health, public shelf, auth, studio CRUD, admin moderation, hearts & notes', async () => {
  const srv = await startTestServer();
  try {
    /* 1. Healthcheck & public bootstrap */
    const health = await req(srv.baseUrl, '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.ok, true);

    const boot = await req(srv.baseUrl, '/api/bootstrap');
    assert.equal(boot.status, 200);
    assert.equal(boot.json.user, null);
    assert.equal(boot.json.books.length, 63);
    assert.ok(boot.json.books.some(b => b.slug === 'tho-giang-chau-tuyet'));
    assert.ok(boot.json.books.some(b => b.slug === 'tap-tho-kiep-nguoi'));
    assert.ok(boot.json.users.some(u => u.name === 'Vương Nhật Minh'));
    assert.equal(boot.json.users.every(u => !u.email), true); // Không lộ email công khai

    /* 2. Guest heart & guestbook note */
    const heartRes = await req(srv.baseUrl, '/api/books/tap-tho-kiep-nguoi/heart', {
      method: 'POST',
      body: { delta: 1 }
    });
    assert.equal(heartRes.status, 200);
    assert.equal(heartRes.json.hearts, 169);

    const noteRes = await req(srv.baseUrl, '/api/books/tap-tho-kiep-nguoi/notes', {
      method: 'POST',
      body: { name: 'Minh Khôi — 11A1', text: 'Bài viết rất hay!' }
    });
    assert.equal(noteRes.status, 201);
    assert.equal(noteRes.json.note.name, 'Minh Khôi — 11A1');

    /* 2b. Guest voting & Tiểu thuyết genre */
    const voteUp = await req(srv.baseUrl, '/api/books/tap-tho-kiep-nguoi/vote', {
      method: 'POST',
      body: { action: 'up' }
    });
    assert.equal(voteUp.status, 200);
    assert.equal(voteUp.json.voted, true);
    assert.equal(voteUp.json.votes, 1);
    const voterCookie = voteUp.cookie;
    assert.ok(voterCookie && voterCookie.startsWith('gsn_voter='));

    const bootAfterVote = await req(srv.baseUrl, '/api/bootstrap', { cookie: voterCookie });
    assert.ok(bootAfterVote.json.votedSlugs.includes('tap-tho-kiep-nguoi'));

    const voteDown = await req(srv.baseUrl, '/api/books/tap-tho-kiep-nguoi/vote', {
      method: 'POST',
      cookie: voterCookie,
      body: { action: 'down' }
    });
    assert.equal(voteDown.status, 200);
    assert.equal(voteDown.json.voted, false);
    assert.equal(voteDown.json.votes, 0);

    /* 3. Register new author & update profile */
    const reg = await req(srv.baseUrl, '/api/auth/register', {
      method: 'POST',
      body: { name: 'Hoàng Lan', email: 'hoanglan@hocsinh.vn', password: 'password123' }
    });
    assert.equal(reg.status, 201);
    assert.equal(reg.json.user.role, 'author');
    const authorCookie = reg.cookie;

    const prof = await req(srv.baseUrl, '/api/profile', {
      method: 'PUT',
      cookie: authorCookie,
      body: { pen: 'Lan Chi', bio: 'Yêu thơ và nắng thu.' }
    });
    assert.equal(prof.status, 200);
    assert.equal(prof.json.user.pen, 'Lan Chi');

    /* 4. Author creates a book with cover image upload */
    const tinyPng = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';
    const created = await req(srv.baseUrl, '/api/books', {
      method: 'POST',
      cookie: authorCookie,
      body: {
        title: 'Gió Thu Sân Trường',
        genre: 'Thơ',
        synopsis: 'Những vần thơ đầu mùa thu.',
        blocks: [{ type: 'poem', text: 'Lá vàng rơi nhẹ sân trường' }],
        coverTemplate: 'kem-nang',
        coverImage: tinyPng,
        effect: 'birds',
        status: 'published'
      }
    });
    assert.equal(created.status, 201);
    assert.ok(created.json.book.coverImage.startsWith('/uploads/covers/'));
    const bookId = created.json.book.id;

    const coverFetch = await fetch(`${srv.baseUrl}${created.json.book.coverImage}`);
    assert.equal(coverFetch.status, 200);

    /* 5. Non-staff cannot access admin endpoints */
    const forbid = await req(srv.baseUrl, '/api/admin/settings', {
      method: 'PUT',
      cookie: authorCookie,
      body: { requireApproval: true }
    });
    assert.equal(forbid.status, 403);

    /* 6. Admin logs in, enables approval mode, retracts book with note, then approves */
    const adminLogin = await req(srv.baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { email: 'bientap@gacsachnho.vn', password: 'gacsach' }
    });
    assert.equal(adminLogin.status, 200);
    assert.equal(adminLogin.json.user.role, 'admin');
    const adminCookie = adminLogin.cookie;

    const retract = await req(srv.baseUrl, `/api/admin/books/${bookId}`, {
      method: 'PATCH',
      cookie: adminCookie,
      body: { status: 'retracted', reviewNote: 'Thêm khổ thơ thứ hai nhé.' }
    });
    assert.equal(retract.status, 200);
    assert.equal(retract.json.book.status, 'retracted');
    assert.equal(retract.json.book.reviewNote, 'Thêm khổ thơ thứ hai nhé.');

    const approve = await req(srv.baseUrl, `/api/admin/books/${bookId}`, {
      method: 'PATCH',
      cookie: adminCookie,
      body: { status: 'published', reviewNote: '' }
    });
    assert.equal(approve.status, 200);
    assert.equal(approve.json.book.status, 'published');

    /* 7. Author deletes own book */
    const del = await req(srv.baseUrl, `/api/books/${bookId}`, {
      method: 'DELETE',
      cookie: authorCookie
    });
    assert.equal(del.status, 200);
  } finally {
    await srv.close();
  }
});

test('Vercel serverless handler (api/index.js) serves /, /api/health, and /api/bootstrap with tmp storage', async () => {
  const http = require('node:http');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'gsn-vercel-'));
  const prevEnv = {
    VERCEL: process.env.VERCEL,
    DB_PATH: process.env.DB_PATH,
    UPLOAD_DIR: process.env.UPLOAD_DIR,
    NODE_ENV: process.env.NODE_ENV
  };
  process.env.VERCEL = '1';
  process.env.NODE_ENV = 'test';
  process.env.DB_PATH = path.join(tmpDir, 'vercel.db');
  process.env.UPLOAD_DIR = path.join(tmpDir, 'uploads');
  delete globalThis.__gacSachHandler;
  delete globalThis.__gacSachDb;

  const vercelHandler = require('../api/index');
  const server = http.createServer(vercelHandler);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    const home = await fetch(`${baseUrl}/`);
    assert.equal(home.status, 200);
    const html = await home.text();
    assert.match(html, /Gác Sách Nhỏ/);

    const health = await req(baseUrl, '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.ok, true);

    const boot = await req(baseUrl, '/api/bootstrap');
    assert.equal(boot.status, 200);
    assert.equal(boot.json.books.length, 63);
  } finally {
    await new Promise(done => server.close(done));
    try { if (globalThis.__gacSachDb) globalThis.__gacSachDb.close(); } catch {}
    delete globalThis.__gacSachHandler;
    delete globalThis.__gacSachDb;
    for (const [k, v] of Object.entries(prevEnv)) {
      if (v === undefined) delete process.env[k];
      else process.env[k] = v;
    }
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Tiểu thuyết genre and cross-instance session rehydration work seamlessly', async () => {
  const srvA = await startTestServer();
  const srvB = await startTestServer();
  try {
    const reg = await req(srvA.baseUrl, '/api/auth/register', {
      method: 'POST',
      body: { name: 'Minh Thư', email: 'minhthu@hocsinh.vn', password: 'password123' }
    });
    assert.equal(reg.status, 201);
    const cookie = reg.cookie;

    /* Send cookie from Instance A directly to Instance B (fresh DB) */
    const bootB = await req(srvB.baseUrl, '/api/bootstrap', { cookie });
    assert.equal(bootB.status, 200);
    assert.equal(bootB.json.user.email, 'minhthu@hocsinh.vn');

    /* Create a Tiểu thuyết work on Instance B using rehydrated session */
    const created = await req(srvB.baseUrl, '/api/books', {
      method: 'POST',
      cookie,
      body: {
        title: 'Mùa Hạ Không Tên',
        genre: 'Tiểu thuyết',
        synopsis: 'Chương mở đầu tiểu thuyết học đường.',
        blocks: [{ type: 'heading', text: 'Chương 1' }, { type: 'para', text: 'Sân trường vắng lặng sau cơn mưa.' }],
        status: 'published'
      }
    });
    assert.equal(created.status, 201);
    assert.equal(created.json.book.genre, 'Tiểu thuyết');
  } finally {
    await srvA.close();
    await srvB.close();
  }
});

test('Production read-only mode disables legacy auth/admin/CRUD and serves lite bootstrap + on-demand book detail', async () => {
  const srv = await startTestServer({ enableLegacyAuth: false });
  try {
    const bootLite = await req(srv.baseUrl, '/api/bootstrap?lite=1');
    assert.equal(bootLite.status, 200);
    assert.equal(bootLite.json.books.length, 63);
    assert.equal(bootLite.json.user, null);
    const first = bootLite.json.books[0];
    assert.equal(first.blocksLoaded, false);
    assert.deepEqual(first.blocks, []);
    assert.ok(first.wordCount > 0 && first.mins >= 1);

    const detail = await req(srv.baseUrl, `/api/books/${encodeURIComponent(first.slug)}`);
    assert.equal(detail.status, 200);
    assert.equal(detail.json.book.blocksLoaded, true);
    assert.ok(Array.isArray(detail.json.book.blocks) && detail.json.book.blocks.length > 0);

    const login = await req(srv.baseUrl, '/api/auth/login', {
      method: 'POST',
      body: { email: 'bientap@gacsachnho.vn', password: 'gacsach' }
    });
    assert.equal(login.status, 403);

    const reg = await req(srv.baseUrl, '/api/auth/register', {
      method: 'POST',
      body: { name: 'Blocked User', email: 'blocked@example.com', password: 'password123' }
    });
    assert.equal(reg.status, 403);

    const createBook = await req(srv.baseUrl, '/api/books', {
      method: 'POST',
      body: { title: 'Should Fail', genre: 'Thơ', blocks: [{ type: 'para', text: 'x' }] }
    });
    assert.equal(createBook.status, 403);

    const adminSettings = await req(srv.baseUrl, '/api/admin/settings', {
      method: 'PUT',
      body: { requireApproval: true }
    });
    assert.equal(adminSettings.status, 403);

    const badPath = await fetch(`${srv.baseUrl}/%E0%A4%A`);
    assert.equal(badPath.status, 400);
  } finally {
    await srv.close();
  }
});
