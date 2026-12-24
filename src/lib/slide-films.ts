/**
 * The film of a carousel's slide, laid over its still.
 *
 * A slide is a picture with the address of its film beside it (`data-film`).
 * The film is made the first time it is wanted, so nobody pays for a slide they
 * never reach, and taken away again when it is far behind: a phone can only
 * hold a few films at once.
 */
export function film(slide: HTMLElement): HTMLVideoElement {
  const there = slide.querySelector('video');
  if (there) return there;
  const v = document.createElement('video');
  v.muted = v.playsInline = true;
  // Older iPhones look for the attributes, not the properties.
  for (const name of ['muted', 'playsinline', 'disablepictureinpicture']) v.setAttribute(name, '');
  v.setAttribute('aria-hidden', 'true');
  v.tabIndex = -1;
  v.preload = 'auto';
  v.addEventListener('loadeddata', () => v.classList.add('is-ready'), { once: true });
  v.src = slide.dataset.film!;
  (slide.querySelector('a') ?? slide).append(v);
  return v;
}

export function drop(slide: HTMLElement): void {
  const v = slide.querySelector('video');
  if (!v) return;
  v.pause();
  v.removeAttribute('src');
  v.load();
  v.remove();
}
