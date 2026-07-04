/* =====================================================
   SHEHAB ACADEMY — js/premium.js
   UX Enhancements: Accordion · Scroll Reveal
   Skeleton Loading · Search Suggestions
   ===================================================== */

'use strict';

/* ─── Accordion ─── */
function toggleAccordion(btn) {
  const body   = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  /* Close siblings in same parent */
  const parent = btn.closest('.accordion-item').parentElement;
  parent.querySelectorAll('.accordion-header.open').forEach(h => {
    if (h !== btn) {
      h.classList.remove('open');
      h.nextElementSibling.classList.remove('open');
    }
  });

  btn.classList.toggle('open', !isOpen);
  if (body) body.classList.toggle('open', !isOpen);
}

/* ─── Scroll Reveal ─── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
})();

/* ─── Skeleton Loading ─── */
const SkeletonLoader = (() => {

  function _skeletonCardHTML() {
    return `
      <div class="skeleton-card">
        <div class="skeleton skeleton-img"></div>
        <div class="skeleton skeleton-line w-40" style="height:10px;margin-bottom:6px;"></div>
        <div class="skeleton skeleton-line w-full"></div>
        <div class="skeleton skeleton-line w-80"></div>
        <div class="skeleton skeleton-line w-60"></div>
        <div class="skeleton skeleton-line w-40" style="margin-top:14px;height:36px;border-radius:10px;"></div>
      </div>`;
  }

  function showSkeletons(grid, count = 4) {
    if (!grid) return;
    grid.innerHTML = Array(count).fill(_skeletonCardHTML()).join('');
  }

  function hide(grid) {
    /* Skeletons removed when real content is rendered */
    if (!grid) return;
    const skels = grid.querySelectorAll('.skeleton-card');
    skels.forEach(s => s.remove());
  }

  return { showSkeletons, hide };
})();

/* ─── Enhanced Search Suggestions ─── */
(function initSearchSuggestions() {
  const input = document.getElementById('search-input');
  if (!input || typeof COURSES_DATA === 'undefined') return;

  /* Wrap input in enhanced container */
  const parent = input.parentElement;
  if (parent && !parent.classList.contains('search-enhanced')) {
    parent.classList.add('search-enhanced');
  }

  /* Create suggestions dropdown */
  let dropdown = document.getElementById('search-suggestions');
  if (!dropdown) {
    dropdown = document.createElement('div');
    dropdown.id = 'search-suggestions';
    dropdown.className = 'search-suggestions';
    input.parentElement.appendChild(dropdown);
  }

  /* Popular searches */
  const POPULAR = ['Python', 'JavaScript', 'AI', 'Cyber Security', 'React', 'Machine Learning'];

  function renderSuggestions(term) {
    if (!term.trim()) {
      dropdown.innerHTML = `
        <div style="padding:10px 14px 6px;font-size:11px;font-weight:700;letter-spacing:1px;color:var(--muted);">POPULAR SEARCHES</div>
        ${POPULAR.map(p => `
          <div class="search-suggestion-item" onclick="selectSuggestion('${p}')">
            <span class="sug-icon">🔥</span> ${p}
          </div>`).join('')}`;
      dropdown.classList.add('open');
      return;
    }

    const t = term.toLowerCase();
    const matches = COURSES_DATA
      .filter(c => c.title.toLowerCase().includes(t) || c.category.toLowerCase().includes(t))
      .slice(0, 5);

    if (!matches.length) {
      dropdown.classList.remove('open');
      return;
    }

    dropdown.innerHTML = matches.map(c => `
      <div class="search-suggestion-item" onclick="selectSuggestion('${c.title}')">
        <span class="sug-icon">📚</span>
        <span>${c.title}</span>
        <span class="sug-category">${c.category}</span>
      </div>`).join('');
    dropdown.classList.add('open');
  }

  input.addEventListener('focus',  () => renderSuggestions(input.value));
  input.addEventListener('input',  () => renderSuggestions(input.value));
  document.addEventListener('click', e => {
    if (!input.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });
})();

window.selectSuggestion = function(term) {
  const input = document.getElementById('search-input');
  const dd    = document.getElementById('search-suggestions');
  if (input) {
    input.value = term;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (dd) dd.classList.remove('open');
};

/* ─── Smooth hover card lift (extra) ─── */
(function initCardHover() {
  document.querySelectorAll('.course-card, .blog-card, .testi-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.willChange = 'transform';
    });
    card.addEventListener('mouseleave', () => {
      card.style.willChange = '';
    });
  });
})();

/* ─── Progress bar fill animation on scroll ─── */
(function initProgressBars() {
  const bars = document.querySelectorAll('.progress-fill, .review-bar-fill');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const width = e.target.style.width;
        e.target.style.width = '0';
        requestAnimationFrame(() => {
          e.target.style.transition = 'width 1s ease';
          e.target.style.width = width;
        });
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(b => observer.observe(b));
})();

/* ─── Smooth scroll for anchor links ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
