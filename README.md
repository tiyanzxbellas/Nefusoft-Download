# NefuSoft Download

Halaman download aplikasi **NefuSoft Anime** (Android). APK selalu versi terbaru **otomatis** dari rilis
[`Nefusoft-ANIME-V1.3`](https://github.com/tiyanzxbellas/Nefusoft-ANIME-V1.3/releases/tag/android-latest) — tanpa upload manual.

## Cara kerja
- `/download` (dan `/NefusoftAnime.apk`) → fungsi Edge `api/download.js` mengambil APK dari GitHub Releases lalu menyajikannya
  dari domain ini. Alamat GitHub tidak terlihat pengunjung.
- `/api/release` → info versi, ukuran, dan tanggal untuk ditampilkan di halaman.
- Setiap aplikasi di-build ulang di repo aplikasi, file di link rilis ikut diganti, jadi halaman ini otomatis menyajikan versi terbaru.

## Deploy (Vercel)
1. Vercel → **Add New → Project** → impor repo ini.
2. Framework Preset: **Other**. Tidak ada build command. Klik **Deploy**.

## Pengaturan opsional (Environment Variables)
| Nama | Fungsi | Default |
|---|---|---|
| `GITHUB_TOKEN` | Menaikkan batas API GitHub untuk info versi (tidak wajib, cukup izin baca publik) | kosong |
| `GH_OWNER` / `GH_REPO` | Repo sumber aplikasi | `tiyanzxbellas` / `Nefusoft-ANIME-V1.3` |
| `GH_TAG` / `GH_ASSET` | Tag rilis & nama file APK | `android-latest` / `NefusoftAnime.apk` |
| `DOWNLOAD_FILENAME` | Nama file saat diunduh | `NefusoftAnime.apk` |

Catatan: setiap unduhan melewati Vercel, jadi memakai kuota transfer paket Vercel kamu.
