(() => {
  const video = document.querySelector('.yesan-motion-video');
  if (!video) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  const update = () => {
    const choice = video.dataset.playback;
    if (choice === 'pause' || (reduce.matches && choice !== 'play') ||
        document.hidden || !visible || video.ended) video.pause();
    else video.play().catch(() => {});
  };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(video);
  document.addEventListener('visibilitychange', update);
  reduce.addEventListener('change', () => { delete video.dataset.playback; update(); });
  update();
})();
