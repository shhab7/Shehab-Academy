/* =====================================================
   SHEHAB ACADEMY — js/modules/blogModule.js
   ===================================================== */

const BlogModule = (() => {

  /* ─── Render article card (list view) ─── */
  function _cardHTML(article) {
    return `
    <article class="blog-card" data-id="${article.id}">
      <div class="blog-card-img">
        <img src="${article.image}" alt="${article.title}" loading="lazy">
        <span class="blog-category">${article.category}</span>
      </div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <img src="${article.authorAvatar}" alt="${article.author}" class="blog-author-avatar">
          <span class="blog-author-name">${article.author}</span>
          <span class="blog-dot">·</span>
          <span class="blog-date">${_formatDate(article.date)}</span>
          <span class="blog-dot">·</span>
          <span class="blog-read">${article.readTime} read</span>
        </div>
        <h2 class="blog-card-title">${article.title}</h2>
        <p  class="blog-card-excerpt">${article.excerpt}</p>
        <button class="blog-read-btn" data-id="${article.id}">Read Article →</button>
      </div>
    </article>`;
  }

  /* ─── Render full article (detail view) ─── */
  function _detailHTML(article) {
    return `
    <div class="blog-detail">
      <a href="blog.html" class="blog-back">← Back to Blog</a>

      <div class="blog-detail-header">
        <span class="blog-category">${article.category}</span>
        <h1 class="blog-detail-title">${article.title}</h1>
        <div class="blog-meta">
          <img src="${article.authorAvatar}" alt="${article.author}" class="blog-author-avatar">
          <div>
            <div class="blog-author-name">${article.author}</div>
            <div class="blog-author-role">${article.authorRole}</div>
          </div>
          <span class="blog-dot">·</span>
          <span>${_formatDate(article.date)}</span>
          <span class="blog-dot">·</span>
          <span>${article.readTime} read</span>
        </div>
      </div>

      <img src="${article.image}" alt="${article.title}" class="blog-detail-img">

      <div class="blog-schedule-note">${article.scheduleNote}</div>

      <div class="blog-detail-content">
        ${article.content.split('\n').filter(p=>p.trim()).map(p=>`<p>${p}</p>`).join('')}
      </div>

      <!-- COMMENTS -->
      <div class="comments-section">
        <h3 class="comments-title">
          💬 Comments
          <span class="comments-count">${article.comments.length}</span>
        </h3>

        <div class="comments-list" id="comments-list">
          ${article.comments.map(c => _commentHTML(c)).join('')}
        </div>

        <!-- ADD COMMENT FORM -->
        <div class="comment-form-wrapper">
          <h4>Leave a Comment</h4>
          <form class="comment-form" id="comment-form" data-article="${article.id}">
            <input type="text" id="comment-name" placeholder="Your Name" required maxlength="60">
            <textarea id="comment-text" placeholder="Your comment…" rows="4" required maxlength="500"></textarea>
            <button type="submit" class="comment-submit-btn">Post Comment</button>
          </form>
        </div>
      </div>
    </div>`;
  }

  /* ─── Single comment HTML ─── */
  function _commentHTML(comment) {
    return `
    <div class="comment-item" id="comment-${comment.id}">
      <div class="comment-avatar">${comment.avatar}</div>
      <div class="comment-body">
        <div class="comment-header">
          <span class="comment-author">${comment.author}</span>
          <span class="comment-date">${_formatDate(comment.date)}</span>
        </div>
        <p class="comment-text">${comment.text}</p>
      </div>
    </div>`;
  }

  /* ─── Format date ─── */
  function _formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' });
  }

  /* ─── Init blog list page ─── */
  function initList() {
    const container = document.getElementById('blog-list');
    if (!container) return;

    container.innerHTML = BLOG_DATA.map(_cardHTML).join('');

    container.querySelectorAll('.blog-read-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.location.href = `blog.html?id=${btn.dataset.id}`;
      });
    });
  }

  /* ─── Init blog detail page ─── */
  function initDetail() {
    const container = document.getElementById('blog-detail-container');
    if (!container) return;

    const id      = parseInt(new URLSearchParams(window.location.search).get('id'), 10);
    const article = BLOG_DATA.find(a => a.id === id);

    if (!article) {
      container.innerHTML = `<div style="padding:200px 0;text-align:center"><h2>Article not found</h2><a href="blog.html" class="course-btn" style="display:inline-block;margin-top:24px">Back to Blog</a></div>`;
      return;
    }

    document.title = `${article.title} | Shehab Academy`;
    container.innerHTML = _detailHTML(article);

    /* Comment form */
    const form = document.getElementById('comment-form');
    if (form) {
      form.addEventListener('submit', e => {
        e.preventDefault();
        const name = document.getElementById('comment-name').value.trim();
        const text = document.getElementById('comment-text').value.trim();
        if (!name || !text) return;

        const list    = document.getElementById('comments-list');
        const newComment = {
          id:     Date.now(),
          author: name,
          text:   text,
          date:   new Date().toISOString().split('T')[0],
          avatar: '👤',
        };

        /* Append new comment with animation */
        const div       = document.createElement('div');
        div.innerHTML   = _commentHTML(newComment);
        const commentEl = div.firstElementChild;
        commentEl.style.opacity   = '0';
        commentEl.style.transform = 'translateY(20px)';
        list.appendChild(commentEl);

        requestAnimationFrame(() => {
          commentEl.style.transition = 'opacity 0.4s, transform 0.4s';
          commentEl.style.opacity    = '1';
          commentEl.style.transform  = 'translateY(0)';
        });

        /* Update count */
        const countEl = document.querySelector('.comments-count');
        if (countEl) countEl.textContent = parseInt(countEl.textContent||0) + 1;

        /* Reset form */
        form.reset();
        commentEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
  }

  return { initList, initDetail };

})();
