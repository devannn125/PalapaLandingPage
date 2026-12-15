# Palapa Digital – Landing Page

```
PalapaLandingPage/
├── frontend/   React + TypeScript + Vite (landing page)
└── backend/    Laravel 12 API (menyimpan data form Contact)
```

## Backend (Laravel)

Butuh PHP 8.2+ dan Composer.

```bash
cd backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve          # http://localhost:8000
```

Secara default database memakai SQLite (`backend/database/database.sqlite`), tanpa setup tambahan.
Untuk MySQL (misalnya XAMPP), ubah di `backend/.env`:

```
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=palapa
DB_USERNAME=root
DB_PASSWORD=
```

Buat database `palapa` lalu jalankan `php artisan migrate`.

### Pengaturan `.env`

| Variabel | Fungsi |
| --- | --- |
| `FRONTEND_URL` | URL frontend yang diizinkan memanggil API (CORS). Bisa lebih dari satu, pisahkan dengan koma. |
| `CONTACT_NOTIFY_EMAIL` | Opsional. Jika diisi, setiap brief baru juga dikirim ke email ini (atur `MAIL_*` untuk SMTP). |

### Notifikasi email (Gmail)

Setiap brief yang masuk dari form langsung dikirim ke `CONTACT_NOTIFY_EMAIL`. Email dikirim
setelah klien menerima balasan "Thank you", jadi form tidak menunggu Gmail. Jika email gagal
terkirim, brief tetap tersimpan di database dan error-nya dicatat di `storage/logs/laravel.log`.
Tombol "Balas" di email mengarah langsung ke email klien.

1. Aktifkan **Verifikasi 2 Langkah** di akun Gmail pengirim.
2. Buat **App Password** di <https://myaccount.google.com/apppasswords> (16 karakter).
   Sandi Gmail biasa akan ditolak.
3. Isi `backend/.env` (sandi ditulis tanpa spasi):

   ```
   CONTACT_NOTIFY_EMAIL=alamat-penerima@gmail.com
   MAIL_MAILER=smtp
   MAIL_HOST=smtp.gmail.com
   MAIL_PORT=587
   MAIL_USERNAME=akun-pengirim@gmail.com
   MAIL_PASSWORD=abcdefghijklmnop
   MAIL_FROM_ADDRESS="akun-pengirim@gmail.com"
   MAIL_FROM_NAME="Palapa Digital Website"
   ```

4. Tes pengirimannya:

   ```bash
   php artisan config:clear
   php artisan contact:test-mail
   ```

   Email pertama kadang masuk folder **Spam**. Tandai "Bukan spam" supaya email berikutnya
   masuk ke Inbox. Error `535 Username and Password not accepted` berarti App Password salah
   atau Verifikasi 2 Langkah belum aktif.

Untuk mencoba tanpa benar-benar mengirim email, set `MAIL_MAILER=log`: email akan ditulis
ke `storage/logs/laravel.log`.

### API

`POST /api/contact` (JSON)

| Field | Aturan |
| --- | --- |
| `name` | wajib, 2–120 karakter |
| `email` | wajib, email valid |
| `org` | opsional |
| `phone` | opsional, angka/spasi/`+-()`, minimal 8 karakter |
| `service` | wajib |
| `budget` | wajib |
| `message` | wajib, minimal 15 karakter |
| `consent` | wajib `true` |
| `website` | honeypot anti-spam, harus kosong |

Respons: `201` berhasil, `422` validasi gagal (`errors` per field), `429` terlalu banyak kiriman
(maks. 5/menit dan 20/hari per IP).

Data tersimpan di tabel `contact_messages`. Untuk melihat pesan terbaru:

```bash
php artisan contact:list              # 20 terbaru
php artisan contact:list --limit=50 --status=new
```

Tes: `php artisan test`

## Frontend (React)

```bash
cd frontend
npm install
cp .env.example .env       # VITE_API_URL=http://localhost:8000
npm run dev                # http://localhost:5173
```

Untuk production, isi `VITE_API_URL` dengan URL backend sebelum `npm run build`, dan tambahkan
domain frontend ke `FRONTEND_URL` di backend.
