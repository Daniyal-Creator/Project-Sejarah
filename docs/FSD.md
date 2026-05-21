# Functional Specification Document (FSD)
# Jejak Zaman — Timeline Dampak Penjajahan terhadap Indonesia

---

## 1. Gambaran Umum

### 1.1 Deskripsi Sistem

Jejak Zaman adalah single-page website statis yang menyajikan timeline dampak penjajahan terhadap Indonesia menggunakan scroll-driven storytelling. Website ini tidak memiliki backend; seluruh data disimpan dalam file JSON statis dan dirender secara client-side menggunakan vanilla JavaScript.

### 1.2 Arsitektur Tingkat Tinggi

```
┌─────────────────────────────────────────────────┐
│                   Browser                        │
│                                                  │
│  index.html ──→ CSS Files ──→ Render Layout     │
│       │                                          │
│       ├──→ main.js ──→ Inisialisasi App         │
│       │       ├──→ Fetch timeline-data.json      │
│       │       ├──→ Render konten dari JSON        │
│       │       └──→ Init event listeners          │
│       │                                          │
│       ├──→ scroll-effects.js ──→ GSAP + AOS     │
│       │       ├──→ ScrollTrigger setup           │
│       │       └──→ Progress bar update           │
│       │                                          │
│       ├──→ timeline.js ──→ Tab switching         │
│       │       └──→ Era section rendering         │
│       │                                          │
│       └──→ map.js ──→ Peta interaktif            │
│               ├──→ SVG click handlers            │
│               └──→ Tooltip rendering             │
│                                                  │
│  CDN: GSAP ScrollTrigger + AOS.js               │
└─────────────────────────────────────────────────┘
```

---

## 2. Spesifikasi Komponen Detail

### 2.1 Progress Bar (Komponen Global)

**Deskripsi:** Bar horizontal tipis di bagian paling atas halaman (fixed) yang menunjukkan persentase scroll halaman.

**Perilaku:**
- Posisi: `position: fixed; top: 0; left: 0; z-index: 1000`
- Tinggi: 3px
- Warna: gradient dari aksen emas (`#D4A84B`) ke aksen merah tua (`#8B1A1A`)
- Lebar awal: 0%
- Lebar berubah secara proporsional terhadap `scrollY / (documentHeight - viewportHeight) × 100%`
- Update menggunakan `requestAnimationFrame` untuk performa optimal
- Tidak muncul (opacity 0) saat posisi scroll masih di section Hero

**Pseudo-code:**
```
onScroll:
  scrollPercentage = window.scrollY / (document.body.scrollHeight - window.innerHeight)
  progressBar.style.width = scrollPercentage * 100 + '%'
  
  if scrollPercentage < 0.05:
    progressBar.style.opacity = 0
  else:
    progressBar.style.opacity = 1
```

### 2.2 Side Navigation (Dot Navigation)

**Deskripsi:** Navigasi berupa titik-titik vertikal di sisi kanan halaman yang menunjukkan section aktif dan memungkinkan navigasi cepat.

**Perilaku:**
- Posisi: `position: fixed; right: 24px; top: 50%; transform: translateY(-50%)`
- Setiap dot merepresentasikan satu section utama (Hero, Pengantar, Era 1-4, Peta, Warisan, Referensi)
- Dot aktif: ukuran lebih besar (12px) + warna emas
- Dot non-aktif: ukuran kecil (8px) + warna abu transparan
- Hover pada dot menampilkan label nama section (tooltip ke kiri)
- Klik dot melakukan smooth scroll ke section yang bersangkutan
- Section aktif ditentukan oleh Intersection Observer (threshold 0.3)
- Disembunyikan di mobile (viewport < 768px)

**Pseudo-code:**
```
sections.forEach(section =>
  observer.observe(section, { threshold: 0.3 })
)

onIntersect(entry):
  if entry.isIntersecting:
    activeDot = dots[entry.target.id]
    dots.forEach(d => d.classList.remove('active'))
    activeDot.classList.add('active')

onDotClick(sectionId):
  document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' })
```

### 2.3 Section Hero

**Deskripsi:** Layar penuh pertama yang dilihat pengunjung saat membuka website.

**Layout:**
```
┌──────────────────────────────────────────────┐
│                                              │
│                                              │
│              [Siluet Peta Indonesia]         │
│                   (SVG/CSS)                  │
│                                              │
│              JEJAK ZAMAN                     │
│     Timeline Dampak Penjajahan terhadap      │
│              Indonesia                       │
│                                              │
│          ┌──────────────────────┐            │
│          │  Mulai Perjalanan ↓  │            │
│          └──────────────────────┘            │
│                                              │
│             [Scroll indicator]               │
└──────────────────────────────────────────────┘
```

**Perilaku:**
- Full viewport height (`100vh`)
- Background: warna gelap utama (#0A0A0A)
- Elemen peta Indonesia: SVG siluet dengan opacity rendah, posisi center
- Judul: animasi fade-in + slide-up saat halaman pertama kali dimuat (durasi 1.2s, delay 0.3s)
- Subtitle: animasi fade-in, delay 0.8s
- Tombol CTA: animasi fade-in, delay 1.2s; klik melakukan smooth scroll ke section Pengantar
- Scroll indicator: animasi bounce looping di bagian bawah (chevron ke bawah)
- Parallax ringan: saat user mulai scroll, peta bergerak lebih lambat dari teks (parallax factor 0.3)

### 2.4 Section Pengantar

**Deskripsi:** Konteks singkat tentang Nusantara sebelum kedatangan penjajah.

**Layout:**
```
┌──────────────────────────────────────────────┐
│                                              │
│              Nusantara Sebelum               │
│                Penjajahan                    │
│                                              │
│  [Teks pengantar tentang kekayaan            │
│   Nusantara, jalur perdagangan rempah,       │
│   kerajaan-kerajaan besar, dan               │
│   kehidupan masyarakat]                      │
│                                              │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐│
│  │Portugis│ │  VOC   │ │Belanda │ │ Jepang ││
│  │1511-   │ │1602-   │ │1800-   │ │1942-   ││
│  │  1602  │ │  1799  │ │  1942  │ │  1945  ││
│  └────────┘ └────────┘ └────────┘ └────────┘│
│                                              │
└──────────────────────────────────────────────┘
```

**Perilaku:**
- Seluruh elemen muncul dengan animasi `fade-up` (AOS) saat di-scroll ke view
- Teks pengantar: max-width 720px, center-aligned
- Overview timeline: 4 card horizontal yang menunjukkan preview era (dengan warna aksen masing-masing)
- Card overview memiliki hover effect (slight scale up + border glow)
- Klik card overview melakukan smooth scroll ke section era yang bersangkutan

### 2.5 Section Era (×4 — Portugis, VOC, Belanda, Jepang)

**Deskripsi:** Section utama yang menampilkan dampak penjajahan per era. Ini adalah komponen yang paling kompleks dan paling penting.

**Layout:**
```
┌──────────────────────────────────────────────┐
│                                              │
│  ●───── Timeline Line (vertikal) ─────●      │
│  │                                           │
│  ◉  ERA 2: VOC (1602-1799)                  │
│  │  Vereenigde Oostindische Compagnie        │
│  │                                           │
│  │  [Ringkasan singkat era ini]              │
│  │                                           │
│  │  ┌─────────┬─────────┬─────────┬────────┐│
│  │  │ Ekonomi │ Sosial  │ Budaya  │Politik ││
│  │  └─────────┴─────────┴─────────┴────────┘│
│  │                                           │
│  │  ┌──────────────────────────────────────┐ │
│  │  │                                      │ │
│  │  │  [Konten tab yang aktif]             │ │
│  │  │                                      │ │
│  │  │  • Poin dampak 1                     │ │
│  │  │  • Poin dampak 2                     │ │
│  │  │  • Poin dampak 3                     │ │
│  │  │                                      │ │
│  │  │  ┌──────────┐  ┌──────────┐          │ │
│  │  │  │ Stat: 91 │  │ Stat:    │          │ │
│  │  │  │  tahun   │  │ 17 juta  │          │ │
│  │  │  │kekuasaan │  │  jiwa    │          │ │
│  │  │  └──────────┘  └──────────┘          │ │
│  │  │                                      │ │
│  │  └──────────────────────────────────────┘ │
│  │                                           │
│  ●                                           │
└──────────────────────────────────────────────┘
```

**Perilaku Detail:**

**Timeline Line:**
- Garis vertikal di sisi kiri (desktop) atau center (mobile)
- Warna: gradient dari emas ke abu gelap
- Di setiap titik era, terdapat circle node (diameter 16px) dengan warna aksen era
- Garis ter-animasi (stroke-dashoffset) menggunakan GSAP ScrollTrigger — garis "tergambar" saat user scroll

**Era Header:**
- Scroll-triggered: muncul dengan animasi slide-in dari kiri
- Menampilkan: nomor era, nama penjajah, periode tahun
- Warna aksen sesuai era
- Font heading: Playfair Display

**Tab Dampak:**
- 4 tombol tab horizontal: Ekonomi, Sosial, Budaya, Politik
- Tab aktif: background warna aksen era (opacity 20%), border-bottom solid warna aksen era
- Tab non-aktif: transparan, teks warna abu
- Klik tab mengubah konten yang ditampilkan di bawahnya
- Default tab saat pertama terlihat: Ekonomi
- Transisi konten: crossfade (opacity 0→1, durasi 0.3s)

**Konten Tab:**
- Teks deskriptif (150-300 kata) yang menjelaskan dampak
- 3-5 poin utama dalam format list
- 1-2 stat card (angka besar + label) jika tersedia
- Seluruh konten diambil dari `timeline-data.json`

**Pseudo-code Tab Switching:**
```
function switchTab(eraId, category):
  // Ambil semua tab button di era ini
  tabButtons = document.querySelectorAll(`#${eraId} .tab-btn`)
  tabContents = document.querySelectorAll(`#${eraId} .tab-content`)
  
  // Reset semua tab
  tabButtons.forEach(btn => btn.classList.remove('active'))
  tabContents.forEach(content => content.classList.remove('active'))
  
  // Aktifkan tab yang diklik
  activeButton = document.querySelector(`#${eraId} .tab-btn[data-category="${category}"]`)
  activeContent = document.querySelector(`#${eraId} .tab-content[data-category="${category}"]`)
  
  activeButton.classList.add('active')
  
  // Animasi crossfade
  activeContent.style.opacity = 0
  activeContent.classList.add('active')
  requestAnimationFrame(() =>
    activeContent.style.opacity = 1
  )
```

### 2.6 Section Peta Dampak

**Deskripsi:** Peta Indonesia interaktif yang menunjukkan dampak penjajahan secara geografis.

**Layout:**
```
┌──────────────────────────────────────────────┐
│                                              │
│         Peta Dampak Penjajahan               │
│   Klik wilayah untuk melihat dampaknya       │
│                                              │
│  ┌──────────────────────────────────────────┐│
│  │                                          ││
│  │   [SVG Peta Indonesia]                   ││
│  │                                          ││
│  │   Sumatera  Jawa  Kalimantan            ││
│  │                                          ││
│  │        Sulawesi  Maluku  Papua           ││
│  │                                          ││
│  │          ┌──────────────┐                ││
│  │          │  [Tooltip]   │                ││
│  │          │  Maluku:     │                ││
│  │          │  • Monopoli  │                ││
│  │          │    rempah    │                ││
│  │          │  • Hongi     │                ││
│  │          │    tochten   │                ││
│  │          └──────────────┘                ││
│  │                                          ││
│  └──────────────────────────────────────────┘│
│                                              │
└──────────────────────────────────────────────┘
```

**Perilaku:**
- Peta Indonesia dibuat menggunakan SVG dengan path per pulau/wilayah besar
- Wilayah yang dapat diklik: Sumatera, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku, Papua (7 wilayah)
- Hover pada wilayah: fill warna berubah (highlight), cursor pointer
- Klik wilayah: menampilkan panel/tooltip berisi dampak penjajahan spesifik di wilayah tersebut
- Panel tooltip berisi: nama wilayah, 3-5 poin dampak spesifik, era yang paling berdampak
- Klik di luar wilayah atau tombol close menutup tooltip
- Animasi: peta muncul dengan scroll-triggered animation

**Wilayah & Contoh Konten:**

| Wilayah | Dampak Utama |
|---------|-------------|
| Sumatera | Tanah partikelir, perkebunan tembakau Deli, eksploitasi minyak |
| Jawa | Tanam paksa, kerja rodi, pusat pemerintahan kolonial |
| Kalimantan | Pertambangan, kontrak panjang Belanda dengan sultan lokal |
| Sulawesi | Benteng Rotterdam, perlawanan Bone, perdagangan kopra |
| Bali & Nusa Tenggara | Perang Puputan, intervensi budaya, perdagangan sandalwood |
| Maluku | Monopoli rempah, Hongi tochten, pembatasan produksi |
| Papua | Eksplorasi terlambat, misionaris, dampak minimal dibanding wilayah lain |

### 2.7 Section Warisan & Refleksi

**Deskripsi:** Bagian penutup yang menghubungkan masa penjajahan dengan kondisi Indonesia saat ini.

**Konten:**
- Dampak positif yang tidak disengaja (infrastruktur, sistem pendidikan, bahasa serapan)
- Dampak negatif yang masih terasa (ketimpangan ekonomi, trauma kolektif, sistem birokrasi)
- Pesan reflektif tentang pentingnya belajar dari sejarah
- Kutipan inspiratif dari tokoh kemerdekaan

**Perilaku:**
- Setiap poin muncul satu per satu dengan animasi scroll-triggered
- Desain visual yang berbeda dari section lain (lebih "terang", warna emas lebih dominan) untuk menandakan transisi dari masa gelap ke era kemerdekaan

### 2.8 Section Sumber & Referensi

**Deskripsi:** Daftar pustaka yang rapi.

**Perilaku:**
- Menampilkan referensi dalam format standar bibliografi
- Referensi online memiliki link yang bisa diklik (target _blank)
- Layout sederhana, tanpa animasi berlebihan

### 2.9 Tombol Kembali ke Atas

**Perilaku:**
- Posisi: fixed, bottom-right (bottom: 32px, right: 32px)
- Muncul saat scroll lebih dari 50% halaman (animasi fade-in)
- Tersembunyi saat di bagian atas halaman
- Klik: smooth scroll ke bagian paling atas (Hero section)
- Desain: lingkaran 48px, background emas transparan, ikon chevron up
- Di mobile: posisi disesuaikan agar tidak mengganggu konten (bottom: 24px, right: 16px)

---

## 3. Alur Data (Data Flow)

```
timeline-data.json
       │
       ▼
  main.js (fetch)
       │
       ├──→ Render Hero Section (hardcoded HTML)
       │
       ├──→ Render Pengantar (dari JSON: introduction)
       │
       ├──→ Render Era Sections (loop 4 era dari JSON)
       │    └──→ Untuk setiap era:
       │         ├── Render header (nama, periode)
       │         ├── Render 4 tab buttons
       │         └── Render konten tab default (Ekonomi)
       │              └── switchTab() dipanggil saat user klik tab lain
       │
       ├──→ Render Peta (SVG + data regional dari JSON)
       │    └──→ Klik wilayah → ambil data dari JSON → render tooltip
       │
       ├──→ Render Warisan (dari JSON: legacy)
       │
       └──→ Render Referensi (dari JSON: references)

Setelah semua konten di-render:
       │
       ├──→ scroll-effects.js: inisialisasi GSAP ScrollTrigger + AOS
       ├──→ timeline.js: setup event listeners untuk tab
       └──→ map.js: setup event listeners untuk peta
```

---

## 4. Penanganan Error

| Skenario | Penanganan |
|----------|------------|
| Gagal fetch `timeline-data.json` | Tampilkan pesan error yang user-friendly, fallback ke konten kosong |
| GSAP CDN gagal dimuat | Konten tetap tampil tanpa animasi; gunakan `DOMContentLoaded` sebagai fallback |
| AOS CDN gagal dimuat | Semua elemen muncul tanpa animasi (default visible) |
| Browser tidak mendukung Intersection Observer | Gunakan polyfill atau fallback: semua dot navigasi aktif |
| JavaScript disabled | Konten HTML statis tetap bisa dibaca (progressive enhancement) |
| Viewport terlalu kecil (< 320px) | Minimum supported width: 320px; konten tidak terpotong |

---

## 5. Interaksi Responsif

### 5.1 Breakpoints

| Breakpoint | Viewport | Perubahan Layout |
|------------|----------|-----------------|
| Desktop Large | ≥ 1200px | Layout penuh, side navigation visible, peta ukuran besar |
| Desktop | 1024-1199px | Layout penuh, side navigation visible |
| Tablet | 768-1023px | Side navigation hidden, tab dampak tetap horizontal, peta ukuran medium |
| Mobile | 375-767px | Single column, tab dampak bisa di-scroll horizontal, peta full-width, timeline line di center |

### 5.2 Perubahan Spesifik per Breakpoint

**Mobile (< 768px):**
- Hero: ukuran font judul lebih kecil (32px), padding dikurangi
- Tab dampak: horizontal scroll jika tidak muat
- Timeline line: berpindah dari sisi kiri ke center
- Peta: full-width, tooltip muncul sebagai bottom sheet bukan floating tooltip
- Side navigation (dots): disembunyikan
- Section padding: dikurangi ke 60px vertikal

**Tablet (768-1023px):**
- Layout mirip desktop tapi tanpa side navigation
- Peta: ukuran medium, tooltip tetap floating

---

## 6. Aksesibilitas

### 6.1 Keyboard Navigation

| Aksi | Key |
|------|-----|
| Navigasi antar tab dampak | Arrow Left / Arrow Right |
| Aktivasi tab | Enter / Space |
| Tutup tooltip peta | Escape |
| Skip ke konten utama | Tab (skip link di paling atas) |

### 6.2 ARIA Attributes

```html
<!-- Tab dampak -->
<div role="tablist" aria-label="Kategori dampak penjajahan">
  <button role="tab" aria-selected="true" aria-controls="panel-ekonomi">Ekonomi</button>
  <button role="tab" aria-selected="false" aria-controls="panel-sosial">Sosial</button>
  ...
</div>
<div role="tabpanel" id="panel-ekonomi" aria-labelledby="tab-ekonomi">
  ...
</div>

<!-- Peta -->
<svg role="img" aria-label="Peta interaktif dampak penjajahan di Indonesia">
  <path role="button" aria-label="Wilayah Maluku — klik untuk detail dampak" tabindex="0" />
</svg>

<!-- Progress bar -->
<div role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100" aria-label="Progress membaca timeline">
</div>
```

### 6.3 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
  
  .parallax-element {
    transform: none !important;
  }
}
```

---

## 7. Performa

### 7.1 Strategi Optimasi

| Area | Strategi |
|------|----------|
| Gambar | Gunakan format WebP, lazy loading dengan `loading="lazy"`, srcset untuk resolusi berbeda |
| Animasi | Gunakan `will-change: transform, opacity` hanya pada elemen yang akan di-animasikan; batasi concurrent animation |
| CSS | Minify CSS, gunakan CSS custom properties untuk konsistensi, hindari selector yang terlalu dalam |
| JavaScript | Defer loading script non-kritikal, gunakan event delegation, debounce scroll handler |
| Font | Preload font utama (Inter 400, 500, 600; Playfair Display 700), `font-display: swap` |
| CDN | GSAP dan AOS dimuat dari CDN reliable (cdnjs/jsdelivr) dengan fallback |

### 7.2 Loading Priority

```
1. Critical CSS (inline di <head>)
2. HTML konten Hero section
3. Google Fonts (preload)
4. style.css
5. GSAP + AOS (defer)
6. main.js (defer) → fetch timeline-data.json
7. Gambar (lazy load saat mendekati viewport)
```
