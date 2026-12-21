(() => {
  'use strict';
  const header = document.querySelector('header');
  const nav = header.querySelector('nav');
  const button = header.querySelector('.menu-btn');
  const places = header.querySelector('.places');
  const mobile = matchMedia('(max-width: 1180px)');
  const lang = () => document.documentElement.lang.split('-')[0];
  const words = {
    ko: ['메뉴 열기', '메뉴 닫기', '영상 재생', '영상 일시 정지', '영상 다시 보기'],
    en: ['Open menu', 'Close menu', 'Play video', 'Pause video', 'Replay video'],
    zh: ['打开菜单', '关闭菜单', '播放视频', '暂停视频', '重新播放']
  };
  const label = index => (words[lang()] || words.ko)[index];
  const updateButton = () => button.setAttribute('aria-label', label(document.body.classList.contains('menu-open') ? 1 : 0));
  function closeMenu() {
    document.body.classList.remove('menu-open');
    button.setAttribute('aria-expanded','false');
    nav.querySelectorAll('button[aria-expanded="true"]').forEach(toggle => {
      toggle.setAttribute('aria-expanded','false');
      document.getElementById(toggle.getAttribute('aria-controls')).hidden = true;
    });
    updateButton();
  }
  // i18n.js still owns the menu button and language persistence.
  button.addEventListener('click', () => {
    places.open = false;
    if (!document.body.classList.contains('menu-open')) closeMenu();
    else {
      updateButton();
      nav.querySelector('a')?.focus({ preventScroll: true });
    }
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a') && mobile.matches) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (places.open) {
      places.open = false;
      places.querySelector('summary').focus();
    } else if (document.body.classList.contains('menu-open')) {
      closeMenu();
      button.focus();
    }
  }, true);
  document.addEventListener('click', event => {
    if (!places.contains(event.target) || event.target.closest('a')) places.open = false;
  });
  places.addEventListener('toggle', () => { if (places.open) closeMenu(); });
  header.addEventListener('focusout', event => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) {
      places.open = false;
      if (mobile.matches) closeMenu();
    }
  });
  mobile.addEventListener('change', closeMenu);
  window.addEventListener('wft:language', updateButton);
  updateButton();
  header.querySelectorAll('a[href]').forEach(link => {
    if (link.pathname === location.pathname && !link.hash && !link.search) link.setAttribute('aria-current','page');
  });

  const video = document.querySelector('.yesan-motion-video');
  const control = document.querySelector('.movie-control');
  if (!control || !video) return;
  const updateVideo = () => {
    const index = video.ended ? 4 : video.paused ? 2 : 3;
    control.setAttribute('aria-label', label(index));
    control.title = label(index);
    control.querySelector('path').setAttribute('d', {
      2: 'M7 4v16l13-8z', 3: 'M6 5h4v14H6zm8 0h4v14h-4z',
      4: 'M4 3v7h7L8 7a6.5 6.5 0 1 1-2 7H3.5A9 9 0 1 0 6 5.4Z'
    }[index]);
  };
  ['play','pause','ended'].forEach(type => video.addEventListener(type, updateVideo));
  window.addEventListener('wft:language', updateVideo);
  control.addEventListener('click', () => {
    if (video.paused || video.ended) {
      video.dataset.playback = 'play';
      if (video.ended) video.currentTime = 0;
      video.play().catch(updateVideo);
    } else {
      video.dataset.playback = 'pause';
      video.pause();
    }
  });
  updateVideo();
  control.hidden = false;
})();
