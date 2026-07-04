/* =====================================================
   SHEHAB ACADEMY — js/modules/nav.js
   ===================================================== */
const Nav = (() => {
  function init() {
    const toggle   = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navbar   = document.querySelector('.navbar');
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', e => {
      e.stopPropagation();
      const open = navLinks.classList.contains('active');
      _close(); if (!open) _open();
    });
    navLinks.addEventListener('click',  e => { if (e.target.tagName === 'A') _close(); });
    document.addEventListener('click',  e => { if (!toggle.contains(e.target) && !navLinks.contains(e.target)) _close(); });
    window.addEventListener('scroll',   () => { if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50); }, { passive: true });
    _setActive(navLinks);

    function _open()  { navLinks.classList.add('active');    toggle.classList.add('open');    toggle.setAttribute('aria-expanded','true');  }
    function _close() { navLinks.classList.remove('active'); toggle.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }
  }

  function _setActive(navLinks) {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.querySelectorAll('a').forEach(a => {
      a.classList.toggle('nav-active', (a.getAttribute('href') || '').split('?')[0] === page);
    });
  }
  return { init };
})();

/* =====================================================
   js/utils/helpers.js
   ===================================================== */
const Helpers = (() => {
  function formatCount(n) {
    return n >= 1000 ? (n/1000).toFixed(n%1000===0?0:1)+'K+' : String(n);
  }
  function debounce(fn, ms = 280) {
    let t; return (...a) => { clearTimeout(t); t = setTimeout(()=>fn(...a), ms); };
  }
  function getParam(name) { return new URLSearchParams(window.location.search).get(name); }
  function goToCourse(id) { window.location.href = `course-detail.html?id=${id}`; }
  function currentPage()  { return window.location.pathname.split('/').pop() || 'index.html'; }
  function initCounters() {
    const els = document.querySelectorAll('[data-target]');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { _animate(e.target); obs.unobserve(e.target); } });
    }, { threshold: 0.5 });
    els.forEach(el => obs.observe(el));
  }
  function _animate(el) {
    const target = parseInt(el.dataset.target,10);
    const suffix = el.dataset.suffix||'';
    const prefix = el.dataset.prefix||'';
    let cur = 0; const step = target/60;
    const tick = () => { cur=Math.min(cur+step,target); el.textContent=prefix+Math.floor(cur).toLocaleString()+suffix; if(cur<target) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
  function revealCards(sel='.course-card') {
    document.querySelectorAll(sel).forEach((c,i)=>setTimeout(()=>c.classList.add('show'),i*100));
  }
  return { formatCount, debounce, getParam, goToCourse, currentPage, initCounters, revealCards };
})();

/* =====================================================
   js/modules/coursesGrid.js
   ===================================================== */
const CoursesGrid = (() => {
  function _card(course) {
    return `
    <div class="course-card" data-id="${course.id}" role="button" tabindex="0">
      <div class="course-image">
        <img src="${course.image}" alt="${course.title}" loading="lazy">
        <span class="course-badge">${course.level}</span>
      </div>
      <div class="course-content">
        <span class="course-level">${course.category}</span>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="course-meta">
          <span>⏳ ${course.hours}h</span>
          <span>⭐ ${course.rating}</span>
          <span>👨‍🎓 ${Helpers.formatCount(course.students)}</span>
        </div>
        <button class="course-btn" data-i18n="start_learning">${I18N.t('start_learning')}</button>
      </div>
    </div>`;
  }
  function _empty() {
    return `<div class="empty-state"><div style="font-size:3rem;margin-bottom:16px">🔍</div><h3>No courses found</h3><p>Try a different search or category.</p></div>`;
  }
  function render(courses, grid) {
    if (!grid) return;
    grid.innerHTML = courses.length ? courses.map(_card).join('') : _empty();
    grid.querySelectorAll('.course-card').forEach(c => {
      c.addEventListener('click',   () => Helpers.goToCourse(c.dataset.id));
      c.addEventListener('keydown', e => { if(e.key==='Enter') Helpers.goToCourse(c.dataset.id); });
    });
    Helpers.revealCards();
  }
  return { render };
})();

/* =====================================================
   js/modules/filterSearch.js
   ===================================================== */
const FilterSearch = (() => {
  let _all='', _cat='All', _term='', _cb=null;
  function _apply() {
    let r = _cat==='All' ? [..._all] : _all.filter(c=>c.category===_cat);
    if (_term.trim()) { const t=_term.toLowerCase(); r=r.filter(c=>c.title.toLowerCase().includes(t)||c.category.toLowerCase().includes(t)||c.level.toLowerCase().includes(t)); }
    _cb(r);
  }
  function reApply() { _apply(); }
  function init(data, cb) {
    _all=data; _cb=cb; _cat='All'; _term='';
    const btns  = document.querySelectorAll('.filter-btn');
    const input = document.getElementById('search-input');
    btns.forEach(b => b.addEventListener('click', () => {
      btns.forEach(x=>x.classList.remove('active')); b.classList.add('active');
      _cat = b.dataset.category||'All'; _apply();
    }));
    if (input) {
      input.placeholder = I18N.t('search_ph');
      input.addEventListener('input', Helpers.debounce(e=>{ _term=e.target.value; _apply(); }));
    }
    document.addEventListener('langchange', () => { if(input) input.placeholder=I18N.t('search_ph'); });
  }
  return { init, reApply };
})();

/* =====================================================
   js/modules/courseDetail.js
   ===================================================== */
const CourseDetail = (() => {
  let _course = null;

  function _render() {
    if (!_course) return;
    const t = key => I18N.t(key);

    document.title = `${_course.title} | Shehab Academy`;

    /* Support both old IDs (course.html) and new IDs (course-detail.html) */
    const set = (id, val) => { const el=document.getElementById(id); if(el) el.textContent=val; };
    set('dynamic-course-category',    _course.category);
    set('dynamic-course-title',       _course.title);
    set('dynamic-course-description', _course.description);
    set('detail-category',            _course.category);
    set('detail-title',               _course.title);
    set('detail-desc',                _course.description);
    set('detail-hours',               _course.hours);
    const bc = document.getElementById('detail-breadcrumb');
    if (bc) bc.textContent = _course.title;

    /* Images */
    ['dynamic-course-image','detail-img'].forEach(function(id) {
      const img = document.getElementById(id);
      if (img) { img.src=_course.image; img.alt=_course.title; img.style.display='block'; }
    });

    const stats = document.querySelector('.course-stats');
    if (stats) stats.innerHTML = `
      <div class="stat-item">⏳ ${_course.hours}h</div>
      <div class="stat-item">⭐ ${_course.rating}</div>
      <div class="stat-item">👨‍🎓 ${Helpers.formatCount(_course.students)}</div>
      <div class="stat-item">👨‍🏫 ${_course.instructor}</div>`;

    /* Chapters with video buttons */
    const box = document.getElementById('dynamic-chapters');
    if (box) {
      box.innerHTML = _course.chapters.map((ch,i) => `
        <div class="chapter-item">
          <div class="chapter-left">
            <span class="play-icon">▶</span>
            <span class="chapter-title">${ch.title}</span>
          </div>
          <div class="chapter-right">
            <span class="chapter-duration">${ch.duration}</span>
            <button class="watch-btn" data-chapter="${i}" data-i18n="watch_video">${t('watch_video')}</button>
          </div>
        </div>`).join('');

      box.querySelectorAll('.watch-btn').forEach(btn => {
        btn.addEventListener('click', e => {
          e.stopPropagation();
          VideoPlayer.openVideo(_course.chapters[parseInt(btn.dataset.chapter)]);
        });
      });
    }

    /* Section titles */
    const titles = {
      'chapters-title':     'course_chapters',
      'includes-title':     'course_includes',
      'outcomes-title':     'what_learn',
      'requirements-title': 'requirements',
      'instructor-title':   'instructor',
    };
    Object.entries(titles).forEach(([id, key]) => set(id, t(key)));

    /* Outcomes */
    const outEl = document.getElementById('outcomes-section');
    if (outEl) {
      if (_course.outcomes && _course.outcomes.length) {
        outEl.innerHTML = _course.outcomes
          .map(function(o) { return '<div class="outcome-item">🎯 ' + o + '</div>'; })
          .join('');
      } else {
        outEl.style.display = 'none';
      }
    }

    /* Requirements */
    const reqEl = document.getElementById('requirements-section');
    if (reqEl) {
      if (_course.requirements && _course.requirements.length) {
        reqEl.innerHTML = _course.requirements
          .map(function(r) { return '<li>✔ ' + r + '</li>'; })
          .join('');
        reqEl.outerHTML = '<ul>' + reqEl.innerHTML + '</ul>';
      } else {
        const reqWrap = document.getElementById('requirements-section');
        if (reqWrap) reqWrap.closest('div').style.display = 'none';
      }
    }

    /* Instructor */
    const instrEl = document.getElementById('instructor-section');
    if (instrEl && _course.instructor) {
      instrEl.innerHTML =
        '<div class="instructor-card">' +
          '<div class="instructor-info">' +
            '<h4>' + _course.instructor + '</h4>' +
          '</div>' +
        '</div>';
    }

    /* Sidebar includes */
    const inc = document.getElementById('course-includes-list');
    if (inc) inc.innerHTML = ['Full Lifetime Access','Downloadable Resources','Projects & Practice','Certificate of Completion','Mobile & Desktop Access']
      .map(s=>`<li>✔ ${s}</li>`).join('');

    const enrollBtn = document.querySelector('.sidebar-btn');
    if (enrollBtn) enrollBtn.textContent = t('enroll_now');

    const startBtn = document.querySelector('.hero-course-btn');
    if (startBtn) startBtn.textContent = t('start_learning');
  }

  function init(courses) {
    const id     = Helpers.getParam('id');
    if (!id) { window.location.href='courses.html'; return; }
    _course = courses.find(c => String(c.id) === String(id));
    if (!_course) {
      const hero = document.querySelector('.course-hero');
      if (hero) hero.innerHTML=`<div class="container" style="padding:220px 0 120px;text-align:center"><h1>Course Not Found</h1><a href="courses.html" class="course-btn" style="display:inline-block;margin-top:30px">Browse Courses</a></div>`;
      return;
    }
    VideoPlayer.init();
    _render();
    document.addEventListener('langchange', _render);
  }
  return { init };
})();
