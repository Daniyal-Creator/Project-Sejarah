/* ============================================================
   JEJAK ZAMAN — map.js
   SVG peta interaktif Indonesia: click handlers, tooltip
   ============================================================ */

const MapSection = {
  activeRegion: null,
  regionalData: [],

  render(regionalData) {
    this.regionalData = regionalData;

    regionalData.forEach(region => {
      const group = document.getElementById(`map-${region.id}`);
      if (!group) return;

      group.setAttribute('role', 'button');
      group.setAttribute('tabindex', '0');
      group.setAttribute('aria-label', `Wilayah ${region.name} — klik untuk melihat dampak penjajahan`);
      group.dataset.region = region.id;
    });
  },

  initClickHandlers() {
    const mapSvg = document.getElementById('interactive-map');
    const tooltip = document.getElementById('map-tooltip');
    if (!mapSvg) return;

    mapSvg.addEventListener('click', e => {
      const regionEl = e.target.closest('[data-region]');
      if (regionEl) {
        this.showTooltip(regionEl.dataset.region);
      } else {
        this.hideTooltip();
      }
    });

    mapSvg.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const regionEl = e.target.closest('[data-region]');
        if (regionEl) {
          e.preventDefault();
          this.showTooltip(regionEl.dataset.region);
        }
      }
      if (e.key === 'Escape') this.hideTooltip();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') this.hideTooltip();
    });
  },

  showTooltip(regionId) {
    const data = this.regionalData.find(r => r.id === regionId);
    if (!data) return;

    if (this.activeRegion) {
      const prev = document.getElementById(`map-${this.activeRegion}`);
      if (prev) prev.classList.remove('region-active');
    }

    const regionEl = document.getElementById(`map-${regionId}`);
    if (regionEl) regionEl.classList.add('region-active');
    this.activeRegion = regionId;

    const tooltip = document.getElementById('map-tooltip');
    if (!tooltip) return;

    tooltip.innerHTML = this.createTooltipHTML(data);
    tooltip.classList.add('visible');

    const closeBtn = tooltip.querySelector('.tooltip-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.hideTooltip());
    }
  },

  hideTooltip() {
    const tooltip = document.getElementById('map-tooltip');
    if (tooltip) tooltip.classList.remove('visible');

    if (this.activeRegion) {
      const regionEl = document.getElementById(`map-${this.activeRegion}`);
      if (regionEl) regionEl.classList.remove('region-active');
      this.activeRegion = null;
    }
  },

  createTooltipHTML(data) {
    return `
      <div class="map-tooltip-header">
        <div>
          <div class="map-tooltip-name">${data.name}</div>
          <div class="map-tooltip-era">Era utama: ${data.primary_era}</div>
        </div>
        <button class="tooltip-close" aria-label="Tutup panel informasi">✕</button>
      </div>
      <ul class="map-tooltip-impacts">
        ${data.impacts.map(impact => `<li>${impact}</li>`).join('')}
      </ul>
    `;
  }
};
