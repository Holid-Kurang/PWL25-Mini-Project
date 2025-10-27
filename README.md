# Movies REST API - Express.js + MySQL

REST API CRUD sederhana untuk manajemen data film menggunakan Express.js dan MySQL.

> ⚠️ **PENTING!** Sebelum menjalankan API, baca file [DATABASE-SETUP.md](DATABASE-SETUP.md) untuk setup database MySQL!

## 📋 Fitur

-   ✅ CRUD lengkap (Create, Read, Update, Delete)
-   ✅ Struktur MVC (Model-View-Controller)
-   ✅ Middleware Logger, Validator, dan Error Handler
-   ✅ Database MySQL dengan 8 kolom
-   ✅ Validasi input data
-   ✅ Search functionality

## 🗂️ Struktur Folder

```
PWL25-Mini-Project/
├── config/
│   └── database.js          # Konfigurasi koneksi database
├── controllers/
│   └── movieController.js   # Business logic untuk movies
├── middleware/
│   ├── logger.js           # Middleware untuk logging request
│   ├── validate.js         # Middleware untuk validasi input
│   └── errorHandler.js     # Middleware untuk handle error
├── models/
│   └── movieModel.js       # Model database untuk movies
├── routes/
│   └── movieRoutes.js      # Definisi endpoint API
├── database/
│   └── schema.sql          # SQL schema dan sample data
├── screenshots/
│   └── (Postman screenshots)
├── .env                    # Environment variables
├── .env.example            # Contoh environment variables
├── .gitignore             # Git ignore file
├── server.js              # Entry point aplikasi
├── package.json           # Dependencies
└── README.md              # Dokumentasi
```

## 🛠️ Teknologi

-   **Node.js** - Runtime environment
-   **Express.js** - Web framework
-   **MySQL** - Database
-   **mysql2** - MySQL client untuk Node.js
-   **dotenv** - Environment variables management
-   **cors** - Cross-Origin Resource Sharing
-   **nodemon** - Development auto-reload

## 📊 Database Schema

Tabel `movies` dengan **8 kolom**:

| Kolom        | Tipe Data    | Keterangan                               |
| ------------ | ------------ | ---------------------------------------- |
| id           | INT          | Primary Key, Auto Increment              |
| title        | VARCHAR(255) | Judul film                               |
| genre        | VARCHAR(100) | Genre film                               |
| director     | VARCHAR(255) | Nama sutradara                           |
| release_year | INT          | Tahun rilis (kolom angka) ✅             |
| rating       | DECIMAL(3,1) | Rating film 0-10 (kolom angka) ✅        |
| duration     | INT          | Durasi film dalam menit (kolom angka) ✅ |
| created_at   | TIMESTAMP    | Tanggal dibuat (kolom tanggal) ✅        |

**Catatan:**

-   ✅ Kolom angka: `release_year`, `rating`, `duration`
-   ✅ Kolom tanggal: `created_at`
-   ✅ Total: 8 kolom (melebihi minimal 6 kolom)

## 🚀 Cara Instalasi

### 1. Clone Repository

```bash
git clone <repository-url>
cd PWL25-Mini-Project
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Database

> ⚠️ **WAJIB!** Baca panduan lengkap di [DATABASE-SETUP.md](DATABASE-SETUP.md)

**Quick Setup:**

```bash
# Login ke MySQL
mysql -u root -p

# Jalankan script SQL
source database/schema.sql
```

**Jika ada error database connection:**
→ Baca [DATABASE-SETUP.md](DATABASE-SETUP.md) untuk troubleshooting

### 4. Setup Environment Variables

```bash
# Copy .env.example ke .env
copy .env.example .env

# Edit .env sesuai konfigurasi database Anda
```

Contoh `.env`:

```env
PORT=3000
NODE_ENV=development

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=movies_db
DB_PORT=3306
```

### 5. Jalankan Server

```bash
# Development mode (dengan nodemon)
npm run dev

# Production mode
npm start
```

Server akan berjalan di `http://localhost:3000`

## 📡 API Endpoints

### Base URL

```
http://localhost:3000
```

### Endpoints

| Method | Endpoint                       | Deskripsi                       |
| ------ | ------------------------------ | ------------------------------- |
| GET    | `/`                            | Welcome message & endpoint list |
| GET    | `/movies`                      | Get semua movies                |
| GET    | `/movies/:id`                  | Get movie berdasarkan ID        |
| GET    | `/movies/search?title=keyword` | Search movies berdasarkan title |
| POST   | `/movies`                      | Create movie baru               |
| PUT    | `/movies/:id`                  | Update movie berdasarkan ID     |
| DELETE | `/movies/:id`                  | Delete movie berdasarkan ID     |

## 📝 Request & Response Examples

### 1. GET All Movies

**Request:**

```
GET /movies
```

**Response:**

```json
{
	"success": true,
	"message": "Movies retrieved successfully",
	"data": [
		{
			"id": 1,
			"title": "The Shawshank Redemption",
			"genre": "Drama",
			"director": "Frank Darabont",
			"release_year": 1994,
			"rating": 9.3,
			"duration": 142,
			"created_at": "2025-10-27T10:30:00.000Z"
		}
	]
}
```

### 2. GET Movie by ID

**Request:**

```
GET /movies/1
```

**Response:**

```json
{
	"success": true,
	"message": "Movie retrieved successfully",
	"data": {
		"id": 1,
		"title": "The Shawshank Redemption",
		"genre": "Drama",
		"director": "Frank Darabont",
		"release_year": 1994,
		"rating": 9.3,
		"duration": 142,
		"created_at": "2025-10-27T10:30:00.000Z"
	}
}
```

### 3. POST Create Movie

**Request:**

```
POST /movies
Content-Type: application/json

{
  "title": "Avengers: Endgame",
  "genre": "Action",
  "director": "Anthony Russo, Joe Russo",
  "release_year": 2019,
  "rating": 8.4,
  "duration": 181
}
```

**Response:**

```json
{
	"success": true,
	"message": "Movie created successfully",
	"data": {
		"id": 11,
		"title": "Avengers: Endgame",
		"genre": "Action",
		"director": "Anthony Russo, Joe Russo",
		"release_year": 2019,
		"rating": 8.4,
		"duration": 181,
		"created_at": "2025-10-27T11:00:00.000Z"
	}
}
```

### 4. PUT Update Movie

**Request:**

```
PUT /movies/11
Content-Type: application/json

{
  "title": "Avengers: Endgame",
  "genre": "Action, Sci-Fi",
  "director": "Anthony Russo, Joe Russo",
  "release_year": 2019,
  "rating": 8.5,
  "duration": 181
}
```

**Response:**

```json
{
	"success": true,
	"message": "Movie updated successfully",
	"data": {
		"id": 11,
		"title": "Avengers: Endgame",
		"genre": "Action, Sci-Fi",
		"director": "Anthony Russo, Joe Russo",
		"release_year": 2019,
		"rating": 8.5,
		"duration": 181,
		"created_at": "2025-10-27T11:00:00.000Z"
	}
}
```

### 5. DELETE Movie

**Request:**

```
DELETE /movies/11
```

**Response:**

```json
{
	"success": true,
	"message": "Movie deleted successfully"
}
```

### 6. Search Movies

**Request:**

```
GET /movies/search?title=dark
```

**Response:**

```json
{
	"success": true,
	"message": "Movies found",
	"data": [
		{
			"id": 3,
			"title": "The Dark Knight",
			"genre": "Action",
			"director": "Christopher Nolan",
			"release_year": 2008,
			"rating": 9.0,
			"duration": 152,
			"created_at": "2025-10-27T10:30:00.000Z"
		}
	]
}
```

## 🔒 Validasi Input

Middleware validator akan memvalidasi:

-   ✅ `title` - tidak boleh kosong
-   ✅ `genre` - tidak boleh kosong
-   ✅ `director` - tidak boleh kosong
-   ✅ `release_year` - harus angka valid (1900 - tahun sekarang + 5)
-   ✅ `rating` - harus angka 0-10
-   ✅ `duration` - harus angka positif (dalam menit)

**Contoh Error Response:**

```json
{
	"success": false,
	"message": "Validation failed",
	"errors": ["Title is required", "Rating must be a number between 0 and 10"]
}
```

## 🔍 Middleware

### 1. Logger Middleware

Mencatat setiap request dengan format:

```
[2025-10-27T10:30:00.000Z] GET /movies - IP: ::1
```

### 2. Validate Middleware

Memvalidasi input data sebelum masuk ke controller.

### 3. Error Handler Middleware

Menangani semua error dan memberikan response yang konsisten.

## 📸 Screenshots Postman

### 1. GET All Movies

![GET All Movies](screenshots/01-get-all-movies.png)
_Menampilkan semua data movies dari database_

### 2. GET Movie by ID

![GET Movie by ID](screenshots/02-get-movie-by-id.png)
_Mengambil detail movie berdasarkan ID_

### 3. POST Create Movie

![POST Create Movie](screenshots/03-post-create-movie.png)
_Menambahkan movie baru ke database_

### 4. PUT Update Movie

![PUT Update Movie](screenshots/04-put-update-movie.png)
_Mengupdate data movie yang sudah ada_

### 5. DELETE Movie

![DELETE Movie](screenshots/05-delete-movie.png)
_Menghapus movie dari database_

### 6. Search Movies

![Search Movies](screenshots/06-search-movies.png)
_Mencari movie berdasarkan title_

### 7. Validation Error

![Validation Error](screenshots/07-validation-error.png)
_Contoh response ketika validasi gagal_

### 8. Movie Not Found

![Movie Not Found](screenshots/08-movie-not-found.png)
_Contoh response ketika movie tidak ditemukan_

## 🧪 Testing dengan Postman

1. Import collection ke Postman
2. Set environment variable `base_url` = `http://localhost:3000`
3. Test semua endpoint sesuai dokumentasi
4. Screenshot hasil testing

## 🐛 Error Handling

API ini menangani berbagai error:

-   ✅ Validation errors
-   ✅ Not found errors (404)
-   ✅ Database errors
-   ✅ Server errors (500)

## 👨‍💻 Author

**Nama:** [Your Name]  
**NPM:** [Your NPM]  
**Kelas:** [Your Class]

## 📄 License

ISC

## 🙏 Acknowledgments

-   Express.js Documentation
-   MySQL Documentation
-   Node.js Best Practices
