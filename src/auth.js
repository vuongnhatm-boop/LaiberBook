'use strict';

const crypto = require('node:crypto');

const COOKIE_NAME = 'gsn_session';
const VOTER_COOKIE_NAME = 'gsn_voter';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 ngày

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
  if (!stored || typeof stored !== 'string' || !stored.includes(':')) return false;
  const [salt, hex] = stored.split(':');
  if (!salt || !hex) return false;
  try {
    const a = crypto.scryptSync(String(password), salt, 64);
    const b = Buffer.from(hex, 'hex');
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

function signSession(userOrId, secret) {
  const uid = typeof userOrId === 'string' ? userOrId : userOrId && userOrId.id;
  const body = {
    uid,
    exp: Date.now() + SESSION_TTL_MS
  };
  if (userOrId && typeof userOrId === 'object') {
    body.u = {
      id: userOrId.id,
      name: String(userOrId.name || '').slice(0, 60),
      pen: String(userOrId.pen || userOrId.name || '').slice(0, 60),
      email: String(userOrId.email || '').toLowerCase().slice(0, 120),
      role: userOrId.role === 'admin' || userOrId.role === 'editor' ? userOrId.role : 'author',
      bio: String(userOrId.bio || '').slice(0, 320)
    };
  }
  const payload = Buffer.from(JSON.stringify(body)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySession(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  try {
    const expected = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data || !data.uid || typeof data.exp !== 'number' || data.exp < Date.now()) return null;
    return { uid: data.uid, user: data.u || null };
  } catch {
    return null;
  }
}

function parseCookies(header) {
  const out = {};
  if (!header || typeof header !== 'string') return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function buildNamedCookieHeader(name, value, { maxAge, secure }) {
  const parts = [
    `${name}=${encodeURIComponent(value)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${maxAge}`
  ];
  if (secure) parts.push('Secure');
  return parts.join('; ');
}

function buildCookieHeader(value, opts) {
  return buildNamedCookieHeader(COOKIE_NAME, value, opts);
}

module.exports = {
  COOKIE_NAME,
  VOTER_COOKIE_NAME,
  SESSION_TTL_MS,
  hashPassword,
  verifyPassword,
  signSession,
  verifySession,
  parseCookies,
  buildCookieHeader,
  buildNamedCookieHeader
};
