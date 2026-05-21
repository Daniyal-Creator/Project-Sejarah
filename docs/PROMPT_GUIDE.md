# Panduan Prompt untuk Vibe Coding / AI Agent
# Jejak Zaman — Timeline Dampak Penjajahan terhadap Indonesia

---

## Cara Menggunakan File Ini

File ini berisi prompt siap pakai yang bisa kamu copy-paste ke AI coding agent (Claude, Cursor, Windsurf, Bolt, v0, dll) untuk membangun website Jejak Zaman secara bertahap. Setiap prompt dirancang agar AI menghasilkan kode yang konsisten dengan arsitektur yang sudah direncanakan.

### Tips Penggunaan

1. **Berikan konteks dulu.** Sebelum mulai, upload atau paste file PRD.md, FSD.md, dan TECHNICAL_SPEC.md ke AI agent sebagai konteks.
2. **Jalankan prompt secara berurutan** dari Fase 1 sampai Fase 9.
3. **Review setiap output** sebelum lanjut ke fase berikutnya.
4. **Jangan skip fase.** Setiap prompt bergantung pada hasil fase sebelumnya.
5. **Iterasi jika perlu.** Jika output tidak sesuai, minta AI untuk revisi bagian tertentu saja.

---

## Prompt 0: Setup Konteks Awal

> Saya sedang membangun website bernama "Jejak Zaman" — sebuah single-page website interaktif tentang timeline dampak penjajahan terhadap Indonesia. Website ini menggunakan scroll-driven storytelling dengan desain modern minimalis bertema gelap.
>
> Tech stack: HTML5, CSS3, Vanilla JavaScript (ES6+), GSAP ScrollTrigger (CDN), AOS.js (CDN). Deploy di GitHub Pages (static, tanpa build step).
>
> Berikut dokumen lengkap project-nya:
> - [paste/upload PRD.md]
> - [paste/upload FSD.md]
> - [paste/upload TECHNICAL_SPEC.md]
>
> Tolong pelajari semua dokumen ini. Kita akan membangun website ini secara bertahap, fase per fase. Konfirmasi bahwa kamu sudah memahami arsitektur, struktur file, dan spesifikasi desainnya.

---

## Fase 1: Setup Project & Struktur File

> Berdasarkan TECHNICAL_SPEC.md, buatkan struktur file project lengkap:
>
> 1. `index.html` — Buat kerangka HTML lengkap dengan:
>    - Semua meta tags, preconnect fonts, CSS links, dan script tags sesuai spesifikasi
>    - Struktur section semantik dengan id untuk: hero, introduction, timeline-container (nanti diisi oleh JS), map-section, legacy, references
>    - Progress bar div di paling atas (fixed)
>    - Side navigation (dot nav) di sisi kanan
>    - Tombol back-to-top
>    - Konten Hero section langsung di HTML (tidak dari JSON): judul "Jejak Zaman", subtitle, tombol CTA, scroll indicator
>    - File .nojekyll (kosong)
>    - File .gitignore sesuai spesifikasi
>
> 2. CSS Custom Properties di `css/style.css` — Semua variabel warna, font, spacing, z-index sesuai TECHNICAL_SPEC
>
> 3. File `css/animations.css` kosong (placeholder dengan komentar struktur)
> 4. File `css/responsive.css` kosong (placeholder dengan breakpoint comments)
> 5. File JS kosong dengan namespace object pattern: `main.js`, `timeline.js`, `scroll-effects.js`, `map.js`
>
> Pastikan semua path relatif benar untuk GitHub Pages deployment.

---

## Fase 2: Hero Section & Base Styling

> Sekarang kerjakan Hero section dan base styling.
>
> Di `css/style.css`, tambahkan:
> - CSS reset minimal (box-sizing, margin 0, smooth scroll)
> - Base typography: Inter untuk body (400, 16px, line-height 1.7, warna krem #F5F0E8), Playfair Display untuk heading
> - Base body: background #0A0A0A, overflow-x hidden
> - Container class: max-width 1200px, auto margin, padding 0 24px
> - Text container: max-width 720px
>
> Styling Hero section:
> - Full viewport height (100vh), flex center
> - Background: #0A0A0A
> - Elemen visual: siluet peta Indonesia menggunakan CSS clip-path atau SVG sederhana, opacity rendah (0.05-0.1), ukuran besar sebagai background element
> - Judul "JEJAK ZAMAN": Playfair Display, 64px desktop / 36px mobile, font-weight 700, warna krem, letter-spacing 0.05em
> - Subtitle: Inter, 18px, warna secondary (#A0998C)
> - Tombol CTA "Mulai Perjalanan": border 1px solid warna emas, background transparan, padding 16px 32px, hover effect (background emas, teks gelap), transition 0.3s
> - Scroll indicator: chevron down icon, animasi bounce infinite
>
> Di `css/animations.css`, tambahkan:
> - @keyframes fadeInUp (opacity 0→1, translateY 30px→0)
> - @keyframes bounce (translateY 0→-10px→0)
> - Class .animate-fade-in-up dengan timing berbeda (delay 0.3s, 0.6s, 0.9s, 1.2s)
> - prefers-reduced-motion media query yang disable semua animasi
>
> Pastikan hero section terlihat menarik, dramatis, dan cinematic.

---

## Fase 3: Data JSON & Konten Sejarah

> Buatkan file `data/timeline-data.json` lengkap dengan konten sejarah yang akurat.
>
> Ikuti schema yang ada di TECHNICAL_SPEC.md bagian "Struktur Data JSON".
>
> Isi konten berikut dengan informasi yang akurat secara sejarah (ambil dari pengetahuanmu tentang sejarah Indonesia):
>
> 1. **Introduction**: Paragraf tentang Nusantara sebelum penjajahan (200-300 kata), kekayaan rempah, kerajaan-kerajaan besar (Sriwijaya, Majapahit, Mataram), jalur perdagangan
>
> 2. **Era Portugis & Spanyol (1511-1602)**: 4 dampak (ekonomi, sosial, budaya, politik), masing-masing 150-250 kata + 3-5 key points + 1-2 stats
>
> 3. **Era VOC (1602-1799)**: 4 dampak, detail tentang monopoli dagang, Hongi tochten, kerja paksa, perkebunan, Jan Pieterszoon Coen
>
> 4. **Era Kolonial Belanda (1800-1942)**: 4 dampak, detail tentang tanam paksa (Cultuurstelsel), Politik Etis, kerja rodi, stratifikasi sosial, organisasi pergerakan nasional
>
> 5. **Era Jepang (1942-1945)**: 4 dampak, detail tentang romusha, jugun ianfu, propaganda kemerdekaan, PETA/Heiho, penderitaan rakyat
>
> 6. **Regional Impacts** untuk 7 wilayah: Sumatera, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku, Papua — masing-masing 4-5 poin dampak spesifik daerah
>
> 7. **Legacy**: 5-6 dampak yang masih terasa hingga kini (positif dan negatif), plus closing message yang inspiratif
>
> 8. **References**: Minimal 5 referensi akademik yang valid
>
> Pastikan semua konten dalam Bahasa Indonesia yang baik dan benar, serta akurat secara historis.

---

## Fase 4: Timeline Rendering (Era Sections)

> Sekarang implementasikan rendering timeline — bagian inti website.
>
> Di `js/main.js`:
> - Implementasikan App.init(): fetch data/timeline-data.json, lalu panggil modul render
> - Implementasikan App.renderIntroduction(): render section pengantar dari data JSON
> - Error handling: jika fetch gagal, tampilkan pesan error yang user-friendly
>
> Di `js/timeline.js`:
> - Implementasikan Timeline.render(eras): loop setiap era, generate HTML, dan inject ke #timeline-container
> - HTML yang di-generate harus sesuai FSD section 2.5:
>   - Garis timeline vertikal di sisi kiri dengan circle node per era
>   - Era header: nomor era, nama, periode, dengan warna aksen sesuai era
>   - Tab group dengan 4 tab: Ekonomi, Sosial, Budaya, Politik (pakai role="tablist" dan ARIA)
>   - Tab panels dengan konten: paragraf deskriptif + key points dalam list + stat cards
>   - Default active tab: Ekonomi
> - Implementasikan Timeline.initTabs(): event listener untuk tab switching dengan crossfade animation
> - Keyboard support: Arrow Left/Right untuk navigasi tab, Enter/Space untuk aktivasi
>
> Di `css/style.css`, tambahkan styling:
> - .timeline-line: garis vertikal (width 2px, warna border transparan)
> - .era-section: padding section, margin antar era
> - .era-node: circle 16px pada garis timeline, warna sesuai era
> - .era-header: font Playfair Display, warna aksen era
> - .tab-group: flex horizontal, border-bottom
> - .tab-btn: padding 12px 24px, border-bottom 2px transparent, hover & active states
> - .tab-btn.active: border-bottom warna aksen era, background rgba era 10%
> - .tab-panel: hidden by default, .tab-panel.active visible
> - .stat-card: background elevated, border radius, font besar untuk angka (Playfair Display 48px)
>
> Pastikan setiap era memiliki identitas visual yang jelas melalui warna aksennya.

---

## Fase 5: Scroll Animations (GSAP + AOS)

> Implementasikan semua scroll animations sesuai FSD section 2.
>
> Di `js/scroll-effects.js`:
>
> 1. **AOS init**: durasi 800ms, easing ease-out-cubic, once true, offset 100
>
> 2. **Progress bar**: scroll listener dengan requestAnimationFrame, update width progressively, hide saat di hero (opacity 0)
>
> 3. **GSAP ScrollTrigger animations**:
>    - Hero parallax: background element bergerak 30% lebih lambat (scrub)
>    - Timeline line drawing: stroke-dashoffset animasi dari full ke 0 (scrub, sepanjang timeline)
>    - Era headers: slide-in dari kiri (x: -60, opacity: 0), trigger saat section masuk 75% viewport
>    - Era content: fade up (y: 40, opacity: 0), stagger 0.2s antar child elements
>    - Introduction section: fade up untuk heading dan paragraf
>    - Legacy section: setiap card muncul satu per satu (stagger)
>
> 4. **Side navigation active state**: Intersection Observer pada setiap section (threshold 0.3), update dot aktif
>
> 5. **Back to top button**: muncul (opacity 0→1) saat scroll > 50%, hidden di atas
>
> Di `css/style.css`, tambahkan:
> - .progress-bar: fixed top, height 3px, gradient emas ke merah, z-index 1000, transition width
> - .side-nav: fixed right 24px, top 50%, transform translateY(-50%), z-index 900
> - .side-nav-dot: width 8px default, 12px active, transition, tooltip on hover
> - .back-to-top: fixed bottom-right, circular button 48px, background emas transparan
>
> Tambahkan di semua elemen HTML yang perlu AOS: data-aos="fade-up", data-aos-delay sesuai urutan.
>
> Pastikan ada fallback jika GSAP/AOS gagal load — konten harus tetap visible tanpa animasi.

---

## Fase 6: Peta Interaktif Indonesia

> Implementasikan peta interaktif Indonesia.
>
> 1. Buat SVG peta Indonesia di `assets/map/indonesia.svg` atau inline di HTML:
>    - Buat path sederhana (simplified) untuk 7 wilayah besar: Sumatera, Jawa, Kalimantan, Sulawesi, Bali & Nusa Tenggara, Maluku, Papua
>    - Setiap path memiliki id: map-sumatera, map-jawa, dll
>    - Viewbox yang proporsional, fill default warna abu gelap (#1E1E1E)
>    - Stroke warna border tipis
>
> 2. Di `js/map.js`:
>    - MapSection.render(): attach data attributes ke SVG paths
>    - MapSection.initClickHandlers(): event delegation pada container peta
>    - Click handler: highlight wilayah (fill berubah ke warna emas transparan) + tampilkan tooltip panel
>    - Tooltip panel: posisi di samping peta (desktop) atau bottom sheet (mobile)
>    - Konten tooltip dari data JSON: nama wilayah, list dampak, era utama
>    - Close tooltip: klik di luar, klik tombol close, atau tekan Escape
>    - Keyboard support: Enter/Space untuk buka tooltip, Escape untuk tutup
>
> 3. Di `css/style.css`:
>    - #interactive-map path: fill #1E1E1E, cursor pointer, transition fill 0.3s
>    - #interactive-map path:hover: fill rgba(212, 168, 75, 0.3)
>    - .region-active: fill rgba(212, 168, 75, 0.5)
>    - .map-tooltip: background #141414, border 1px solid border color, padding, border-radius, opacity transition
>    - .map-tooltip.visible: opacity 1, pointer-events auto
>
> Pastikan peta terlihat bagus dan proporsional di layar. Path SVG tidak perlu sangat detail — bentuk simplified yang recognizable sudah cukup.

---

## Fase 7: Section Warisan, Referensi & Konten Sisa

> Implementasikan section-section terakhir dan pastikan semua konten terhubung.
>
> 1. **Section Warisan & Refleksi** (di main.js → App.renderLegacy):
>    - Render dari data JSON (legacy object)
>    - Heading "Warisan yang Masih Terasa"
>    - Card grid (2 kolom desktop, 1 kolom mobile) untuk setiap modern_impact
>    - Setiap card: icon (berdasarkan type), judul, deskripsi
>    - Negative impacts: aksen merah tua subtle
>    - Neutral/positive impacts: aksen emas subtle
>    - Closing message: teks besar (24px Playfair), center-aligned, padding ekstra, warna emas
>    - Desain lebih "terang" dari section sebelumnya — background sedikit lebih light (#1A1A1A)
>    - AOS animations: fade-up dengan stagger
>
> 2. **Section Referensi** (di main.js → App.renderReferences):
>    - Heading "Sumber & Referensi"
>    - List referensi dalam format bibliografi standar
>    - Referensi dengan URL: buat sebagai link (target _blank, rel noopener)
>    - Styling minimal, clean
>
> 3. **Footer**:
>    - Teks: "Jejak Zaman — Dibuat sebagai tugas Sejarah | © 2026"
>    - Font kecil, center, warna muted
>
> 4. **Final wiring di main.js**:
>    - Pastikan urutan render benar: introduction → timeline → map → legacy → references
>    - Pastikan ScrollEffects.init() dipanggil SETELAH semua konten ter-render
>    - Pastikan smooth scroll untuk semua anchor links (#section-id)

---

## Fase 8: Responsive Design

> Implementasikan responsive design di `css/responsive.css`.
>
> Breakpoints yang harus di-handle:
>
> 1. **Tablet (max-width: 1023px)**:
>    - Side navigation: display none
>    - Section padding: kurangi 20%
>    - Era header font size: turun 1 step
>    - Peta: width 100%, height auto
>    - Warisan card grid: tetap 2 kolom
>
> 2. **Mobile (max-width: 767px)**:
>    - Hero judul: 36px (dari 64px)
>    - Hero subtitle: 16px
>    - Section padding: 60px vertical
>    - Tab group: horizontal scroll (overflow-x auto, -webkit-overflow-scrolling touch), flex-wrap nowrap
>    - Tab button: min-width fit-content, white-space nowrap
>    - Timeline line: pindah ke center (bukan kiri)
>    - Era node: center-aligned
>    - Stat cards: 1 kolom
>    - Warisan cards: 1 kolom
>    - Peta tooltip: tampil sebagai bottom sheet (fixed bottom, full width) bukan floating tooltip
>    - Back to top button: bottom 24px, right 16px
>    - Container padding: 0 16px
>    - Font body: 15px
>
> 3. **Small mobile (max-width: 374px)**:
>    - Hero judul: 28px
>    - Tab button: font 13px, padding dikurangi
>    - Stat value: 36px (dari 48px)
>
> Pastikan:
> - Tidak ada horizontal overflow di breakpoint manapun
> - Teks tetap readable di semua ukuran
> - Touch targets minimal 44px × 44px (tab buttons, peta regions, back to top)
> - Peta masih bisa diklik di mobile (regions cukup besar)

---

## Fase 9: Polish, Testing & Deploy

> Lakukan final polish dan persiapan deploy.
>
> 1. **Visual Polish**:
>    - Review semua spacing — apakah sudah konsisten dan cukup breathing room?
>    - Review transisi antar section — apakah ada yang terlalu abrupt?
>    - Pastikan warna aksen era konsisten di semua komponen (tab, node, header, stat card border)
>    - Tambahkan subtle hover effects di semua interactive elements
>    - Review dark background — pastikan tidak ada area yang terlalu "kosong"
>
> 2. **Performance**:
>    - Pastikan semua gambar (jika ada) menggunakan loading="lazy"
>    - Pastikan script menggunakan defer
>    - Pastikan CSS critical (hero section) di-load pertama
>    - Pastikan tidak ada layout shift saat konten di-render
>    - Test: apakah animasi smooth di mobile Chrome?
>
> 3. **Cross-browser check**:
>    - Test di Chrome, Firefox, Safari (jika ada), Edge
>    - Pastikan CSS custom properties fallback jika perlu
>    - Pastikan GSAP dan AOS berjalan di semua browser
>
> 4. **Accessibility final check**:
>    - Tab navigation: bisa cycle semua interactive elements dengan keyboard
>    - Focus visible pada semua focusable elements
>    - ARIA attributes lengkap di tabs dan peta
>    - Alt text pada semua gambar
>    - Skip to content link di paling atas
>
> 5. **Konten review**:
>    - Cek typo di semua teks
>    - Cek akurasi historis semua fakta dan tanggal
>    - Pastikan semua 16 konten dampak (4 era × 4 aspek) terisi
>
> 6. **GitHub Pages deploy**:
>    - Pastikan file .nojekyll ada
>    - Semua path menggunakan relative (./css/, ./js/, ./data/, ./assets/)
>    - Tidak ada hardcoded localhost URL
>    - Test: buka index.html langsung dari file system, apakah semua berfungsi?
>    - Commit, push, dan verifikasi website live di https://[username].github.io/jejak-zaman/

---

## Prompt Bonus: Debugging & Iterasi

### Jika animasi lag:

> Animasi scroll di website Jejak Zaman terasa lag/janky, terutama di mobile. Tolong optimasi:
> 1. Kurangi jumlah elemen yang di-observe oleh ScrollTrigger
> 2. Gunakan will-change hanya pada elemen yang sedang di-animasikan
> 3. Pastikan semua scroll handlers menggunakan requestAnimationFrame
> 4. Pertimbangkan untuk disable AOS di mobile dan hanya gunakan GSAP
> 5. Periksa apakah ada forced reflow/layout thrashing

### Jika peta tidak responsif:

> Peta SVG Indonesia di section peta tidak responsif dengan baik di mobile — wilayah terlalu kecil untuk di-tap. Tolong:
> 1. Tambahkan fitur zoom pada peta (pinch-to-zoom atau tombol +/-)
> 2. Atau, di mobile, ubah dari SVG map ke list selectable wilayah (dropdown atau card grid)
> 3. Pastikan touch target minimal 44px × 44px

### Jika ingin menambah konten:

> Saya ingin menambahkan konten baru ke timeline. Tolong update data/timeline-data.json dengan informasi berikut: [deskripsikan konten baru]. Pastikan formatnya konsisten dengan schema yang sudah ada.

### Jika ingin mengubah desain:

> Saya ingin mengubah tampilan [bagian tertentu] website Jejak Zaman. Perubahan yang saya inginkan: [deskripsikan perubahan]. Tolong update CSS dan HTML yang relevan, pastikan tetap konsisten dengan design system yang sudah ada (dark theme, warna krem/emas/merah tua).

---

## Catatan Penting

- **Selalu test secara lokal** sebelum push ke GitHub Pages
- **Commit sering** dengan pesan yang jelas (misal: "feat: add era VOC tab content")
- **Jangan edit langsung di GitHub** — selalu edit lokal lalu push
- **Backup file JSON** — ini satu-satunya sumber konten; jika hilang, konten harus ditulis ulang
- **Jika menggunakan Cursor/Windsurf**: buka folder project sebagai workspace, AI akan punya konteks penuh terhadap semua file
- **Jika menggunakan Claude/ChatGPT web**: paste file yang relevan di awal percakapan baru
