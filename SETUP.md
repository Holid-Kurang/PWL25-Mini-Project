# 🚀 Panduan Setup Cepat Movies API

## Langkah-langkah Setup

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Setup Database MySQL

#### a. Buka MySQL Command Line atau MySQL Workbench

```bash
mysql -u root -p
```

#### b. Jalankan SQL Script

```sql
-- Copy dan paste isi dari file database/schema.sql
-- Atau jalankan langsung dari file
source database/schema.sql;
```

Atau manual:

1. Buka file `database/schema.sql`
2. Copy semua isi file
3. Paste di MySQL Command Line / Workbench
4. Execute

### 3️⃣ Konfigurasi Environment Variables

Edit file `.env` dan sesuaikan dengan konfigurasi database Anda:

```env
# Server Configuration
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=movies_db
DB_PORT=3306
```

**Penting:** Ganti `your_mysql_password` dengan password MySQL Anda!

### 4️⃣ Jalankan Server

**Development Mode (dengan auto-reload):**

```bash
npm run dev
```

**Production Mode:**

```bash
npm start
```

Server akan berjalan di: `http://localhost:3000`

### 5️⃣ Test API

#### Menggunakan Browser

Buka browser dan akses:

```
http://localhost:3000
```

Anda akan melihat welcome message dengan daftar endpoint.

#### Menggunakan Postman

**Option 1: Import Collection**

1. Buka Postman
2. Click Import
3. Select file: `postman/Movies-API-Collection.json`
4. Collection akan otomatis ter-import dengan semua endpoint

**Option 2: Manual Testing**
Test endpoint satu per satu:

-   GET http://localhost:3000/movies
-   GET http://localhost:3000/movies/1
-   POST http://localhost:3000/movies
-   dll.

## ✅ Checklist Verifikasi

-   [ ] Node.js terinstall (v14 atau lebih baru)
-   [ ] MySQL terinstall dan running
-   [ ] Database `movies_db` sudah dibuat
-   [ ] Tabel `movies` sudah dibuat dengan data sample
-   [ ] File `.env` sudah dikonfigurasi dengan benar
-   [ ] Dependencies sudah terinstall (`node_modules` ada)
-   [ ] Server bisa jalan tanpa error
-   [ ] Bisa akses http://localhost:3000
-   [ ] Bisa GET data movies
-   [ ] Semua endpoint CRUD berfungsi

## 🐛 Troubleshooting

### Error: "Cannot connect to database"

**Solusi:**

-   Pastikan MySQL service sedang running
-   Cek konfigurasi di file `.env` (host, user, password, database name)
-   Pastikan database `movies_db` sudah dibuat

### Error: "Port 3000 already in use"

**Solusi:**

-   Ganti PORT di file `.env` menjadi port lain (misal 3001, 8000, dll)
-   Atau stop aplikasi yang menggunakan port 3000

### Error: "Table 'movies' doesn't exist"

**Solusi:**

-   Jalankan script SQL di `database/schema.sql`
-   Pastikan database `movies_db` sudah dibuat dan dipilih

### Dependencies tidak terinstall

**Solusi:**

```bash
# Hapus node_modules dan package-lock.json
rm -rf node_modules package-lock.json

# Install ulang
npm install
```

## 📸 Testing & Screenshot

Setelah semua berjalan:

1. Test semua endpoint dengan Postman
2. Screenshot setiap response
3. Simpan screenshot di folder `screenshots/`
4. Beri nama sesuai panduan di `screenshots/README.md`

## 📚 Dokumentasi Lengkap

Lihat `README.md` untuk dokumentasi lengkap API.

## 🎉 Selamat!

Jika semua checklist di atas sudah ✅, maka API Anda sudah siap digunakan!

Happy Coding! 🚀
