/* ============================================================
   JEJAK ZAMAN — timeline.js
   Render era sections, tab switching, keyboard navigation
   ============================================================ */

const Timeline = {

  render(eras) {
    const container = document.getElementById('timeline-container');
    if (!container) return;
    container.innerHTML = eras.map((era, index) => this.createEraHTML(era, index)).join('');
  },

  createEraHTML(era, index) {
    const categories = ['ekonomi', 'sosial', 'budaya', 'politik'];
    const catLabels  = { ekonomi: 'Ekonomi', sosial: 'Sosial', budaya: 'Budaya', politik: 'Politik' };

    const tabButtons = categories.map(cat => `
      <button
        class="tab-btn${cat === 'ekonomi' ? ' active' : ''}"
        role="tab"
        aria-selected="${cat === 'ekonomi' ? 'true' : 'false'}"
        aria-controls="panel-${era.id}-${cat}"
        id="tab-${era.id}-${cat}"
        data-category="${cat}"
      >${catLabels[cat]}</button>
    `).join('');

    const tabPanels = categories.map(cat => {
      const impact = era.impacts[cat];
      const isFirst = cat === 'ekonomi';
      return `
        <div
          class="tab-panel${isFirst ? ' active' : ''}"
          role="tabpanel"
          id="panel-${era.id}-${cat}"
          aria-labelledby="tab-${era.id}-${cat}"
          data-category="${cat}"
          ${!isFirst ? 'hidden' : ''}
        >
          <div class="tab-content-grid">
            <div class="tab-content-main">
              <h4>${impact.title}</h4>
              <p class="tab-content-text">${impact.content}</p>
              ${impact.key_points && impact.key_points.length ? `
                <ul class="tab-key-points" aria-label="Poin-poin utama">
                  ${impact.key_points.map(pt => `<li>${pt}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
            <div class="tab-content-aside">
              ${this.renderAside(impact)}
            </div>
          </div>
        </div>
      `;
    }).join('');

    return `
      <article
        class="era-section"
        id="era-${era.id}"
        style="--era-color: ${era.color}"
        data-aos="fade-up"
        data-era="${era.id}"
      >
        <div class="era-node" aria-hidden="true"></div>

        <header class="era-header">
          <span class="era-number">Era ${index + 1} dari 4</span>
          <h2 class="era-name">${era.name}</h2>
          <span class="era-period">${era.period}</span>
          <p class="era-summary">${era.summary}</p>
        </header>

        <div class="tab-group">
          <div class="tab-list" role="tablist" aria-label="Kategori dampak era ${era.name}">
            ${tabButtons}
          </div>
          <div class="tab-panels">
            ${tabPanels}
          </div>
        </div>
      </article>
    `;
  },

  renderAside(impact) {
    const imgHTML = impact.image ? `
      <div class="tab-img-wrap">
        <img
          src="${impact.image.url}"
          alt="${impact.image.alt}"
          class="tab-img"
          loading="lazy"
          onerror="this.closest('.tab-img-wrap').style.display='none'"
        />
        <p class="tab-img-caption">${impact.image.caption}</p>
      </div>
    ` : '';

    const statsHTML = (impact.stats && impact.stats.length) ? `
      <div class="stat-cards">
        ${impact.stats.map(s => `
          <div class="stat-card">
            <div class="stat-value">${s.value}</div>
            <span class="stat-unit">${s.unit}</span>
            <p class="stat-label">${s.label}</p>
          </div>
        `).join('')}
      </div>
    ` : '';

    if (!imgHTML && !statsHTML) {
      return `<div class="no-stats-placeholder"><p>Lihat poin-poin utama di sebelah kiri untuk detail dampak pada aspek ini.</p></div>`;
    }

    return imgHTML + statsHTML;
  },

  initTabs() {
    document.querySelectorAll('.era-section').forEach(section => {
      const tabList = section.querySelector('.tab-list');
      if (!tabList) return;

      tabList.addEventListener('click', e => {
        const btn = e.target.closest('.tab-btn');
        if (!btn) return;
        const eraId = section.dataset.era;
        const category = btn.dataset.category;
        this.switchTab(section, eraId, category);
      });
    });
  },

  initKeyboardNav() {
    document.querySelectorAll('.tab-list').forEach(tabList => {
      tabList.addEventListener('keydown', e => {
        const buttons = Array.from(tabList.querySelectorAll('.tab-btn'));
        const current = tabList.querySelector('.tab-btn.active');
        const idx = buttons.indexOf(current);

        let next = null;
        if (e.key === 'ArrowRight') next = buttons[(idx + 1) % buttons.length];
        if (e.key === 'ArrowLeft')  next = buttons[(idx - 1 + buttons.length) % buttons.length];

        if (next) {
          e.preventDefault();
          next.click();
          next.focus();
        }
      });
    });
  },

  switchTab(section, eraId, category) {
    const buttons = section.querySelectorAll('.tab-btn');
    const panels  = section.querySelectorAll('.tab-panel');

    buttons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });

    panels.forEach(p => {
      p.classList.remove('active');
      p.hidden = true;
      p.style.opacity = '0';
    });

    const activeBtn   = section.querySelector(`.tab-btn[data-category="${category}"]`);
    const activePanel = section.querySelector(`.tab-panel[data-category="${category}"]`);

    if (activeBtn) {
      activeBtn.classList.add('active');
      activeBtn.setAttribute('aria-selected', 'true');
    }

    if (activePanel) {
      activePanel.classList.add('active');
      activePanel.hidden = false;

      requestAnimationFrame(() => {
        activePanel.style.transition = 'opacity 0.3s ease';
        activePanel.style.opacity = '1';
      });
    }
  }
};
