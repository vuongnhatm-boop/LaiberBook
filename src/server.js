'use strict';

const config = require('./config');
const { initDatabase } = require('./db');
const { createApp } = require('./app');

const db = initDatabase(config.DB_PATH, {
  seedOnEmpty: config.SEED_ON_EMPTY,
  enableLegacyAuth: config.ENABLE_LEGACY_AUTH
});
const server = createApp({ db, config });

server.listen(config.PORT, config.HOST, () => {
  console.log(`Gác Sách Nhỏ đang chạy tại http://${config.HOST === '0.0.0.0' ? 'localhost' : config.HOST}:${config.PORT}`);
  console.log(`SQLite DB: ${config.DB_PATH}`);
});

function shutdown(signal) {
  console.log(`\nNhận tín hiệu ${signal}, đang đóng máy chủ gọn gàng...`);
  server.close(() => {
    try { db.close(); } catch {}
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 8000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
