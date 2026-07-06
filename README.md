# 💰 Ilkoom Expense Tracker

## 📌 Deskripsi Proyek

Ilkoom Expense Tracker adalah sebuah aplikasi web mini yang dirancang untuk memudahkan pengguna dalam mengelola keuangan pribadi. Aplikasi ini memungkinkan pencatatan transaksi pemasukan dan pengeluaran secara terorganisir. Fitur utamanya adalah kalkulasi otomatis yang menampilkan total saldo saat ini dalam sebuah 'saldo box' yang menonjol, memberikan gambaran instan mengenai status keuangan Anda.

Aplikasi ini menggunakan teknologi modern untuk memastikan antarmuka pengguna yang responsif dan penyimpanan data yang real-time.

## 🚀 Fitur Utama

- **Dashboard Ringkas:** Menampilkan total saldo aktual berdasarkan riwayat transaksi.
- **Pencatatan Pemasukan & Pengeluaran:** Formulir mudah digunakan untuk menambahkan transaksi baru dengan detail tanggal, keterangan, dan nominal (positif untuk pemasukan, negatif untuk pengeluaran).
- **Kalkulasi Otomatis:** Sistem secara otomatis menghitung selisih antara total pemasukan dan pengeluaran.
- **Tampilan Data Terpisah:** Menampilkan daftar transaksi pemasukan dan pengeluaran secara terpisah untuk kemudahan analisis.

## 🛠️ Teknologi yang Digunakan

Proyek ini dibangun menggunakan:

- [React JS](https://reactjs.org/) - Framework JavaScript untuk membangun antarmuka pengguna.
- [CSS Bootstrap](https://getbootstrap.com/) - Framework CSS untuk desain yang responsif dan estetis.
- [Firebase Realtime Database](https://firebase.google.com/) - Sebagai database REST API untuk penyimpanan data transaksi secara real-time.

## 💻 Cara Menjalankan Proyek Secara Lokal

Untuk mencoba proyek ini di lingkungan lokal Anda, ikuti langkah-langkah berikut:

### 1. Clone repositori ini:

```bash
git clone [https://github.com/username-anda/repo-anda.git](https://github.com/username-anda/repo-anda.git)
```

### 2. Masuk ke direktori proyek:

Buka terminal atau Git Bash, lalu jalankan perintah:

```bash
cd nama-repo
```

### 3. Install Dependencies

Unduh semua library pendukung yang dibutuhkan oleh proyek:

```bash
npm install
```

### 4. Atur Environment Variable (.env)

Buat file bernama .env di direktori utama proyek (sejajar dengan package.json), lalu masukkan URL Firebase Realtime Database Anda

```env
REACT_APP_FIREBASE_URL=[https://nama-database-anda.firebaseio.com](https://nama-database-anda.firebaseio.com)
```

### 5. Jalankan Server Lokal

Nyalakan aplikasi di browser lokal Anda:

```bash
npm start
```

Buka browser dan akses alamat `http://localhost:3000`.

---

📸 Demo Aplikasi
Aplikasi ini telah dideploy dan dapat diakses secara live di: `https://dons-expense-tracker.web.app/`
