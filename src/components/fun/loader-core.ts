/**
 * Shared logic for the loaders (LoaderShell and the lab loaders): remove the
 * overlay when the page is ready, but never sooner than `minMs` (so the animation
 * can play out) and never later than `maxMs` (so a slow network can't trap the
 * visitor behind it).
 */
export function runLoader(loader: HTMLElement, minMs: number, maxMs = 5000) {
  const root = document.documentElement;
  if (!root.classList.contains('is-loading')) return;
  const started = performance.now();

  const finish = () => {
    loader.classList.add('is-done');
    root.classList.remove('is-loading');
    // Only the overlay's OWN clip-path transition counts. Transitions on children
    // (e.g. the art scaling down) bubble up here and would remove it too early.
    loader.addEventListener('transitionend', (event) => {
      if (event.target === loader && event.propertyName === 'clip-path') loader.remove();
    });
    setTimeout(() => loader.remove(), 1800);
  };

  const pageReady = new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', () => resolve(), { once: true });
  });
  const giveUp = new Promise<void>((resolve) => setTimeout(resolve, maxMs));

  Promise.race([pageReady, giveUp]).then(() => {
    setTimeout(finish, Math.max(0, minMs - (performance.now() - started)));
  });
}
