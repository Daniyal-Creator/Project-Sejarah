# Technical Specification
# Jejak Zaman — Timeline Dampak Penjajahan terhadap Indonesia

---

## 1. Tech Stack

| Layer | Teknologi | Versi | Sumber |
|-------|-----------|-------|--------|
| Markup | HTML5 | - | Native |
| Styling | CSS3 (Custom Properties, Grid, Flexbox) | - | Native |
| Logic | Vanilla JavaScript (ES6+) | - | Native |
| Scroll Animation | GSAP + ScrollTrigger | 3.12+ | CDN (cdnjs) |
| Scroll Reveal | AOS.js | 2.3.4 | CDN (cdnjs) |
| Font Heading | Playfair Display | Variable | Google Fonts |
| Font Body | Inter | Variable | Google Fonts |
| Hosting | GitHub Pages | - | GitHub |
| Version Control | Git + GitHub | - | GitHub |

### 1.1 CDN URLs

```html
<!-- Google Fonts -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">

<!-- AOS.js CSS -->
<link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet">

<!-- GSAP + ScrollTrigger -->
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>

<!-- AOS.js -->
<script defer src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
```

---

## 2. Struktur File Project

```
jejak-zaman/
│
├── index.html                    # Halaman utama (single page)
│
├── css/
│   ├── style.css                 # Styling utama (layout, tipografi, warna)
│   ├── animations.css            # Keyframes & transition definitions
│   └── responsive.css            # Media queries untuk semua breakpoints
│
├── js/
│   ├── main.js                   # Entry point: fetch data, init app, orchestrate modules
│   ├── timeline.js               # Render era sections + tab switching logic
│   ├── map.js                    # SVG peta Indonesia: click handlers, tooltip
│   └── scroll-effects.js         # GSAP ScrollTrigger setup, AOS init, progress bar
│
├── assets/
│   ├── images/
│   │   ├── hero/                 # Background/visual untuk hero section
│   │   ├── era-portugis/         # Gambar pendukung era Portugis
│   │   ├── era-voc/              # Gambar pendukung era VOC
│   │   ├── era-belanda/          # Gambar pendukung era Kolonial Belanda
│   │   └── era-jepang/           # Gambar pendukung era Jepang
│   ├── icons/                    # Icon SVG (tab icons, UI icons)
│   └── map/
│       └── indonesia.svg         # SVG peta Indonesia (path per wilayah)
│
├── data/
│   └── timeline-data.json        # Seluruh konten dinamis website
│
├── docs/
│   ├── PRD.md
│   ├── FSD.md
│   ├── TECHNICAL_SPEC.md
│   └── PROMPT_GUIDE.md
│
├── .gitignore
├── .nojekyll                     # Agar GitHub Pages tidak proses Jekyll
└── README.md
```

---

## 3. Arsitektur CSS

### 3.1 CSS Custom Properties (style.css)

```css
:root {
  /* === Warna Utama === */
  --color-bg-primary: #0A0A0A;
  --color-bg-secondary: #141414;
  --color-bg-elevated: #1E1E1E;
  --color-text-primary: #F5F0E8;
  --color-text-secondary: #A0998C;
  --color-text-muted: #6B665C;
  --color-accent-gold: #D4A84B;
  --color-accent-red: #8B1A1A;
  --color-border: rgba(245, 240, 232, 0.1);

  /* === Warna Per Era === */
  --color-era-portugis: #2563EB;
  --color-era-voc: #166534;
  --color-era-belanda: #C2710C;
  --color-era-jepang: #B91C1C;

  /* === Tipografi === */
  --font-heading: 'Playfair Display', Georgia, serif;
  --font-body: 'Inter', -apple-system, sans-serif;

  /* === Spacing === */
  --section-padding-y: 100px;
  --section-padding-y-mobile: 60px;
  --content-max-width: 1200px;
  --text-max-width: 720px;

  /* === Transitions === */
  --transition-fast: 0.2s ease;
  --transition-normal: 0.3s ease;
  --transition-slow: 0.6s ease;

  /* === Z-index Scale === */
  --z-progress-bar: 1000;
  --z-side-nav: 900;
  --z-back-to-top: 800;
  --z-tooltip: 700;
  --z-header: 600;
}
```

### 3.2 Organisasi File CSS

**style.css** — Tanggung jawab:
- Reset & base styles
- CSS Custom Properties
- Layout containers & grid systems
- Tipografi (heading styles, body styles)
- Komponen: progress bar, side nav, buttons, tabs, cards, stat cards, tooltip
- Section-specific styles (hero, pengantar, era, peta, warisan, referensi)
- Utility classes

**animations.css** — Tanggung jawab:
- `@keyframes` definitions (fade-in, slide-up, bounce, pulse, draw-line)
- AOS custom animation overrides
- Transition property definitions
- `prefers-reduced-motion` override

**responsive.css** — Tanggung jawab:
- Breakpoint: tablet (max-width: 1023px)
- Breakpoint: mobile (max-width: 767px)
- Breakpoint: small mobile (max-width: 374px)
- Font size adjustments per breakpoint
- Layout reflow rules
- Hidden elements per breakpoint

---

## 4. Arsitektur JavaScript

### 4.1 Module Overview

Semua file JS menggunakan vanilla ES6. Tidak ada bundler, tidak ada import/export (karena harus kompatibel dengan GitHub Pages tanpa build step). Gunakan pola IIFE atau object namespace.

### 4.2 main.js — Entry Point

```javascript
// main.js — Entry Point
// Tanggung jawab: fetch data, init semua modul, error handling global

const App = {
  data: null,

  async init() {
    try {
      // 1. Fetch data
      this.data = await this.fetchData();

      // 2. Render konten dari data
      Timeline.render(this.data.eras);
      MapSection.render(this.data.regional_impacts);
      this.renderIntroduction(this.data.introduction);
      this.renderLegacy(this.data.legacy);
      this.renderReferences(this.data.references);

      // 3. Init interaktivitas
      Timeline.initTabs();
      MapSection.initClickHandlers();
      ScrollEffects.init();

      // 4. Init navigasi global
      this.initProgressBar();
      this.initSideNav();
      this.initBackToTop();
      this.initSmoothScroll();

    } catch (error) {
      console.error('Gagal menginisialisasi aplikasi:', error);
      this.showErrorState();
    }
  },

  async fetchData() {
    const response = await fetch('./data/timeline-data.json');
    if (!response.ok) throw new Error('Gagal memuat data timeline');
    return response.json();
  },

  // ... method lainnya
};

document.addEventListener('DOMContentLoaded', () => App.init());
```

### 4.3 timeline.js — Era Sections & Tabs

```javascript
// timeline.js
// Tanggung jawab: render section era, tab switching, konten dampak

const Timeline = {
  render(eras) {
    const container = document.getElementById('timeline-container');
    eras.forEach((era, index) => {
      container.innerHTML += this.createEraHTML(era, index);
    });
  },

  createEraHTML(era, index) {
    // Generate HTML untuk satu section era
    // Include: header, tab buttons, tab panels, stat cards
    // Return HTML string
  },

  initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const eraId = e.target.closest('.era-section').id;
        const category = e.target.dataset.category;
        this.switchTab(eraId, category);
      });
    });
  },

  switchTab(eraId, category) {
    const section = document.getElementById(eraId);

    // Deactivate all tabs in this era
    section.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    section.querySelectorAll('.tab-panel').forEach(p => {
      p.classList.remove('active');
      p.hidden = true;
    });

    // Activate selected tab
    const activeBtn = section.querySelector(`.tab-btn[data-category="${category}"]`);
    const activePanel = section.querySelector(`.tab-panel[data-category="${category}"]`);

    activeBtn.classList.add('active');
    activeBtn.setAttribute('aria-selected', 'true');
    activePanel.classList.add('active');
    activePanel.hidden = false;

    // Crossfade animation
    activePanel.style.opacity = '0';
    requestAnimationFrame(() => {
      activePanel.style.transition = 'opacity 0.3s ease';
      activePanel.style.opacity = '1';
    });
  }
};
```

### 4.4 scroll-effects.js — Animasi & Progress

```javascript
// scroll-effects.js
// Tanggung jawab: GSAP ScrollTrigger, AOS init, progress bar

const ScrollEffects = {
  init() {
    this.initAOS();
    this.initGSAP();
    this.initProgressBar();
  },

  initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,            // Animasi hanya sekali
        offset: 100,           // Jarak trigger dari viewport bawah
        disable: 'mobile'      // Opsional: disable di mobile untuk performa
      });
    }
  },

  initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Timeline line drawing animation
    gsap.utils.toArray('.timeline-line').forEach(line => {
      gsap.fromTo(line,
        { strokeDashoffset: line.getTotalLength() },
        {
          strokeDashoffset: 0,
          scrollTrigger: {
            trigger: line,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1
          }
        }
      );
    });

    // Era section entry animations
    gsap.utils.toArray('.era-section').forEach(section => {
      gsap.from(section.querySelector('.era-header'), {
        x: -60,
        opacity: 0,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          toggleActions: 'play none none none'
        }
      });
    });

    // Hero parallax
    gsap.to('.hero-bg', {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });
  },

  initProgressBar() {
    const progressBar = document.getElementById('progress-bar');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight = document.body.scrollHeight - window.innerHeight;
          const scrollPercent = (scrollTop / docHeight) * 100;

          progressBar.style.width = scrollPercent + '%';
          progressBar.style.opacity = scrollPercent > 2 ? '1' : '0';

          ticking = false;
        });
        ticking = true;
      }
    });
  }
};
```

### 4.5 map.js — Peta Interaktif

```javascript
// map.js
// Tanggung jawab: SVG map click handlers, tooltip rendering

const MapSection = {
  activeRegion: null,

  render(regionalData) {
    // Peta SVG sudah ada di HTML (inline atau loaded)
    // Method ini menambahkan data attributes ke path SVG
    regionalData.forEach(region => {
      const path = document.querySelector(`#map-${region.id}`);
      if (path) {
        path.dataset.region = region.id;
        path.setAttribute('role', 'button');
        path.setAttribute('tabindex', '0');
        path.setAttribute('aria-label', `Wilayah ${region.name} — klik untuk detail dampak`);
      }
    });
  },

  initClickHandlers() {
    const mapContainer = document.getElementById('interactive-map');
    if (!mapContainer) return;

    // Event delegation pada container peta
    mapContainer.addEventListener('click', (e) => {
      const region = e.target.closest('[data-region]');
      if (region) {
        this.showTooltip(region.dataset.region);
      } else {
        this.hideTooltip();
      }
    });

    // Keyboard support
    mapContainer.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const region = e.target.closest('[data-region]');
        if (region) {
          e.preventDefault();
          this.showTooltip(region.dataset.region);
        }
      }
      if (e.key === 'Escape') {
        this.hideTooltip();
      }
    });
  },

  showTooltip(regionId) {
    const data = App.data.regional_impacts.find(r => r.id === regionId);
    if (!data) return;

    // Highlight active region
    if (this.activeRegion) {
      document.querySelector(`#map-${this.activeRegion}`)
        .classList.remove('region-active');
    }
    document.querySelector(`#map-${regionId}`).classList.add('region-active');
    this.activeRegion = regionId;

    // Render tooltip content
    const tooltip = document.getElementById('map-tooltip');
    tooltip.innerHTML = this.createTooltipHTML(data);
    tooltip.classList.add('visible');
  },

  hideTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    tooltip.classList.remove('visible');
    if (this.activeRegion) {
      document.querySelector(`#map-${this.activeRegion}`)
        .classList.remove('region-active');
      this.activeRegion = null;
    }
  },

  createTooltipHTML(data) {
    return `
      <button class="tooltip-close" onclick="MapSection.hideTooltip()" aria-label="Tutup">✕</button>
      <h4>${data.name}</h4>
      <ul>
        ${data.impacts.map(impact => `<li>${impact}</li>`).join('')}
      </ul>
      <p class="tooltip-era">Era utama: ${data.primary_era}</p>
    `;
  }
};
```

---

## 5. Struktur Data JSON

### 5.1 Schema `timeline-data.json`

```json
{
  "meta": {
    "title": "Jejak Zaman",
    "subtitle": "Timeline Dampak Penjajahan terhadap Indonesia",
    "version": "1.0.0"
  },

  "introduction": {
    "title": "Nusantara Sebelum Penjajahan",
    "content": "Paragraf pengantar tentang Nusantara yang kaya akan rempah-rempah dan menjadi pusat perdagangan dunia...",
    "highlights": [
      "Kerajaan maritim terbesar di Asia Tenggara",
      "Pusat perdagangan rempah dunia",
      "Ratusan kerajaan dan kesultanan"
    ]
  },

  "eras": [
    {
      "id": "portugis",
      "name": "Portugis & Spanyol",
      "period": "1511–1602",
      "color": "#2563EB",
      "summary": "Ringkasan singkat kedatangan dan tujuan Portugis & Spanyol di Nusantara...",
      "impacts": {
        "ekonomi": {
          "title": "Dampak Ekonomi",
          "content": "Paragraf deskriptif tentang dampak ekonomi era Portugis...",
          "key_points": [
            "Monopoli perdagangan rempah di Maluku",
            "Pengenalan sistem perdagangan Eropa",
            "Mulai masuknya mata uang asing"
          ],
          "stats": [
            {
              "value": "91",
              "unit": "tahun",
              "label": "Masa kekuasaan di Maluku"
            }
          ]
        },
        "sosial": {
          "title": "Dampak Sosial",
          "content": "...",
          "key_points": ["...", "..."],
          "stats": []
        },
        "budaya": {
          "title": "Dampak Budaya",
          "content": "...",
          "key_points": ["...", "..."],
          "stats": []
        },
        "politik": {
          "title": "Dampak Politik",
          "content": "...",
          "key_points": ["...", "..."],
          "stats": []
        }
      }
    }
    // ... era lainnya (VOC, Belanda, Jepang)
  ],

  "regional_impacts": [
    {
      "id": "sumatera",
      "name": "Sumatera",
      "primary_era": "Kolonial Belanda",
      "impacts": [
        "Perkebunan tembakau besar-besaran di Deli",
        "Perang Aceh berlangsung 30+ tahun",
        "Eksploitasi minyak bumi oleh Royal Dutch Shell",
        "Sistem tanah partikelir di pantai timur"
      ]
    }
    // ... wilayah lainnya
  ],

  "legacy": {
    "title": "Warisan yang Masih Terasa",
    "modern_impacts": [
      {
        "type": "negative",
        "title": "Ketimpangan Ekonomi",
        "description": "Pola eksploitasi sumber daya alam yang berlanjut..."
      },
      {
        "type": "neutral",
        "title": "Sistem Birokrasi",
        "description": "Struktur pemerintahan warisan kolonial Belanda..."
      },
      {
        "type": "neutral",
        "title": "Bahasa Serapan",
        "description": "Ratusan kata serapan dari Portugis, Belanda, dan Jepang..."
      }
    ],
    "closing_message": "Pesan reflektif penutup tentang pentingnya memahami sejarah..."
  },

  "references": [
    {
      "author": "Ricklefs, M.C.",
      "title": "A History of Modern Indonesia Since c. 1200",
      "year": "2008",
      "publisher": "Palgrave Macmillan",
      "url": null
    }
    // ... referensi lainnya
  ]
}
```

---

## 6. Panduan Penulisan Kode

### 6.1 HTML

- Gunakan elemen semantik: `<header>`, `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`
- Setiap section harus memiliki `id` unik untuk navigasi
- Gunakan `data-*` attributes untuk menyimpan state (misal `data-era`, `data-category`)
- Indentasi: 2 spasi
- Semua gambar harus memiliki `alt` text
- Gunakan `loading="lazy"` pada gambar di bawah fold

### 6.2 CSS

- Gunakan CSS Custom Properties untuk semua warna, font, dan spacing
- Nama class menggunakan BEM-like convention: `.era-section`, `.era-section__header`, `.era-section--active`
- Hindari selector lebih dari 3 level deep
- Gunakan `rem` untuk spacing, `px` untuk border dan detail kecil
- Mobile-first tidak wajib; default desktop kemudian override untuk mobile di responsive.css

### 6.3 JavaScript

- Gunakan `const` dan `let`, tidak pernah `var`
- Gunakan template literals untuk HTML string generation
- Event delegation untuk elemen yang di-generate dari JSON
- Semua DOM queries di-cache di variable (jangan query ulang berulang kali)
- Gunakan `requestAnimationFrame` untuk scroll handlers
- Error handling dengan try/catch di setiap async operation
- Tidak ada external dependency selain GSAP dan AOS

---

## 7. Deployment (GitHub Pages)

### 7.1 Setup Repository

```bash
# 1. Buat repo baru di GitHub: jejak-zaman

# 2. Clone dan masuk ke folder
git clone https://github.com/[username]/jejak-zaman.git
cd jejak-zaman

# 3. Tambah .nojekyll (agar GitHub Pages tidak proses Jekyll)
touch .nojekyll

# 4. Commit dan push
git add .
git commit -m "Initial commit: project setup"
git push origin main
```

### 7.2 Aktifkan GitHub Pages

1. Buka repository di GitHub
2. Settings → Pages
3. Source: Deploy from a branch
4. Branch: `main`, folder: `/ (root)`
5. Save
6. Website akan live di: `https://[username].github.io/jejak-zaman/`

### 7.3 File .gitignore

```
.DS_Store
Thumbs.db
*.log
node_modules/
.vscode/
.idea/
```

---

## 8. Checklist QA

Sebelum submit, pastikan semua item berikut terpenuhi:

### Fungsionalitas

- [ ] Halaman Hero tampil dengan animasi loading
- [ ] Tombol "Mulai Perjalanan" berfungsi (smooth scroll)
- [ ] Section pengantar tampil saat di-scroll
- [ ] Keempat era tampil secara berurutan
- [ ] Tab Ekonomi/Sosial/Budaya/Politik berfungsi di setiap era
- [ ] Konten tab berubah saat tab diklik
- [ ] Peta Indonesia bisa diklik per wilayah
- [ ] Tooltip peta menampilkan informasi yang benar
- [ ] Progress bar bergerak sesuai scroll
- [ ] Tombol kembali ke atas berfungsi
- [ ] Side navigation menunjukkan section aktif

### Konten

- [ ] Semua 16 konten dampak (4 era × 4 aspek) terisi
- [ ] Konten telah di-proofread dan akurat secara sejarah
- [ ] Referensi lengkap dan valid
- [ ] Tidak ada typo atau placeholder text

### Teknis

- [ ] Website berjalan di GitHub Pages tanpa error
- [ ] Tidak ada error di console browser
- [ ] Semua link berfungsi
- [ ] Gambar ter-load dengan benar
- [ ] Website responsif di mobile (375px)
- [ ] Website responsif di tablet (768px)
- [ ] Website berfungsi di Chrome, Firefox, Safari, Edge
- [ ] Performa: loading < 3 detik
- [ ] Animasi tidak lag / jank
