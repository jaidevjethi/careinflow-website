/**
 * Plays a reel while it is on screen, silently, and stops it when it is not.
 *
 * Nothing is fetched until the reel is about to be seen. The visitor's own
 * choice wins from then on: a reel they paused stays paused. Somebody who has
 * asked their device for less motion, or for less data, gets the still picture
 * and a play button. Without this script the video keeps the browser's own
 * controls.
 */
const quiet =
  matchMedia('(prefers-reduced-motion: reduce)').matches ||
  (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

const all = new Set<HTMLVideoElement>();

export interface Player {
  video: HTMLVideoElement;
  /** Runs whenever it starts or stops. */
  onChange?: (playing: boolean) => void;
}

export function wire(root: HTMLElement, { video, onChange }: Player): void {
  const play = root.querySelector<HTMLButtonElement>('[data-reel-play]');
  const sound = root.querySelector<HTMLButtonElement>('[data-reel-sound]');
  if (!play || !sound) return;
  all.add(video);
  video.removeAttribute('controls');
  root.classList.add('is-live');
  play.hidden = sound.hidden = false;

  let stopped = quiet;
  let onScreen = false;
  const start = () => void video.play().catch(() => {});

  const paint = () => {
    const playing = !video.paused;
    play.dataset.state = playing ? 'playing' : 'paused';
    play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    sound.dataset.state = video.muted ? 'off' : 'on';
    sound.setAttribute('aria-label', video.muted ? 'Turn the sound on' : 'Turn the sound off');
    onChange?.(playing);
  };
  for (const e of ['play', 'pause', 'volumechange']) video.addEventListener(e, paint);

  play.addEventListener('click', () => {
    stopped = !video.paused;
    if (stopped) video.pause();
    else start();
  });
  sound.addEventListener('click', () => {
    const on = video.muted;
    // One voice at a time, and from the beginning: half a sentence is no use.
    for (const v of all) v.muted = true;
    if (on) {
      video.muted = false;
      video.currentTime = 0;
      stopped = false;
      start();
    }
    paint();
  });

  new IntersectionObserver(
    ([entry]) => {
      onScreen = entry!.isIntersecting;
      if (onScreen && !stopped) start();
      else if (!onScreen) video.pause();
    },
    { threshold: 0.5 },
  ).observe(video);
  paint();
}
