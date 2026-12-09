# NefuSoft Download

Halaman download aplikasi **NefuSoft Anime** untuk **Android (APK)** dan **iPhone (IPA)**. APK selalu versi terbaru **otomatis** dari rilis
[`Nefusoft-ANIME-V1.3`](https://github.com/tiyanzxbellas/Nefusoft-ANIME-V1.3/releases/tag/android-latest) — tanpa upload manual.

## Cara kerja
- `/download` (dan `/NefusoftAnime.apk`) untuk Android; `/download-ios` (dan `/NefusoftAnime.ipa`) untuk iPhone → fungsi Edge `api/download.js` mengambil APK dari GitHub Releases lalu menyajikannya
  dari domain ini. Alamat GitHub tidak terlihat pengunjung.
- `/api/release` (`?p=ios` untuk iPhone) → versi (dari `version.txt` di rilis), ukuran, dan tanggal untuk ditampilkan di halaman.
- Halaman otomatis memilih tab Android/iPhone sesuai perangkat pengunjung.
- File IPA **belum ditandatangani Apple**, jadi dipasang lewat Sideloadly/AltStore (panduan ada di halaman).
- Setiap aplikasi di-build ulang di repo aplikasi, file di link rilis ikut diganti, jadi halaman ini otomatis menyajikan versi terbaru.

## Deploy (Vercel)
1. Vercel → **Add New → Project** → impor repo ini.
2. Framework Preset: **Other**. Tidak ada build command. Klik **Deploy**.

## Pengaturan opsional (Environment Variables)
| Nama | Fungsi | Default |
|---|---|---|
| `GH_OWNER` / `GH_REPO` | Repo sumber aplikasi | `tiyanzxbellas` / `Nefusoft-ANIME-V1.3` |
| `GH_TAG` / `GH_ASSET` | Tag rilis & nama file APK | `android-latest` / `NefusoftAnime.apk` |
| `GH_IOS_TAG` / `GH_IOS_ASSET` | Tag rilis & nama file IPA (iPhone) | `ios-latest` / `NefusoftAnime.ipa` |
| `DOWNLOAD_FILENAME` / `DOWNLOAD_IOS_FILENAME` | Nama file saat diunduh | `NefusoftAnime.apk` / `NefusoftAnime.ipa` |

Catatan: setiap unduhan melewati Vercel, jadi memakai kuota transfer paket Vercel kamu.
