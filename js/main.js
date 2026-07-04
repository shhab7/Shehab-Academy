/* =====================================================
   SHEHAB ACADEMY — js/main.js  v5.0
   Translation: instant (embedded, no API)
   Works on file:// and http://
   ===================================================== */

(function boot() {

  /* 1. Global — always */
  I18N.init();   /* instant — no API, no await needed */
  Nav.init();
  Helpers.initCounters();

  const page = Helpers.currentPage();

  switch (page) {

    case 'index.html':
    case '': {
      const grid = document.getElementById('courses-grid');
      CoursesGrid.render(COURSES_DATA.slice(0, 4), grid);
      I18N.applyDOM();

      FilterSearch.init(COURSES_DATA, results => {
        CoursesGrid.render(results, grid);
        I18N.applyDOM();
      });

      document.addEventListener('langchange', () => {
        CoursesGrid.render(COURSES_DATA.slice(0, 4), grid);
        I18N.applyDOM();
      });
      break;
    }

    case 'courses.html': {
      const grid = document.querySelector('.courses-grid');
      CoursesGrid.render(COURSES_DATA, grid);
      I18N.applyDOM();

      FilterSearch.init(COURSES_DATA, results => {
        CoursesGrid.render(results, grid);
        I18N.applyDOM();
      });

      document.addEventListener('langchange', () => {
        FilterSearch.reApply();
        I18N.applyDOM();
      });
      break;
    }

    case 'course-detail.html':
    case 'course.html': {
      CourseDetail.init(COURSES_DATA);
      I18N.applyDOM();
      break;
    }

    case 'blog.html': {
      const id = new URLSearchParams(window.location.search).get('id');
      if (id) { BlogModule.initDetail(); }
      else    { BlogModule.initList(); }
      I18N.applyDOM();
      break;
    }

    default:
      I18N.applyDOM();
      break;
  }

  /* Re-apply on every language change */
  document.addEventListener('langchange', () => I18N.applyDOM());

})();
