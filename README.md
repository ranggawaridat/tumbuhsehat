# TumbuhSehat

Skrining mandiri status gizi dan risiko stunting untuk balita usia 12–60 bulan. Aplikasi menghitung skor menggunakan metode **Fuzzy Tsukamoto**, lalu menampilkan kategori gizi, saran tindak lanjut, dan grafik yang menjelaskan proses penilaian.

> **Catatan:** TumbuhSehat adalah alat bantu skrining awal, bukan alat diagnosis medis. Konsultasikan hasil dan kondisi anak dengan dokter, bidan, atau tenaga gizi di Puskesmas.

## Tampilan aplikasi

![Screenshot halaman TumbuhSehat](public/tumbuhsehat-screenshot.png)

## Fitur

- Masukkan usia (bulan), berat badan (kg), dan tinggi/panjang badan (cm) melalui kolom angka atau slider.
- Lihat skor status gizi skala 1–100, kategori **Gizi Kurang**, **Gizi Baik**, atau **Gizi Lebih**, serta saran praktis untuk orang tua.
- Jelajahi grafik keanggotaan Fuzzy untuk usia, berat, dan tinggi; titik pada grafik dapat digeser untuk mengubah nilai masukan.
- Lihat grafik defuzzifikasi dan rincian evaluasi aturan yang aktif.
- Pelajari tahapan perhitungan dan landasan jurnal yang digunakan.

Rentang acuan grafik adalah usia **12–60 bulan**, berat **6–22 kg**, dan tinggi **65–115 cm**. Nilai di luar rentang tetap dihitung menggunakan batas terdekat dan akan ditandai sebagai peringatan.

## Menjalankan secara lokal

**Prasyarat:** Node.js dan npm.

```bash
npm install
npm run dev
```

Vite akan menampilkan alamat lokal aplikasi di terminal (umumnya `http://localhost:3000`).

## Deploy ke GitHub Pages

Aplikasi ini berjalan sepenuhnya di browser, sehingga hasil build Vite dapat di-host sebagai situs statis tanpa server atau backend. Workflow GitHub Actions di `.github/workflows/deploy.yml` akan membangun dan menerbitkan situs setiap ada push ke branch `main`.

Untuk mengaktifkan deploy, buka **Settings → Pages** pada repository GitHub, lalu pilih **GitHub Actions** sebagai build and deployment source. Setelah workflow berhasil, situs tersedia di `https://ranggawaridat.github.io/tumbuhsehat/`.

## Perintah yang tersedia

```bash
npm run dev     # Jalankan server pengembangan
npm run lint    # Periksa tipe TypeScript
npm run build   # Buat build produksi di dist/
npm run preview # Pratinjau build produksi
```

## Metode dan referensi

Perhitungan menggunakan variabel usia, berat, dan tinggi; 27 aturan Fuzzy Tsukamoto; operator MIN untuk bobot aturan (α); serta defuzzifikasi rata-rata terbobot untuk memperoleh skor akhir.

Implementasi merujuk pada:

> Wawan Setiawan dan Intan Kumalasari, “Perancangan Aplikasi Sistem Monitoring Stunting di Puskesmas Pamulang Menggunakan Metode Fuzzy Tsukamoto Berbasis Web,” *Jurnal Teknik Informatika dan Multimedia (JTIM)*, Vol. 6, No. 1, Mei 2026, hlm. 325–337.

[Buka artikel melalui DOI](https://doi.org/10.51903/informatika.v6i1.1611).

## Teknologi

React, TypeScript, Vite, Tailwind CSS, dan SVG untuk visualisasi grafik.
