'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const ROOT_DIR = path.resolve(__dirname, '..');

/* Load .env if present (zero external dependencies) */
(function loadDotEnv() {
  const envPath = path.join(ROOT_DIR, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eq = line.indexOf('=');
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
})();

const IS_VERCEL = Boolean(process.env.VERCEL);
const NODE_ENV = process.env.NODE_ENV || (IS_VERCEL ? 'production' : 'development');
const PORT = Math.max(1, Number.parseInt(process.env.PORT || '3000', 10) || 3000);
const HOST = process.env.HOST || '0.0.0.0';
const TRUST_PROXY = process.env.TRUST_PROXY !== undefined ? process.env.TRUST_PROXY === 'true' : IS_VERCEL;
const COOKIE_SECURE = process.env.COOKIE_SECURE === 'true';
const SEED_ON_EMPTY = process.env.SEED_ON_EMPTY !== 'false';
/* Legacy password/CRUD/admin routes are disabled by default outside test unless explicitly enabled */
const ENABLE_LEGACY_AUTH = process.env.ENABLE_LEGACY_AUTH !== undefined
  ? process.env.ENABLE_LEGACY_AUTH === 'true'
  : NODE_ENV === 'test';

const DEFAULT_DB_PATH = IS_VERCEL ? path.join(os.tmpdir(), 'gacsachnho.db') : './data/gacsachnho.db';
const DEFAULT_UPLOAD_DIR = IS_VERCEL ? path.join(os.tmpdir(), 'gacsachnho-uploads') : './data/uploads';

const DB_PATH = path.resolve(ROOT_DIR, process.env.DB_PATH || DEFAULT_DB_PATH);
const UPLOAD_DIR = path.resolve(ROOT_DIR, process.env.UPLOAD_DIR || DEFAULT_UPLOAD_DIR);
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');

function resolveSessionSecret() {
  const envSecret = process.env.SESSION_SECRET || '';
  if (envSecret && envSecret !== 'doi-chuoi-bi-mat-nay-khi-deploy-production' && envSecret.length >= 32) {
    return envSecret;
  }
  if (NODE_ENV !== 'test' && !IS_VERCEL) {
    try {
      const secretFile = path.join(path.dirname(DB_PATH), '.session-secret');
      if (fs.existsSync(secretFile)) {
        const saved = fs.readFileSync(secretFile, 'utf8').trim();
        if (saved.length >= 32) return saved;
      }
      fs.mkdirSync(path.dirname(secretFile), { recursive: true });
      const generated = crypto.randomBytes(32).toString('hex');
      fs.writeFileSync(secretFile, generated, { mode: 0o600 });
      return generated;
    } catch {}
  }
  /* Random ephemeral key (never a hardcoded deterministic secret) */
  return crypto.randomBytes(32).toString('hex');
}

const SESSION_SECRET = resolveSessionSecret();

module.exports = {
  ROOT_DIR,
  PUBLIC_DIR,
  IS_VERCEL,
  NODE_ENV,
  PORT,
  HOST,
  TRUST_PROXY,
  COOKIE_SECURE,
  SEED_ON_EMPTY,
  ENABLE_LEGACY_AUTH,
  SESSION_SECRET,
  DB_PATH,
  UPLOAD_DIR
};
