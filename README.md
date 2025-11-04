# React Role-Based Access Routing

Tugas React JS Lanjutan #4 – Routing & Hak Akses Pengguna

## 📘 Deskripsi
Aplikasi ini menampilkan implementasi **Protected Route** dan **Role-Based Access** menggunakan **React Router v6** dan **Context API**.  
Dibuat untuk membatasi akses antara **User** dan **Admin** sesuai peran masing-masing.

## 🚀 Fitur Utama
- Login demo dengan pilihan role (`user` / `admin`)
- Proteksi halaman berdasarkan login
- Role-based routing (admin-only page)
- Simulasi otorisasi dengan localStorage

## 🛠️ Teknologi
- React JS
- React Router DOM v6
- Context API
- Tailwind CSS (optional)

## 🧩 Struktur Folder
src/
├── App.jsx
├── auth/
│ └── AuthContext.jsx
├── routes/
│ ├── ProtectedRoute.jsx
│ └── AdminRoute.jsx
├── pages/
│ ├── Home.jsx
│ ├── Profile.jsx
│ ├── AdminDashboard.jsx
│ ├── Login.jsx
│ ├── Unauthorized.jsx
│ └── NotFound.jsx
└── components/
└── Nav.jsx


## ⚙️ Cara Menjalankan
1. Jalankan perintah:
   ```bash
   npm install
   npm start

Akses di browser: http://localhost:5173 (atau sesuai port).

Login dengan role admin atau user untuk menguji hak akses.

👨‍💻 Author

Nama: Jayas Permana
NIM: 0110223070
Kelas: Informatika
Tugas: React JS Lanjutan #4


---

## 📘 3. Isi File Word untuk Pengumpulan LMS

**Judul:**  
> Tugas React JS Lanjutan #4 – Routing & Hak Akses Pengguna

**Nama:** Jayas Permana  
**NIM:** 0110223070  
**Kelas:** Informatika  

**Deskripsi Singkat:**  
Proyek ini menerapkan sistem routing dan hak akses pengguna (role-based access) pada aplikasi React JS menggunakan React Router v6 dan Context API. Aplikasi membedakan peran antara *user* dan *admin*, di mana halaman *Admin Dashboard* hanya bisa diakses oleh admin. Data login disimpan sementara di *localStorage* untuk simulasi autentikasi.

**Link Repository GitHub:**  
> [https://github.com/jayas2003/React_RoleAccess_Routing](https://github.com/jayas2003/React_RoleAccess_Routing)

**Catatan Pengujian:**  
1. Jalankan `npm start`  
2. Coba akses `/profile` tanpa login → diarahkan ke `/login`  
3. Login sebagai *user* → hanya bisa lihat `/profile`  
4. Login sebagai *admin* → bisa lihat `/admin`  
5. Klik *Logout* → kembali ke beranda  

---


