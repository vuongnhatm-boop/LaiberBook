'use strict';

const config = require('../src/config');
const { initDatabase } = require('../src/db');
const { createRequestHandler } = require('../src/app');

function getHandler() {
  if (!globalThis.__gacSachHandler) {
    const db = initDatabase(config.DB_PATH, {
      seedOnEmpty: config.SEED_ON_EMPTY,
      enableLegacyAuth: config.ENABLE_LEGACY_AUTH
    });
    globalThis.__gacSachDb = db;
    globalThis.__gacSachHandler = createRequestHandler({ db, config });
  }
  return globalThis.__gacSachHandler;
}

module.exports = async function vercelHandler(req, res) {
  const handler = getHandler();
  return handler(req, res);
};
