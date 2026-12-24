/**
 * A group of choices that goes through itself while nobody has chosen.
 *
 * The group is a set of radio buttons that already works without scripts. This
 * moves it on every few seconds while it is on the screen, and stops for good
 * the moment somebody chooses, or reaches it with the keyboard. One button stops
 * it and starts it again, because it moves for longer than five seconds. For
 * somebody who asked for less motion it never begins.
 */
import { quiet } from '@/lib/quiet';

export function autoChoice(root: HTMLElement, every: number, onChange?: (now: HTMLInputElement, seen: boolean) => void): void {
  const choices = [...root.querySelectorAll<HTMLInputElement>('input[type="radio"]')];
  const button = root.querySelector<HTMLButtonElement>('[data-auto]');
  if (!button || choices.length < 2) return;
  let on = !quiet;
  let seen = false;
  let timer = 0;
  const now = () => choices.find((c) => c.checked) ?? choices[0]!;

  const plan = () => {
    clearTimeout(timer);
    if (on && seen)
      timer = window.setTimeout(() => {
        choices[(choices.indexOf(now()) + 1) % choices.length]!.checked = true;
        onChange?.(now(), seen);
        plan();
      }, every);
  };
  const paint = () => {
    root.classList.toggle('is-auto', on && seen);
    button.dataset.state = on ? 'playing' : 'paused';
    button.setAttribute('aria-label', on ? 'Stop it from moving on by itself' : 'Let it move on by itself');
  };
  const set = (next: boolean) => {
    on = next;
    paint();
    plan();
  };

  button.hidden = false;
  button.addEventListener('click', () => set(!on));
  // Only a person makes these happen: a change made here fires no event.
  root.addEventListener('input', () => {
    set(false);
    onChange?.(now(), seen);
  });
  root.addEventListener('focusin', (e) => {
    if ((e.target as Element).matches('input:focus-visible')) set(false);
  });
  new IntersectionObserver(
    ([entry]) => {
      seen = entry!.isIntersecting;
      paint();
      plan();
      onChange?.(now(), seen);
    },
    { threshold: 0.45 },
  ).observe(root);
  root.style.setProperty('--auto', `${every}ms`);
  paint();
}
