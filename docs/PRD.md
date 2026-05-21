# Product Requirements Document (PRD)
# Jejak Zaman — Timeline Dampak Penjajahan terhadap Indonesia

---

## 1. Ringkasan Eksekutif

### 1.1 Tujuan Produk

Membangun sebuah website statis interaktif yang menyajikan timeline dampak penjajahan terhadap Indonesia secara kronologis, dengan pengalaman scroll-driven storytelling yang imersif. Website ini bertujuan menjadikan pembelajaran sejarah lebih menarik, visual, dan mudah dipahami melalui media digital.

### 1.2 Target Pengguna

- **Pengguna utama:** Siswa SMA/SMK yang mempelajari sejarah penjajahan Indonesia
- **Pengguna sekunder:** Guru sejarah yang membutuhkan media pembelajaran, dan masyarakat umum yang tertarik dengan sejarah Indonesia

### 1.3 Ruang Lingkup

Website satu halaman (single-page) yang mencakup 4 era penjajahan (Portugis & Spanyol, VOC, Kolonial Belanda, Pendudukan Jepang) dengan 4 aspek dampak di setiap era (Ekonomi, Sosial, Budaya, Politik).

### 1.4 Success Metrics

- Website dapat diakses tanpa error melalui GitHub Pages
- Semua animasi scroll berjalan lancar (minimal 30fps)
- Seluruh konten 4 era dan 4 aspek dampak tersaji lengkap
- Website responsif di desktop (1024px+) dan mobile (375px+)
- Waktu loading halaman pertama di bawah 3 detik

---

## 2. Latar Belakang & Konteks

### 2.1 Masalah yang Dipecahkan

Materi sejarah penjajahan Indonesia seringkali disajikan dalam format teks panjang yang kurang menarik bagi generasi digital. Siswa kesulitan memahami hubungan kronologis antar era dan dampak yang saling terkait di berbagai aspek kehidupan. Website ini memecahkan masalah tersebut dengan menyajikan informasi secara visual, interaktif, dan bertahap melalui mekanisme scroll.

### 2.2 Konteks Pembuatan

Project ini merupakan tugas mata pelajaran Sejarah yang mengharuskan siswa membuat produk digital tentang dampak penjajahan terhadap Indonesia. Format website dipilih karena dapat menggabungkan teks, visual, dan interaktivitas dalam satu media.

---

## 3. Persyaratan Fungsional

### 3.1 Halaman Hero / Landing

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-001 | Menampilkan judul besar "Jejak Zaman" dengan animasi fade-in saat halaman dimuat | Must Have |
| F-002 | Menampilkan ilustrasi atau siluet peta Indonesia sebagai elemen visual utama | Must Have |
| F-003 | Menampilkan tombol CTA "Mulai Perjalanan" yang men-scroll halaman ke section berikutnya dengan smooth scroll | Must Have |
| F-004 | Menampilkan parallax subtle pada background saat user mulai scroll | Nice to Have |

### 3.2 Section Pengantar

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-005 | Menampilkan teks pengantar tentang kondisi Nusantara sebelum penjajahan | Must Have |
| F-006 | Konten muncul dengan animasi scroll-triggered (fade-up) | Must Have |
| F-007 | Menampilkan overview timeline singkat yang menunjukkan keempat era secara horizontal | Should Have |

### 3.3 Timeline Interaktif (Section Utama)

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-008 | Menampilkan 4 section era secara vertikal berurutan yang masing-masing dipicu oleh scroll | Must Have |
| F-009 | Setiap section era menampilkan: nama era, periode tahun, dan bendera/simbol penjajah | Must Have |
| F-010 | Setiap section era memiliki 4 tab yang bisa diklik: Ekonomi, Sosial, Budaya, Politik | Must Have |
| F-011 | Klik tab mengganti konten dampak yang ditampilkan tanpa reload halaman | Must Have |
| F-012 | Konten tab berupa teks deskriptif (150-300 kata per tab) yang disertai poin-poin utama | Must Have |
| F-013 | Transisi antar konten tab menggunakan animasi crossfade yang halus | Should Have |
| F-014 | Setiap era memiliki warna aksen yang berbeda untuk membedakan secara visual | Should Have |
| F-015 | Menampilkan garis timeline vertikal yang menghubungkan setiap section era | Must Have |
| F-016 | Setiap era menampilkan 1-2 statistik atau fakta menarik dalam format angka besar | Nice to Have |

### 3.4 Peta Dampak Interaktif

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-017 | Menampilkan peta Indonesia dalam format SVG yang bisa diklik per wilayah/pulau besar | Should Have |
| F-018 | Klik wilayah menampilkan tooltip atau panel samping berisi dampak penjajahan di daerah tersebut | Should Have |
| F-019 | Wilayah yang sudah diklik berubah warna sebagai indikator | Nice to Have |

### 3.5 Section Warisan & Refleksi

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-020 | Menampilkan dampak penjajahan yang masih terasa hingga saat ini | Must Have |
| F-021 | Menampilkan pesan penutup yang bersifat reflektif dan inspiratif | Must Have |
| F-022 | Animasi scroll-triggered untuk setiap elemen konten | Should Have |

### 3.6 Section Sumber & Referensi

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-023 | Menampilkan daftar pustaka / referensi dalam format yang rapi | Must Have |
| F-024 | Link referensi online bisa diklik dan membuka tab baru | Should Have |

### 3.7 Navigasi & UX Global

| ID | Requirement | Prioritas |
|----|-------------|-----------|
| F-025 | Progress bar horizontal di bagian atas halaman yang menunjukkan persentase scroll | Must Have |
| F-026 | Navigasi mini (dots atau label) di sisi kanan halaman untuk lompat ke section tertentu | Should Have |
| F-027 | Tombol "Kembali ke Atas" yang muncul saat user sudah scroll lebih dari 50% halaman | Should Have |
| F-028 | Smooth scrolling untuk semua navigasi internal | Must Have |

---

## 4. Persyaratan Non-Fungsional

### 4.1 Performa

| ID | Requirement |
|----|-------------|
| NF-001 | Waktu loading awal (First Contentful Paint) di bawah 2 detik pada koneksi 3G |
| NF-002 | Animasi scroll berjalan pada minimal 30fps tanpa jank |
| NF-003 | Total ukuran halaman (termasuk assets) tidak melebihi 5MB |
| NF-004 | Seluruh gambar menggunakan format WebP atau SVG untuk optimasi ukuran |

### 4.2 Kompatibilitas

| ID | Requirement |
|----|-------------|
| NF-005 | Website berfungsi dengan baik di Chrome, Firefox, Safari, dan Edge (versi terbaru) |
| NF-006 | Website responsif dan usable pada viewport 375px hingga 1920px |
| NF-007 | Animasi di-disable atau disederhanakan pada perangkat dengan prefers-reduced-motion |

### 4.3 Aksesibilitas

| ID | Requirement |
|----|-------------|
| NF-008 | Kontras warna teks terhadap background memenuhi standar WCAG AA (rasio 4.5:1 minimum) |
| NF-009 | Seluruh gambar memiliki atribut alt text yang deskriptif |
| NF-010 | Tab dan navigasi bisa diakses menggunakan keyboard |

### 4.4 Deployment

| ID | Requirement |
|----|-------------|
| NF-011 | Website bisa di-deploy menggunakan GitHub Pages tanpa build step |
| NF-012 | Tidak ada dependensi backend; semua data tersimpan dalam file JSON statis |
| NF-013 | Semua library eksternal diload melalui CDN (tidak di-bundle) |

---

## 5. Data & Konten

### 5.1 Struktur Data Timeline

Seluruh data konten disimpan dalam file `data/timeline-data.json` dengan struktur sebagai berikut:

```json
{
  "eras": [
    {
      "id": "portugis",
      "name": "Portugis & Spanyol",
      "period": "1511–1602",
      "color_accent": "#2563EB",
      "summary": "...",
      "impacts": {
        "ekonomi": {
          "title": "Dampak Ekonomi",
          "content": "...",
          "key_points": ["...", "..."],
          "stats": [
            { "value": "91", "unit": "tahun", "label": "masa kekuasaan" }
          ]
        },
        "sosial": { ... },
        "budaya": { ... },
        "politik": { ... }
      }
    }
  ],
  "regional_impacts": [
    {
      "region": "Maluku",
      "coordinates": { "x": "...", "y": "..." },
      "impacts": ["..."]
    }
  ],
  "legacy": {
    "modern_impacts": ["..."],
    "closing_message": "..."
  },
  "references": [
    {
      "author": "...",
      "title": "...",
      "year": "...",
      "url": "..."
    }
  ]
}
```

### 5.2 Konten yang Perlu Ditulis

Berikut estimasi konten yang perlu disiapkan:

| Bagian | Estimasi Kata | Jumlah Item |
|--------|---------------|-------------|
| Pengantar (Nusantara sebelum penjajahan) | 200-300 kata | 1 teks |
| Ringkasan tiap era | 50-100 kata × 4 era | 4 teks |
| Dampak per aspek per era | 150-300 kata × 4 aspek × 4 era | 16 teks |
| Dampak regional (peta) | 50-100 kata × 6-8 wilayah | 6-8 teks |
| Warisan & refleksi | 200-400 kata | 1 teks |
| **Total estimasi** | **~4.000-6.000 kata** | |

---

## 6. Desain Visual

### 6.1 Prinsip Desain

- **Modern Minimalis** — Bersih, ruang kosong yang cukup, tipografi yang kuat
- **Dark-themed** — Background gelap (near-black) untuk kesan dramatis dan cinematic
- **Warna Aksen Terbatas** — Krem untuk teks, emas untuk highlight, merah tua untuk aksen
- **Scroll sebagai Narasi** — Setiap scroll harus terasa seperti "membalik halaman" sejarah

### 6.2 Palet Warna

| Elemen | Warna | Hex Code |
|--------|-------|----------|
| Background utama | Hitam/gelap | `#0A0A0A` |
| Background section | Abu sangat gelap | `#141414` |
| Teks utama | Krem terang | `#F5F0E8` |
| Teks sekunder | Abu terang | `#A0998C` |
| Aksen utama | Emas | `#D4A84B` |
| Aksen dramatis | Merah tua | `#8B1A1A` |
| Aksen Era Portugis | Biru | `#2563EB` |
| Aksen Era VOC | Hijau tua | `#166534` |
| Aksen Era Belanda | Oranye | `#C2710C` |
| Aksen Era Jepang | Merah | `#B91C1C` |

### 6.3 Tipografi

| Elemen | Font | Weight | Size |
|--------|------|--------|------|
| Heading utama (H1) | Playfair Display | 700 | 48-64px |
| Sub-heading (H2) | Playfair Display | 600 | 32-40px |
| Section heading (H3) | Inter | 600 | 24-28px |
| Body text | Inter | 400 | 16-18px |
| Caption / label | Inter | 500 | 12-14px |
| Angka statistik | Playfair Display | 700 | 48-72px |

### 6.4 Spacing & Layout

- Container max-width: 1200px, center-aligned
- Section padding: 100px vertikal (desktop), 60px (mobile)
- Konten teks max-width: 720px untuk readability optimal
- Gap antar elemen dalam section: 32-48px

---

## 7. Milestones & Timeline Pengerjaan

| Fase | Aktivitas | Estimasi Durasi |
|------|-----------|-----------------|
| Fase 1 | Setup project, buat struktur folder, konfigurasi GitHub Pages | 1 hari |
| Fase 2 | Buat section Hero + Pengantar (HTML + CSS + animasi dasar) | 1-2 hari |
| Fase 3 | Buat timeline 4 era dengan tab dampak (HTML + CSS + JS) | 3-4 hari |
| Fase 4 | Implementasi scroll animation (GSAP ScrollTrigger) | 1-2 hari |
| Fase 5 | Buat peta interaktif (SVG + JS) | 2-3 hari |
| Fase 6 | Section Warisan & Referensi + progress bar + navigasi | 1 hari |
| Fase 7 | Isi konten dari data JSON + proof-read | 1-2 hari |
| Fase 8 | Responsif design + testing cross-browser | 1-2 hari |
| Fase 9 | Final review + deploy ke GitHub Pages | 1 hari |
| **Total** | | **~12-18 hari** |

---

## 8. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|--------|--------|----------|
| Animasi lag di perangkat low-end | UX buruk, kesan tidak profesional | Gunakan `will-change`, batasi jumlah animasi simultan, support prefers-reduced-motion |
| Konten terlalu panjang / membosankan | User tidak scroll sampai bawah | Batasi teks per tab, gunakan bullet points, tambah visual/statistik |
| Peta interaktif terlalu kompleks | Waktu pengerjaan membengkak | Buat versi sederhana dulu (klik wilayah → tooltip), fitur lanjutan sebagai bonus |
| Gambar/asset terlalu berat | Loading lambat | Gunakan SVG sebisa mungkin, compress gambar, lazy loading |

---

## 9. Out of Scope

Fitur berikut **tidak** termasuk dalam scope project ini:

- Backend / database / CMS
- Fitur login / registrasi user
- Komentar atau fitur social sharing
- Konten dalam bahasa selain Bahasa Indonesia
- Multimedia berat (video embedded, audio narasi)
- Fitur kuis atau assessment interaktif
- Sistem analytics atau tracking pengunjung
