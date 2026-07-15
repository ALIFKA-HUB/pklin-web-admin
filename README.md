# PKLin Web Admin

Dashboard administrasi berbasis web untuk sistem **PKLin** — mengelola data siswa, guru, industri PKL, dan monitoring kehadiran.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **UI**: React + Vanilla CSS
- **HTTP Client**: Axios / Fetch API
- **Auth**: JWT (disimpan di cookie / localStorage)

## Cara Menjalankan Lokal

### 1. Prasyarat

- Node.js ≥ 18
- npm
- Backend API berjalan di `http://localhost:8000`

### 2. Clone & Install

```bash
git clone https://github.com/ALIFKA-HUB/pklin-web-admin.git
cd pklin-web-admin
npm install
```

### 3. Setup Environment

Buat file `.env.local` di root project:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 4. Jalankan Dev Server

```bash
npm run dev
```

Aplikasi berjalan di `http://localhost:3000`

### 5. Build Produksi

```bash
npm run build
npm start
```

---

## Fitur

| Halaman | Deskripsi |
|---------|-----------|
| Login | Autentikasi admin dengan username & password |
| Dashboard | Statistik total siswa, hadir hari ini, jurnal pending & ditolak |
| Manajemen Siswa | CRUD siswa + atur penempatan industri & guru pembimbing |
| Manajemen Guru | CRUD guru pembimbing |
| Manajemen Industri | CRUD mitra industri beserta koordinat GPS |
| Rekap Kehadiran | Tabel rekap absensi seluruh siswa dengan filter bulan |

---

## Kredensial Default

| Role | Username | Password |
|------|----------|----------|
| Admin | `adminpkl` | `admin123` |

---

## Struktur Folder

```
app/
├── (auth)/login/       # Halaman login
├── dashboard/          # Halaman utama
├── siswa/              # CRUD siswa
├── guru/               # CRUD guru
├── industri/           # CRUD industri
└── rekap/              # Rekap kehadiran
components/             # Komponen UI reusable
lib/                    # API client, helper
public/                 # Aset statis
```
