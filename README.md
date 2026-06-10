# ATS-Friendly CV Generator

Aplikasi web sederhana untuk membuat CV ramah ATS secara client-side, tanpa backend dan tanpa database. Seluruh data disimpan di browser menggunakan `localStorage`.

## Fitur Utama

- Form CV lengkap berdasarkan skema ATS:
  - Informasi pribadi
  - Ringkasan profesional
  - Pengalaman kerja
  - Pendidikan
  - Skills
  - Proyek
  - Sertifikasi
- Live preview CV satu kolom (ATS-friendly)
- Simpan draf otomatis di browser (`Zustand` + `localStorage`)
- Unduh CV sebagai PDF text-based melalui `window.print()`
- Ekspor/Impor data CV dalam format JSON
- ATS readiness checker untuk membantu kelengkapan CV
- Responsif untuk mobile dan desktop

## Tech Stack

- React + Vite
- Tailwind CSS
- Zustand
- GitHub Pages (deployment)

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Akses di browser: `http://localhost:5173`

## Build Produksi

```bash
npm run build
npm run preview
```

## Deploy ke GitHub Pages

Project sudah dilengkapi workflow GitHub Actions di:

- `.github/workflows/deploy.yml`

Langkah aktivasi:

1. Push project ke GitHub repository.
2. Pastikan branch utama bernama `main`.
3. Di GitHub, buka **Settings > Pages**.
4. Pada **Build and deployment**, pilih **Source: GitHub Actions**.
5. Push ke `main` akan memicu deployment otomatis.

URL publik biasanya:

- `https://<username>.github.io/<repository>/`

`vite.config.js` sudah mengatur `base` path otomatis saat build dijalankan melalui GitHub Actions.

## Catatan ATS

Untuk menjaga kompatibilitas ATS:

- Gunakan format satu kolom
- Hindari elemen visual kompleks pada konten CV
- Gunakan heading standar (Summary, Work Experience, Education, Skills)
- Tulis poin pengalaman kerja dengan kata kerja aktif dan hasil terukur

## Lisensi

Bebas digunakan untuk pembelajaran dan pengembangan pribadi.
