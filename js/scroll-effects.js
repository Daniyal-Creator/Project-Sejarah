/* ============================================================
   JEJAK ZAMAN — scroll-effects.js
   GSAP ScrollTrigger, AOS init, timeline spine animation
   ============================================================ */

const ScrollEffects = {

  init() {
    this.initAOS();
    this.initSpineAnimation();

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger);
      this.initGSAP();
    } else {
      this.fallbackReveal();
    }
  },

  initAOS() {
    if (typeof AOS === 'undefined') return;

    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    });
  },

  initGSAP() {
    // Hero parallax: map background moves slower
    const heroBg = document.querySelector('.hero-map-bg svg');
    if (heroBg) {
      gsap.to(heroBg, {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // Era section header slide-in from left
    gsap.utils.toArray('.era-section').forEach(section => {
      const header = section.querySelector('.era-header');
      if (!header) return;
      gsap.from(header, {
        x: -50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          toggleActions: 'play none none none',
        }
      });
    });

    // Era nodes pop in
    gsap.utils.toArray('.era-node').forEach(node => {
      gsap.from(node, {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        ease: 'back.out(2)',
        scrollTrigger: {
          trigger: node,
          start: 'top 82%',
          toggleActions: 'play none none none',
        }
      });
    });

    // Legacy cards stagger
    const legacyCards = document.querySelectorAll('.legacy-card');
    if (legacyCards.length) {
      gsap.from(legacyCards, {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '#legacy',
          start: 'top 75%',
          toggleActions: 'play none none none',
        }
      });
    }

    // Timeline spine fill driven by scroll
    const spineWrapper = document.querySelector('.timeline-wrapper');
    const spineFill    = document.querySelector('.timeline-spine-fill');
    if (spineWrapper && spineFill) {
      gsap.to(spineFill, {
        height: '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: spineWrapper,
          start: 'top center',
          end: 'bottom center',
          scrub: 0.5,
        }
      });
    }

    // Map section fade in
    const mapSection = document.querySelector('#map-section');
    if (mapSection) {
      gsap.from('#interactive-map', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: mapSection,
          start: 'top 70%',
          toggleActions: 'play none none none',
        }
      });
    }
  },

  initSpineAnimation() {
    const spineFill = document.querySelector('.timeline-spine-fill');
    if (!spineFill || typeof gsap !== 'undefined') return;

    // CSS fallback: update via scroll event
    const wrapper = document.querySelector('.timeline-wrapper');
    if (!wrapper) return;

    const update = () => {
      const rect = wrapper.getBoundingClientRect();
      const viewportH = window.innerHeight;
      const total = rect.height;
      const visible = Math.min(Math.max(viewportH - rect.top, 0), total);
      const pct = total > 0 ? (visible / total) * 100 : 0;
      spineFill.style.height = Math.min(pct, 100) + '%';
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  },

  fallbackReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'none';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.era-header, .era-node, .legacy-card').forEach(el => {
      el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(el);
    });
  }
};
