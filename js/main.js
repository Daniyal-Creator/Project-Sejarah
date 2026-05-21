/* ============================================================
   JEJAK ZAMAN — main.js
   Entry point: fetch data, init semua modul, error handling
   ============================================================ */

const App = {
  data: null,

  async init() {
    try {
      this.data = await this.fetchData();

      this.renderIntroduction(this.data.introduction);
      Timeline.render(this.data.eras);
      MapSection.render(this.data.regional_impacts);
      this.renderLegacy(this.data.legacy);
      this.renderReferences(this.data.references);

      Timeline.initTabs();
      Timeline.initKeyboardNav();
      MapSection.initClickHandlers();

      ScrollEffects.init();

      this.initProgressBar();
      this.initSideNav();
      this.initBackToTop();
      this.initSmoothScroll();
      this.initEraOverviewLinks();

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

  renderIntroduction(intro) {
    const titleEl = document.getElementById('intro-title');
    const contentEl = document.getElementById('intro-content');
    const highlightsEl = document.getElementById('intro-highlights');

    if (titleEl) titleEl.textContent = intro.title;
    if (contentEl) contentEl.textContent = intro.content;

    if (highlightsEl && intro.highlights) {
      highlightsEl.innerHTML = intro.highlights.map(h => `
        <div class="intro-highlight-item" data-aos="fade-up">
          <span class="intro-highlight-dot"></span>
          <span class="intro-highlight-text">${h}</span>
        </div>
      `).join('');
    }

    // Era overview cards
    const overviewEl = document.getElementById('era-overview-cards');
    if (overviewEl && this.data.eras) {
      overviewEl.innerHTML = this.data.eras.map(era => `
        <div class="era-overview-card"
             style="--era-color: ${era.color}"
             data-target="#era-${era.id}"
             role="button"
             tabindex="0"
             aria-label="Lompat ke era ${era.name}"
             data-aos="fade-up"
             data-aos-delay="${this.data.eras.indexOf(era) * 80}">
          <div class="era-overview-name">${era.name}</div>
          <div class="era-overview-period">${era.period}</div>
        </div>
      `).join('');
    }
  },

  renderLegacy(legacy) {
    const sectionEl = document.getElementById('legacy');
    if (!sectionEl) return;

    const titleEl = sectionEl.querySelector('#legacy-title');
    const gridEl = sectionEl.querySelector('#legacy-grid');
    const closingEl = sectionEl.querySelector('#legacy-closing');

    if (titleEl) titleEl.textContent = legacy.title;

    if (gridEl && legacy.modern_impacts) {
      const typeLabels = { negative: 'Dampak Negatif', neutral: 'Dampak Berkelanjutan', positive: 'Dampak Positif' };
      gridEl.innerHTML = legacy.modern_impacts.map((item, i) => `
        <div class="legacy-card ${item.type}" data-aos="fade-up" data-aos-delay="${i * 60}">
          <span class="legacy-card-type">${typeLabels[item.type] || item.type}</span>
          <h3 class="legacy-card-title">${item.title}</h3>
          <p class="legacy-card-desc">${item.description}</p>
        </div>
      `).join('');
    }

    if (closingEl) {
      closingEl.querySelector('.legacy-closing-text').textContent = legacy.closing_message;
    }
  },

  renderReferences(references) {
    const listEl = document.getElementById('references-list');
    if (!listEl || !references) return;

    listEl.innerHTML = references.map((ref, i) => {
      const urlPart = ref.url
        ? `<a href="${ref.url}" target="_blank" rel="noopener noreferrer" class="reference-link">[Online]</a>`
        : '';
      return `
        <li class="reference-item" data-aos="fade-up" data-aos-delay="${i * 40}">
          <span class="reference-number">${i + 1}</span>
          <div class="reference-content">
            <span class="reference-author">${ref.author}</span> (${ref.year}).
            <span class="reference-title">${ref.title}</span>.
            <span class="reference-publisher">${ref.publisher}</span>.
            ${urlPart}
          </div>
        </li>
      `;
    }).join('');
  },

  initProgressBar() {
    const bar = document.getElementById('progress-bar');
    if (!bar) return;

    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight = document.body.scrollHeight - window.innerHeight;
          const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
          bar.style.width = pct + '%';
          bar.style.opacity = pct > 2 ? '1' : '0';
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  },

  initSideNav() {
    const nav = document.getElementById('side-nav');
    if (!nav) return;

    const sections = document.querySelectorAll('section[id]');
    const dots = nav.querySelectorAll('.side-nav-item');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          dots.forEach(d => d.classList.remove('active'));
          const activeDot = nav.querySelector(`[data-section="${entry.target.id}"]`);
          if (activeDot) activeDot.classList.add('active');
        }
      });
    }, { threshold: 0.3 });

    sections.forEach(s => observer.observe(s));

    dots.forEach(item => {
      const dot = item.querySelector('.side-nav-dot');
      if (!dot) return;
      const sectionId = item.dataset.section;
      dot.addEventListener('click', () => {
        const target = document.getElementById(sectionId);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
      dot.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const target = document.getElementById(sectionId);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  },

  initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? window.scrollY / docHeight : 0;
      btn.classList.toggle('visible', pct > 0.4);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  },

  initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  },

  initEraOverviewLinks() {
    document.querySelectorAll('[data-target]').forEach(el => {
      const handler = () => {
        const target = document.querySelector(el.dataset.target);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      };
      el.addEventListener('click', handler);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
      });
    });
  },

  showErrorState() {
    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = `
        <div class="container">
          <div class="error-state">
            <h2>Gagal Memuat Konten</h2>
            <p>Terjadi kesalahan saat memuat data timeline. Pastikan file <code>data/timeline-data.json</code> tersedia dan coba muat ulang halaman.</p>
          </div>
        </div>
      `;
    }
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
