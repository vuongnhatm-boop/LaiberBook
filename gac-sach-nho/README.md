# Gác Sách Nhỏ — Không gian văn học học đường

Ứng dụng web viết, dàn trang, xuất bản và đọc sách 3D dành cho học sinh, kèm **Backend Node.js + SQLite** chuẩn sản xuất, không phụ thuộc thư viện ngoài (`node:http`, `node:sqlite`, `node:crypto`).

## Cấu trúc dự án

```text
gac-sach-nho/
├── package.json
├── .env.example          # Mẫu biến môi trường
├── Dockerfile            # Image sản xuất Node 24 Alpine
├── docker-compose.yml    # Chạy nhanh với persistent volume
├── render.yaml           # Blueprint deploy 1 chạm lên Render
├── public/
│   └── index.html        # Giao diện đọc sách 3D, Góc viết & Ban biên tập
├── src/
│   ├── config.js         # Cấu hình env & đường dẫn lưu trữ
│   ├── auth.js           # Băm mật khẩu scrypt + cookie phiên HMAC-SHA256
│   ├── db.js             # Khởi tạo SQLite WAL, schema & seed dữ liệu mẫu
│   ├── seed.js           # 6 tác phẩm mẫu, 7 tài khoản & lưu bút mẫu
│   ├── app.js            # REST API, static server, rate limit & security headers
│   └── server.js         # Khởi chạy HTTP server & graceful shutdown
└── tests/
    └── api.test.js       # Integration tests dùng node:test
```

## Yêu cầu

- **Node.js >= 22.5.0** (đã kiểm thử trên Node 24.18.0). Không cần `npm install`.

## Chạy ở máy cá nhân (Local)

```bash
cp .env.example .env
npm start
```

Mở trình duyệt tại `http://localhost:3000`.

Chế độ tự động reload khi sửa code:

```bash
npm run dev
```

Chạy kiểm thử tích hợp API:

```bash
npm test
```

## Tài khoản mẫu (nạp sẵn khi DB trống)

- **Ban biên tập (Admin)**: `bientap@gacsachnho.vn` / `gacsach`
- **Tác giả mẫu**: `quocbao@hocsinh.vn` / `gacsach`

> Đổi mật khẩu hoặc xóa/tạo tài khoản mới khi đưa vào sử dụng thật cho nhà trường.

## API chính

- `GET /api/health` — Kiểm tra tình trạng máy chủ & kết nối SQLite.
- `GET /api/bootstrap` — Nạp dữ liệu khởi tạo theo quyền phiên hiện tại.
- `POST /api/auth/login`, `POST /api/auth/register`, `POST /api/auth/logout` — Xác thực phiên (`HttpOnly` cookie).
- `PUT /api/profile` — Cập nhật bút danh và giới thiệu tác giả.
- `POST /api/books`, `PUT /api/books/:id`, `DELETE /api/books/:id` — Soạn, lưu nháp, xuất bản, thu hồi, xóa sách & tải ảnh bìa.
- `POST /api/books/:slug/heart`, `POST /api/books/:slug/notes` — Thả tim và gửi lưu bút bạn đọc.
- `PATCH /api/admin/books/:id`, `PUT /api/admin/settings`, `PATCH /api/admin/users/:id/role`, `POST /api/admin/reset-demo` — Chức năng Ban biên tập / Quản trị viên.

## Hướng dẫn Deploy

### 1. Docker / Docker Compose (VPS)

```bash
cp .env.example .env
# Mở .env và đặt SESSION_SECRET thật dài & ngẫu nhiên
docker compose up -d --build
```

Dữ liệu SQLite và ảnh bìa được lưu bền vững trong volume `gsn_data` (`/app/data`).

### 2. Chạy trực tiếp trên VPS (PM2 / systemd + Nginx HTTPS)

1. Copy mã nguồn lên server, tạo `.env`:
   ```env
   NODE_ENV=production
   PORT=3000
   SESSION_SECRET=<chuỗi-hex-64-ký-tự>
   TRUST_PROXY=true
   COOKIE_SECURE=true
   ```
2. Chạy tiến trình với `node src/server.js` (hoặc `pm2 start src/server.js --name gac-sach-nho`).
3. Cấu hình Nginx reverse proxy về `http://127.0.0.1:3000` kèm SSL (Let's Encrypt) và `client_max_body_size 3m;`.

### 3. Render.com

Đẩy repo lên GitHub và chọn **New → Blueprint** trên Render — file `render.yaml` đã cấu hình sẵn disk bền vững `/var/data` cho SQLite và ảnh bìa.
