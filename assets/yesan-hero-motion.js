(() => {
  const video = document.querySelector('.yesan-motion-video');
  if (!video) return;
  const still = document.querySelector('.yesan-plant-still');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const control = document.querySelector('.yesan-process .movie-control');

  const syncProgress = () => {
    const remaining = video.duration ? 1 - video.currentTime / video.duration : 1;
    control?.style.setProperty('--remaining', remaining);
  };
  const useStill = () => {
    video.hidden = true;
    if (control) control.hidden = true;
  };
  video.addEventListener('playing', () => video.classList.add('has-frame'), { once:true });
  video.addEventListener('timeupdate', syncProgress);
  video.addEventListener('seeking', syncProgress);
  video.addEventListener('ended', syncProgress);
  video.addEventListener('error', useStill);
  // site-ui initializes the shared play/pause control at the end of the page.
  document.addEventListener('DOMContentLoaded', () => {
    if (video.error) useStill();
  }, { once:true });
  let visible = false;
  const update = () => {
    if (video.error) return;
    const choice = video.dataset.playback;
    if (choice === 'pause' || (reduce.matches && choice !== 'play') ||
        document.hidden || !visible || video.ended) video.pause();
    else video.play().catch(() => {});
  };
  // If the still fails, the movie can show its entire fixed frame on its own.
  const start = () => {
    if (still?.naturalWidth) video.classList.add('over-still');
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }).observe(video);
  };
  if (!still || still.complete) start();
  else {
    still.addEventListener('load', start, { once:true });
    still.addEventListener('error', start, { once:true });
  }
  document.addEventListener('visibilitychange', update);
  reduce.addEventListener('change', () => { delete video.dataset.playback; update(); });
})();
