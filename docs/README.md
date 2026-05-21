# Jejak Zaman — Timeline Dampak Penjajahan terhadap Indonesia

## Deskripsi Project

**Jejak Zaman** adalah website interaktif berbasis scroll yang menyajikan timeline dampak penjajahan terhadap Indonesia secara kronologis. Website ini dirancang untuk memberikan pengalaman belajar sejarah yang imersif dan modern, di mana pengunjung "melakukan perjalanan" melewati setiap era penjajahan melalui scroll.

Project ini dibuat sebagai tugas mata pelajaran **Sejarah** dengan tujuan menyajikan materi dampak penjajahan dalam format digital yang menarik dan mudah dipahami.

## Cakupan Materi

Website ini mencakup **4 era penjajahan** dengan **4 aspek dampak** di setiap era:

### Era yang Dibahas

| Era | Periode | Penjajah |
|-----|---------|----------|
| Era 1 | 1511–1602 | Portugis & Spanyol |
| Era 2 | 1602–1799 | VOC (Vereenigde Oostindische Compagnie) |
| Era 3 | 1800–1942 | Pemerintah Kolonial Hindia Belanda |
| Era 4 | 1942–1945 | Pendudukan Jepang |

### Aspek Dampak

- **Ekonomi** — Eksploitasi sumber daya alam, sistem tanam paksa, monopoli perdagangan
- **Sosial** — Stratifikasi masyarakat, kerja paksa, pendidikan, kesehatan
- **Budaya** — Akulturasi, pengaruh bahasa, arsitektur, kuliner, agama
- **Politik** — Sistem pemerintahan kolonial, perlawanan rakyat, organisasi pergerakan

## Fitur Utama

1. **Scroll-Triggered Animation** — Konten muncul secara bertahap saat pengguna melakukan scroll, menciptakan pengalaman naratif yang mengalir
2. **Tab Kategori Dampak** — Di setiap era, pengguna bisa memilih tab Ekonomi / Sosial / Budaya / Politik untuk melihat dampak spesifik
3. **Peta Interaktif** — Visualisasi peta Indonesia yang menunjukkan dampak penjajahan di berbagai wilayah
4. **Progress Bar** — Indikator di bagian atas halaman yang menunjukkan posisi scroll pengguna dalam timeline
5. **Desain Responsif** — Dapat diakses dengan baik di desktop maupun perangkat mobile

## Teknologi yang Digunakan

- **HTML5** — Struktur konten semantik
- **CSS3** — Styling, animasi, dan layout responsif
- **Vanilla JavaScript** — Logika interaktivitas
- **GSAP ScrollTrigger** — Library animasi berbasis scroll (via CDN)
- **AOS.js** — Animate On Scroll library untuk animasi ringan (via CDN)
- **Google Fonts** — Tipografi (Inter untuk body, Playfair Display untuk heading)

## Deployment

Website di-deploy menggunakan **GitHub Pages** dan dapat diakses di:

```
https://[username].github.io/jejak-zaman/
```

## Struktur Folder

```
jejak-zaman/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── timeline.js
│   ├── map.js
│   └── scroll-effects.js
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   ├── era-portugis/
│   │   ├── era-voc/
│   │   ├── era-belanda/
│   │   └── era-jepang/
│   ├── icons/
│   └── map/
├── data/
│   └── timeline-data.json
├── docs/
│   ├── PRD.md
│   ├── FSD.md
│   ├── TECHNICAL_SPEC.md
│   └── PROMPT_GUIDE.md
└── README.md
```

## Cara Menjalankan Secara Lokal

1. Clone repository ini:
   ```bash
   git clone https://github.com/[username]/jejak-zaman.git
   ```
2. Buka folder project:
   ```bash
   cd jejak-zaman
   ```
3. Buka `index.html` di browser, atau jalankan dengan live server:
   ```bash
   npx serve .
   ```

## Referensi Materi

- Ricklefs, M.C. — *A History of Modern Indonesia Since c. 1200*
- Vlekke, Bernard H.M. — *Nusantara: A History of Indonesia*
- Kartodirdjo, Sartono — *Pengantar Sejarah Indonesia Baru*
- Lombard, Denys — *Nusa Jawa: Silang Budaya*
- Buku teks Sejarah Indonesia kelas X–XII Kurikulum Merdeka

## Lisensi

Project ini dibuat untuk keperluan tugas akademik.

---

**Dibuat oleh:** [Nama Siswa]
**Mata Pelajaran:** Sejarah
**Sekolah:** [Nama Sekolah]
**Tahun Ajaran:** 2025/2026
