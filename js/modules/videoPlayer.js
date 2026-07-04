/* =====================================================
   SHEHAB ACADEMY — js/modules/videoPlayer.js
   YouTube player — title + description + duration
   ===================================================== */

const VideoPlayer = (() => {

  /* ─── Open video modal ─── */
  function openVideo(chapter) {
    const modal = document.getElementById('video-modal');
    if (!modal) return;

    document.getElementById('vp-title').textContent       = chapter.title;
    document.getElementById('vp-description').textContent = chapter.description;
    document.getElementById('vp-duration').textContent    = '⏱ ' + chapter.duration;

    /* Embed YouTube */
    const frame = document.getElementById('vp-iframe');
    frame.src   = `https://www.youtube.com/embed/${chapter.videoId}?autoplay=1&rel=0`;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ─── Close video modal ─── */
  function closeVideo() {
    const modal = document.getElementById('video-modal');
    if (!modal) return;

    modal.classList.remove('open');
    document.body.style.overflow = '';

    /* Stop video */
    const frame = document.getElementById('vp-iframe');
    if (frame) frame.src = '';
  }

  /* ─── Build modal HTML (injected once) ─── */
  function _buildModal() {
    if (document.getElementById('video-modal')) return;

    const modal = document.createElement('div');
    modal.id    = 'video-modal';
    modal.className = 'video-modal';
    modal.innerHTML = `
      <div class="video-modal-backdrop"></div>
      <div class="video-modal-box">
        <button class="video-modal-close" id="vp-close">✕</button>
        <div class="video-iframe-wrapper">
          <iframe
            id="vp-iframe"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen>
          </iframe>
        </div>
        <div class="video-modal-info">
          <div class="vp-duration" id="vp-duration"></div>
          <h3 class="vp-title"  id="vp-title"></h3>
          <p  class="vp-desc"   id="vp-description"></p>
        </div>
      </div>`;

    document.body.appendChild(modal);

    document.getElementById('vp-close').addEventListener('click', closeVideo);
    modal.querySelector('.video-modal-backdrop').addEventListener('click', closeVideo);

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeVideo();
    });
  }

  function init() {
    _buildModal();
  }

  return { init, openVideo, closeVideo };

})();
