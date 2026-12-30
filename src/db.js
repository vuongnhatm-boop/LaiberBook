'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');
const { hashPassword } = require('./auth');
const { SEED_USERS, SEED_BOOKS, SEED_NOTES } = require('./seed');

function initDatabase(dbPath, { seedOnEmpty = true, enableLegacyAuth = process.env.NODE_ENV === 'test' } = {}) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);

  try {
    db.exec('PRAGMA journal_mode = WAL;');
  } catch {}
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;

    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      pen TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      pass_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'author' CHECK (role IN ('author', 'editor', 'admin')),
      bio TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS books (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      genre TEXT NOT NULL,
      synopsis TEXT NOT NULL DEFAULT '',
      blocks_json TEXT NOT NULL DEFAULT '[]',
      cover_template TEXT NOT NULL DEFAULT 'kem-nang',
      cover_image TEXT NOT NULL DEFAULT '',
      effect TEXT NOT NULL DEFAULT 'sunbeams',
      hearts INTEGER NOT NULL DEFAULT 0,
      votes INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending', 'published', 'retracted')),
      review_note TEXT NOT NULL DEFAULT '',
      author_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_books_status ON books(status);
    CREATE INDEX IF NOT EXISTS idx_books_author ON books(author_id);

    CREATE TABLE IF NOT EXISTS book_votes (
      id TEXT PRIMARY KEY,
      book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      voter_key TEXT NOT NULL,
      voter_name TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      UNIQUE(book_id, voter_key)
    );

    CREATE INDEX IF NOT EXISTS idx_votes_book ON book_votes(book_id);

    CREATE TABLE IF NOT EXISTS book_notes (
      id TEXT PRIMARY KEY,
      book_id TEXT NOT NULL REFERENCES books(id) ON DELETE CASCADE,
      guest_name TEXT NOT NULL,
      body TEXT NOT NULL,
      created_date TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_notes_book ON book_notes(book_id);

    CREATE TABLE IF NOT EXISTS app_settings (
      key TEXT PRIMARY KEY,
      value_json TEXT NOT NULL
    );
  `);

  const bookCols = db.prepare('PRAGMA table_info(books)').all();
  if (!bookCols.some(c => c.name === 'votes')) {
    db.exec('ALTER TABLE books ADD COLUMN votes INTEGER NOT NULL DEFAULT 0;');
  }

  const count = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
  if (seedOnEmpty && count === 0) {
    seedDatabase(db, { enableLegacyAuth });
  }
  ensureDefaultSettings(db);
  return db;
}

function ensureDefaultSettings(db) {
  const ins = db.prepare('INSERT OR IGNORE INTO app_settings (key, value_json) VALUES (?, ?)');
  ins.run('requireApproval', JSON.stringify(false));
  ins.run('featuredSlug', JSON.stringify('tap-tho-kiep-nguoi'));
}

function seedDatabase(db, { enableLegacyAuth = process.env.NODE_ENV === 'test' } = {}) {
  const nowIso = new Date().toISOString();
  const insUser = db.prepare(`
    INSERT INTO users (id, name, pen, email, pass_hash, role, bio, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insBook = db.prepare(`
    INSERT INTO books (id, slug, title, genre, synopsis, blocks_json, cover_template, cover_image, effect, hearts, votes, status, review_note, author_id, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insNote = db.prepare(`
    INSERT INTO book_notes (id, book_id, guest_name, body, created_date, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN');
  try {
    for (const u of SEED_USERS) {
      /* Skip slow scryptSync × 43 on cold start when legacy password auth is disabled */
      const passHash = enableLegacyAuth ? hashPassword(u.pass) : '!locked!';
      insUser.run(u.id, u.name, u.pen, u.email.toLowerCase(), passHash, u.role, u.bio || '', nowIso);
    }
    const slugToId = {};
    for (const b of SEED_BOOKS) {
      slugToId[b.slug] = b.id;
      insBook.run(
        b.id, b.slug, b.title, b.genre, b.synopsis || '',
        JSON.stringify(b.blocks || []), b.coverTemplate || 'kem-nang',
        b.coverImage || '', b.effect || 'sunbeams', Number(b.hearts) || 0, Number(b.votes) || 0,
        b.status || 'published', b.reviewNote || '', b.authorId,
        b.createdAt, nowIso
      );
    }
    for (const [slug, notes] of Object.entries(SEED_NOTES)) {
      const bookId = slugToId[slug];
      if (!bookId) continue;
      for (const n of notes) {
        insNote.run('nt-' + crypto.randomUUID(), bookId, n.name, n.text, n.date, nowIso);
      }
    }
    db.prepare('INSERT OR REPLACE INTO app_settings (key, value_json) VALUES (?, ?)').run('requireApproval', JSON.stringify(false));
    db.prepare('INSERT OR REPLACE INTO app_settings (key, value_json) VALUES (?, ?)').run('featuredSlug', JSON.stringify('tap-tho-kiep-nguoi'));
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function resetDatabaseToSeed(db) {
  db.exec('BEGIN');
  try {
    db.exec('DELETE FROM book_votes; DELETE FROM book_notes; DELETE FROM books; DELETE FROM users; DELETE FROM app_settings;');
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
  seedDatabase(db);
}

module.exports = {
  initDatabase,
  seedDatabase,
  resetDatabaseToSeed
};
